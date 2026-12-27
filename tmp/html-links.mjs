import https from "https";

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "user-agent": "Mozilla/5.0" } }, (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () => resolve({ status: res.statusCode, body }));
      })
      .on("error", reject);
  });
}

function links(html, prefix) {
  return [...new Set([...html.matchAll(new RegExp(`href="(${prefix}[^"]*)"`, "g"))].map((m) => m[1]))];
}

const pages = [
  "https://www.llmaxis.in/blogs",
  "https://www.llmaxis.in/prompts",
  "https://www.llmaxis.in/prompts/explore",
  "https://www.llmaxis.in/",
];

for (const url of pages) {
  const { status, body } = await get(url);
  const blogLinks = links(body, "/blogs/");
  const promptLinks = links(body, "/prompts/");
  console.log(
    JSON.stringify({
      url,
      status,
      bytes: body.length,
      bailout: body.includes("BAILOUT_TO_CLIENT_SIDE_RENDERING"),
      blogLinks: blogLinks.length,
      promptLinks: promptLinks.length,
      sampleBlogs: blogLinks.slice(0, 5),
      samplePrompts: promptLinks.slice(0, 5),
      hasArticleTitle: body.includes("Context Engineering") || body.includes("context-engineering"),
    })
  );
}

const article = await get("https://www.llmaxis.in/blogs/what-is-context-engineering");
const text = article.body
  .replace(/<script[\s\S]*?<\/script>/gi, " ")
  .replace(/<style[\s\S]*?<\/style>/gi, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/\s+/g, " ")
  .trim();
console.log(
  JSON.stringify({
    articleStatus: article.status,
    articleTextLen: text.length,
    articleWords: text.split(" ").length,
    hasBodyStart: text.includes("Context engineering") || text.includes("context engineering"),
  })
);
