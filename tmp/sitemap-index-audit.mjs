import http from "http";
import https from "https";

function get(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith("http://") ? http : https;
    const req = client.get(
      url,
      { headers: { "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" } },
      (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () =>
          resolve({
            status: res.statusCode,
            location: res.headers.location || null,
            link: res.headers.link || null,
            xRobots: res.headers["x-robots-tag"] || null,
            body,
          })
        );
      }
    );
    req.on("error", reject);
    req.setTimeout(20000, () => {
      req.destroy(new Error("timeout " + url));
    });
  });
}

function headBits(html) {
  return {
    canonicals: [...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map((m) => m[1]),
    robots: (html.match(/name="robots" content="([^"]+)"/) || [])[1] || null,
    title: (html.match(/<title>([^<]*)/) || [])[1] || null,
    h1: /<h1[\s>]/i.test(html),
    textLen: html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().length,
  };
}

const sitemap = await get("https://www.llmaxis.in/sitemap.xml");
const locs = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const blogLocs = locs.filter((u) => u.includes("/blogs/"));
const promptLocs = locs.filter((u) => /\/prompts\/[^/]+$/.test(u));

const variants = [
  "http://www.llmaxis.in/blogs/what-is-context-engineering",
  "https://www.llmaxis.in/blogs/what-is-context-engineering/",
  "https://www.llmaxis.in/blogs/what-is-context-engineering.html",
  "https://llmaxis.in/blogs/what-is-context-engineering/",
  "https://www.llmaxis.in/blogs/",
  "https://www.llmaxis.in/learning/",
];

const variantResults = [];
for (const url of variants) {
  const r = await get(url);
  variantResults.push({
    url,
    status: r.status,
    location: r.location,
    canonicals: r.status === 200 ? headBits(r.body).canonicals : null,
    xRobots: r.xRobots,
  });
}

async function audit(list, label) {
  const issues = [];
  const ok = [];
  for (const url of list) {
    const r = await get(url);
    if (r.status !== 200) {
      issues.push({ url, problem: `status ${r.status}`, location: r.location });
      continue;
    }
    const bits = headBits(r.body);
    const expected = url.replace(/\/$/, "");
    const canon = bits.canonicals[0] || null;
    const self = canon === expected || canon === expected + "/" || (expected === "https://www.llmaxis.in" && (canon === expected || canon === expected + "/"));
    const problems = [];
    if (bits.canonicals.length !== 1) problems.push(`canonical count ${bits.canonicals.length}`);
    if (!self) problems.push(`canonical ${canon}`);
    if (bits.robots && /noindex/i.test(bits.robots)) problems.push(`robots ${bits.robots}`);
    if (r.xRobots && /noindex/i.test(r.xRobots)) problems.push(`x-robots ${r.xRobots}`);
    if (!bits.h1) problems.push("no h1 in html");
    if (bits.textLen < 400) problems.push(`thin html text ${bits.textLen}`);
    if (problems.length) issues.push({ url, problems, title: bits.title, textLen: bits.textLen });
    else ok.push(url);
  }
  return { label, total: list.length, ok: ok.length, issues };
}

const blogs = await audit(blogLocs, "blogs");
const prompts = await audit(promptLocs, "prompts");
const hubs = await audit(
  locs.filter((u) => !u.includes("/blogs/") && !/\/prompts\/[^/]+$/.test(u) && !u.includes("/careers/")),
  "hubs"
);

const blogHtml = await get("https://www.llmaxis.in/blogs/what-is-context-engineering");
const internalApex = (blogHtml.body.match(/https:\/\/llmaxis\.in/g) || []).length;
const internalWww = (blogHtml.body.match(/https:\/\/www\.llmaxis\.in/g) || []).length;

console.log(
  JSON.stringify(
    {
      sitemapStatus: sitemap.status,
      sitemapCount: locs.length,
      blogCount: blogLocs.length,
      promptCount: promptLocs.length,
      apexInSitemap: locs.filter((u) => u.startsWith("https://llmaxis.in")).length,
      wwwInSitemap: locs.filter((u) => u.startsWith("https://www.llmaxis.in")).length,
      variantResults,
      blogs,
      prompts: {
        ...prompts,
        issues: prompts.issues.slice(0, 25),
        issueCount: prompts.issues.length,
      },
      hubs,
      sampleBlogSignals: { internalApex, internalWww },
    },
    null,
    2
  )
);
