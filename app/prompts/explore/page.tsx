import type { Metadata } from "next";
import { Suspense } from "react";
import { ExploreLibrary } from "@/components/prompts/explore";
import ExploreHero from "@/components/prompts/explore/ExploreHero";
import PromptCrawlIndex from "@/components/prompts/explore/PromptCrawlIndex";
import { EXPLORE_PROMPT_COUNT } from "@/components/prompts/explore/explore-data";
import "@/components/prompts/explore/explore.css";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Explore All AI Prompts",
  description: `Browse ${EXPLORE_PROMPT_COUNT} free AI prompts across 50 subcategories for USA IT professionals, non-IT professionals, jobseekers, and master's students.`,
  path: "/prompts/explore",
});

export default function PromptsExplorePage() {
  return (
    <>
      <Suspense
        fallback={
          <main className="explore-page" aria-busy="true">
            <ExploreHero />
          </main>
        }
      >
        <ExploreLibrary />
      </Suspense>
      <PromptCrawlIndex />
    </>
  );
}
