import fs from "fs";
import path from "path";
import type { MetadataRoute } from "next";
import { careerDetailSlugs } from "@/components/careers/jd-data";
import { POPULAR_PROMPTS } from "@/components/prompts/data";
import { promptDetailSlugs } from "@/components/prompts/detail/detail-data";
import { getGuideSitemapEntries } from "@/lib/guides";
import { absoluteUrl } from "@/lib/seo";

// Required for `output: "export"` so sitemap.xml is generated at build time.
export const dynamic = "force-static";

type SitemapEntry = MetadataRoute.Sitemap[number];
type ChangeFrequency = NonNullable<SitemapEntry["changeFrequency"]>;

const POPULAR_PROMPT_SLUGS = new Set(POPULAR_PROMPTS.map((prompt) => prompt.id));

/**
 * Marketing / crawl strategy notes:
 * - Google ignores priority + changefreq; accurate lastmod is the signal that matters.
 * - Only list indexable canonical URLs (skip aliases like /programs → /learning).
 * - Priorities still help Bing and keep the file self-documenting for the team.
 * - Money + acquisition hubs outrank long-tail prompt pages.
 */
function fileMtime(filePath: string) {
  try {
    return fs.statSync(filePath).mtime;
  } catch {
    return undefined;
  }
}

function newest(...dates: Array<Date | undefined>) {
  const valid = dates.filter((value): value is Date => value instanceof Date && !Number.isNaN(value.getTime()));
  if (valid.length === 0) return undefined;
  return new Date(Math.max(...valid.map((value) => value.getTime())));
}

function entry(
  pathName: string,
  options: {
    lastModified?: Date;
    changeFrequency?: ChangeFrequency;
    priority?: number;
    images?: string[];
  } = {},
): SitemapEntry {
  const images = options.images
    ?.filter(Boolean)
    .map((image) => absoluteUrl(image));

  return {
    url: absoluteUrl(pathName),
    ...(options.lastModified ? { lastModified: options.lastModified } : {}),
    changeFrequency: options.changeFrequency ?? "monthly",
    priority: options.priority ?? 0.5,
    ...(images && images.length > 0 ? { images } : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const guides = getGuideSitemapEntries();
  const guideDates = guides.map((guide) => guide.lastModified);
  const promptLibraryMtime = fileMtime(
    path.join(process.cwd(), "components", "prompts", "detail", "detailed-library.json"),
  );
  const promptDataMtime = fileMtime(path.join(process.cwd(), "components", "prompts", "data.ts"));
  const promptsUpdated = newest(promptLibraryMtime, promptDataMtime);
  const careersUpdated = fileMtime(path.join(process.cwd(), "components", "careers", "jd-data.ts"));
  const learningUpdated = newest(
    fileMtime(path.join(process.cwd(), "app", "learning", "page.tsx")),
    fileMtime(path.join(process.cwd(), "app", "learning", "layout.tsx")),
  );
  const blogsHubUpdated = newest(
    fileMtime(path.join(process.cwd(), "app", "blogs", "page.tsx")),
    ...guideDates,
  );
  const promptsHubUpdated = newest(
    fileMtime(path.join(process.cwd(), "app", "prompts", "page.tsx")),
    promptsUpdated,
  );

  // Intentionally omit /programs (canonicalizes to /learning) and campaign aliases.
  const staticPages: SitemapEntry[] = [
    entry("/", {
      lastModified: newest(
        fileMtime(path.join(process.cwd(), "app", "page.tsx")),
        learningUpdated,
        blogsHubUpdated,
      ),
      changeFrequency: "weekly",
      priority: 1,
    }),
    // Primary conversion page — flagship program.
    entry("/learning", {
      lastModified: learningUpdated,
      changeFrequency: "weekly",
      priority: 0.95,
    }),
    entry("/ai-training", {
      lastModified: fileMtime(path.join(process.cwd(), "app", "ai-training", "page.tsx")),
      changeFrequency: "weekly",
      priority: 0.93,
    }),
    entry("/fde-training", {
      lastModified: fileMtime(path.join(process.cwd(), "app", "fde-training", "page.tsx")),
      changeFrequency: "weekly",
      priority: 0.93,
    }),
    // Organic acquisition hubs.
    entry("/blogs", {
      lastModified: blogsHubUpdated,
      changeFrequency: "daily",
      priority: 0.9,
    }),
    entry("/prompts", {
      lastModified: promptsHubUpdated,
      changeFrequency: "weekly",
      priority: 0.88,
    }),
    entry("/prompts/explore", {
      lastModified: promptsHubUpdated,
      changeFrequency: "weekly",
      priority: 0.82,
    }),
    // B2B / lead-gen revenue pages.
    entry("/hire", {
      lastModified: newest(
        fileMtime(path.join(process.cwd(), "app", "hire", "page.tsx")),
        fileMtime(path.join(process.cwd(), "app", "hire", "layout.tsx")),
      ),
      changeFrequency: "monthly",
      priority: 0.85,
    }),
    entry("/about", {
      lastModified: fileMtime(path.join(process.cwd(), "app", "about", "page.tsx")),
      changeFrequency: "monthly",
      priority: 0.78,
    }),
    entry("/contact", {
      lastModified: newest(
        fileMtime(path.join(process.cwd(), "app", "contact", "page.tsx")),
        fileMtime(path.join(process.cwd(), "app", "contact", "layout.tsx")),
      ),
      changeFrequency: "monthly",
      priority: 0.8,
    }),
    entry("/careers", {
      lastModified: newest(
        fileMtime(path.join(process.cwd(), "app", "careers", "page.tsx")),
        careersUpdated,
      ),
      changeFrequency: "weekly",
      priority: 0.72,
    }),
    // Thin lead-magnet page — keep crawlable but de-emphasized.
    entry("/ai-news", {
      lastModified: fileMtime(path.join(process.cwd(), "app", "ai-news", "page.tsx")),
      changeFrequency: "monthly",
      priority: 0.45,
    }),
    entry("/privacy-policy", {
      lastModified: fileMtime(path.join(process.cwd(), "app", "privacy-policy", "page.tsx")),
      changeFrequency: "yearly",
      priority: 0.2,
    }),
    entry("/refund-policy", {
      lastModified: fileMtime(path.join(process.cwd(), "app", "refund-policy", "page.tsx")),
      changeFrequency: "yearly",
      priority: 0.2,
    }),
    entry("/terms-and-conditions", {
      lastModified: fileMtime(path.join(process.cwd(), "app", "terms-and-conditions", "page.tsx")),
      changeFrequency: "yearly",
      priority: 0.2,
    }),
  ];

  const blogPages = guides.map((guide) =>
    entry(`/blogs/${guide.slug}`, {
      lastModified: guide.lastModified,
      // Roadmaps are flagship SEO assets; articles are the long-tail cluster.
      changeFrequency: "monthly",
      priority: guide.kind === "roadmap" ? 0.86 : 0.76,
      images: guide.image ? [guide.image] : undefined,
    }),
  );

  const promptPages = promptDetailSlugs().map((slug) => {
    const isPopular = POPULAR_PROMPT_SLUGS.has(slug);
    return entry(`/prompts/${slug}`, {
      lastModified: promptsUpdated,
      changeFrequency: "monthly",
      priority: isPopular ? 0.7 : 0.55,
    });
  });

  const careerPages = careerDetailSlugs().map((slug) =>
    entry(`/careers/${slug}`, {
      lastModified: careersUpdated,
      changeFrequency: "weekly",
      priority: 0.65,
    }),
  );

  return [...staticPages, ...blogPages, ...promptPages, ...careerPages];
}
