import fs from "fs";

function links(html, prefix) {
  return [...new Set([...html.matchAll(new RegExp(`href="(${prefix}[^"#?]*)"`, "g"))].map((m) => m[1]))];
}

const blogs = fs.readFileSync("out/blogs.html", "utf8");
const explore = fs.readFileSync("out/prompts/explore.html", "utf8");
const article = fs.readFileSync("out/blogs/what-is-context-engineering.html", "utf8");
const sitemap = fs.readFileSync("out/sitemap.xml", "utf8");
const robots = fs.readFileSync("out/robots.txt", "utf8");
const blogLocs = [...sitemap.matchAll(/<loc>(https:\/\/www\.llmaxis\.in\/blogs\/[^<]+)<\/loc>/g)].map((m) => m[1]);

const missing = blogLocs.filter((url) => {
  const path = url.replace("https://www.llmaxis.in", "");
  return !blogs.includes(`href="${path}"`);
});

const badCanonical = [];
for (const url of blogLocs) {
  const slug = url.split("/blogs/")[1];
  const file = `out/blogs/${slug}.html`;
  if (!fs.existsSync(file)) {
    badCanonical.push({ url, problem: "missing html" });
    continue;
  }
  const html = fs.readFileSync(file, "utf8");
  const canon = (html.match(/rel="canonical" href="([^"]+)"/) || [])[1];
  const robotsMeta = (html.match(/name="robots" content="([^"]+)"/) || [])[1];
  if (canon !== url) badCanonical.push({ url, problem: `canonical ${canon}` });
  if (robotsMeta && /noindex/i.test(robotsMeta)) badCanonical.push({ url, problem: robotsMeta });
}

console.log(
  JSON.stringify(
    {
      blogsBailout: blogs.includes("BAILOUT_TO_CLIENT_SIDE_RENDERING"),
      blogsLinks: links(blogs, "/blogs/").length,
      sitemapBlogUrls: blogLocs.length,
      missingFromBlogsHtml: missing,
      exploreLinks: links(explore, "/prompts/").filter((href) => href !== "/prompts/explore").length,
      articleCanonical: (article.match(/rel="canonical" href="([^"]+)"/) || [])[1],
      articleRelated: article.includes("More articles") && article.includes("/blogs/"),
      robotsBlocksCampaign: /Disallow: \/advertisment|Disallow: \/events/.test(robots),
      badCanonical,
    },
    null,
    2
  )
);
