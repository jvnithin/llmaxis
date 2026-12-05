import type { MetadataRoute } from "next";
import { careerDetailSlugs } from "@/components/careers/jd-data";
import { promptDetailSlugs } from "@/components/prompts/detail/detail-data";
import { guideSlugs } from "@/lib/guides";
import { absoluteUrl } from "@/lib/seo";

// Required for `output: "export"` so sitemap.xml is generated at build time.
export const dynamic = "force-static";

type SitemapEntry = MetadataRoute.Sitemap[number];

function page(
  path: string,
  options: Omit<SitemapEntry, "url"> = {},
): SitemapEntry {
  return {
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency: options.changeFrequency ?? "monthly",
    priority: options.priority ?? 0.7,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: SitemapEntry[] = [
    page("/", { changeFrequency: "weekly", priority: 1 }),
    page("/learning", { changeFrequency: "weekly", priority: 0.95 }),
    page("/programs", { changeFrequency: "weekly", priority: 0.8 }),
    page("/blogs", { changeFrequency: "daily", priority: 0.9 }),
    page("/prompts", { changeFrequency: "weekly", priority: 0.85 }),
    page("/prompts/explore", { changeFrequency: "weekly", priority: 0.8 }),
    page("/careers", { changeFrequency: "weekly", priority: 0.75 }),
    page("/hire", { changeFrequency: "monthly", priority: 0.7 }),
    page("/contact", { changeFrequency: "monthly", priority: 0.7 }),
    page("/ai-news", { changeFrequency: "weekly", priority: 0.65 }),
    page("/privacy-policy", { changeFrequency: "yearly", priority: 0.3 }),
    page("/refund-policy", { changeFrequency: "yearly", priority: 0.3 }),
    page("/terms-and-conditions", { changeFrequency: "yearly", priority: 0.3 }),
  ];

  const blogPages = guideSlugs().map((slug) =>
    page(`/blogs/${slug}`, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
  );

  const promptPages = promptDetailSlugs().map((slug) =>
    page(`/prompts/${slug}`, {
      changeFrequency: "monthly",
      priority: 0.6,
    }),
  );

  const careerPages = careerDetailSlugs().map((slug) =>
    page(`/careers/${slug}`, {
      changeFrequency: "weekly",
      priority: 0.65,
    }),
  );

  return [...staticPages, ...blogPages, ...promptPages, ...careerPages];
}
