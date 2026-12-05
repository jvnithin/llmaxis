import https from "https";

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "user-agent": "llm-axis-seo-audit" } }, (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () =>
          resolve({ status: res.statusCode, headers: res.headers, body })
        );
      })
      .on("error", reject);
  });
}

function meta(html, name) {
  const re = new RegExp(`name="${name}" content="([^"]+)"`);
  return (html.match(re) || [])[1] || null;
}

function prop(html, p) {
  const re = new RegExp(`property="${p}" content="([^"]+)"`);
  return (html.match(re) || [])[1] || null;
}

const robots = await get("https://www.llmaxis.in/robots.txt");
const sm = await get("https://www.llmaxis.in/sitemap.xml");
const sm0 = await get("https://www.llmaxis.in/sitemap-0.xml");
const home = await get("https://www.llmaxis.in/");
const learning = await get("https://www.llmaxis.in/learning");
const blog = await get(
  "https://www.llmaxis.in/blogs/agentic-ai-engineer-interview-questions"
);

const out = {
  robotsStatus: robots.status,
  robotsBody: robots.body.trim(),
  sitemapStatus: sm.status,
  sitemapHead: sm.body.slice(0, 500),
  sitemap0Count: (sm0.body.match(/<loc>/g) || []).length,
  home: {
    status: home.status,
    title: (home.body.match(/<title>([^<]+)/) || [])[1] || null,
    description: meta(home.body, "description"),
    robots: meta(home.body, "robots"),
    canonical: (home.body.match(/rel="canonical" href="([^"]+)/) || [])[1] || null,
    viewport: /name="viewport"/.test(home.body),
    jsonLd: /application\/ld\+json/.test(home.body),
    ogTitle: prop(home.body, "og:title"),
    hsts: Boolean(home.headers["strict-transport-security"]),
    hstsValue: home.headers["strict-transport-security"] || null,
    lastModified: home.headers["last-modified"] || null,
    age: home.headers.age || null,
  },
  learning: {
    title: (learning.body.match(/<title>([^<]+)/) || [])[1] || null,
    canonical:
      (learning.body.match(/rel="canonical" href="([^"]+)/) || [])[1] || null,
    jsonLd: /application\/ld\+json/.test(learning.body),
  },
  sampleBlog: {
    title: (blog.body.match(/<title>([^<]+)/) || [])[1] || null,
    canonical: (blog.body.match(/rel="canonical" href="([^"]+)/) || [])[1] || null,
    jsonLd: /application\/ld\+json/.test(blog.body),
    articleTypes: [
      ...blog.body.matchAll(/"@type"\s*:\s*"([^"]+)"/g),
    ].map((m) => m[1]),
  },
};

console.log(JSON.stringify(out, null, 2));
