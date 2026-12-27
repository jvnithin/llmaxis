import https from "https";

function get(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1)" } }, (res) => {
        const loc = res.headers.location;
        if (loc && res.statusCode >= 300 && res.statusCode < 400 && redirects < 5) {
          const next = loc.startsWith("http") ? loc : new URL(loc, url).href;
          res.resume();
          resolve(get(next, redirects + 1).then((r) => ({ ...r, redirectedFrom: url, redirectStatus: res.statusCode, finalUrl: r.finalUrl || next })));
          return;
        }
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () =>
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body,
            finalUrl: url,
          })
        );
      })
      .on("error", reject);
  });
}

function canon(html) {
  const all = [...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  return all;
}

function robotsMeta(html) {
  return (html.match(/name="robots" content="([^"]+)"/g) || []).map((m) => m);
}

const urls = [
  "https://llmaxis.in/",
  "https://www.llmaxis.in/",
  "https://www.llmaxis.in/learning",
  "https://www.llmaxis.in/learning?brochure=1",
  "https://www.llmaxis.in/blogs",
  "https://www.llmaxis.in/blogs?tab=roadmaps",
  "https://www.llmaxis.in/blogs/how-ai-agents-are-used-in-enterprise-businesses",
  "https://www.llmaxis.in/blogs/what-is-context-engineering",
  "https://www.llmaxis.in/blogs/masters-in-ai-vs-industry-projects",
  "https://www.llmaxis.in/blogs/generative-ai-vs-agentic-ai",
  "https://www.llmaxis.in/blogs/is-ai-certification-worth-it-in-usa",
  "https://www.llmaxis.in/blogs/what-us-employers-look-for-in-ai-portfolios",
  "https://www.llmaxis.in/prompts/thesis-dissertation-support-improve-chapter-coherence",
  "https://www.llmaxis.in/prompts/marketing-professionals-turn-customer-research-into-content-themes",
  "https://llmaxis.in/blogs/what-is-context-engineering",
  "https://www.llmaxis.in/programs",
  "https://www.llmaxis.in/events",
  "https://www.llmaxis.in/advertisment",
  "https://www.llmaxis.in/robots.txt",
  "https://www.llmaxis.in/sitemap.xml",
];

const out = [];
for (const url of urls) {
  const r = await get(url);
  const html = r.body || "";
  out.push({
    url,
    status: r.status,
    finalUrl: r.finalUrl,
    redirectedFrom: r.redirectedFrom || null,
    redirectStatus: r.redirectStatus || null,
    canonicals: url.endsWith(".txt") || url.endsWith(".xml") ? html.slice(0, 400) : canon(html),
    robots: url.endsWith(".txt") || url.endsWith(".xml") ? null : robotsMeta(html),
    title: (html.match(/<title>([^<]*)/) || [])[1] || null,
    jsonLd: /application\/ld\+json/.test(html),
    h1: ((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "").replace(/<[^>]+>/g, "").slice(0, 80) || null,
  });
}
console.log(JSON.stringify(out, null, 2));
