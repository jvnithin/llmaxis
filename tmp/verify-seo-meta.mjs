import fs from "fs";

const files = [
  "out/index.html",
  "out/ai-training.html",
  "out/fde-training.html",
  "out/hire.html",
  "out/blogs.html",
  "out/learning.html",
  "out/blogs/what-is-context-engineering.html",
];

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const title = (html.match(/<title>([^<]+)/) || [])[1];
  const canon = (html.match(/rel="canonical" href="([^"]+)"/) || [])[1];
  const robots = (html.match(/name="robots" content="([^"]+)"/) || [])[1];
  const desc = (html.match(/name="description" content="([^"]+)"/) || [])[1];
  const ld = (html.match(/application\/ld\+json/g) || []).length;
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  console.log(JSON.stringify({ file, title, canon, robots, desc, ld, h1 }));
}

const sitemap = fs.readFileSync("out/sitemap.xml", "utf8");
console.log(
  JSON.stringify({
    sitemapHostWww: sitemap.includes("https://www.llmaxis.in"),
    sitemapHostApex: sitemap.includes("https://llmaxis.in/"),
    robots: fs.readFileSync("out/robots.txt", "utf8").includes("https://www.llmaxis.in/sitemap.xml"),
  })
);
