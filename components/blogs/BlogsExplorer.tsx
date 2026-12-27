"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import BlogsCta from "./BlogsCta";
import BlogsFilters from "./BlogsFilters";
import BlogsGrid from "./BlogsGrid";
import BlogsHero from "./BlogsHero";
import BlogsKindTabs from "./BlogsKindTabs";
import { BLOG_FILTERS, type BlogGuide, type BlogKind } from "./data";

const ALL_ARTICLES = "All Articles";

function kindFromLocation(): BlogKind {
  if (typeof window === "undefined") return "Roadmaps";
  const tab = new URLSearchParams(window.location.search).get("tab");
  const hash = window.location.hash.replace("#", "").toLowerCase();
  if (tab?.toLowerCase() === "articles" || hash === "articles") return "Articles";
  return "Roadmaps";
}

function matchesQuery(guide: BlogGuide, needle: string) {
  if (!needle) return true;
  const haystack = [guide.title, guide.subtitle, guide.category ?? "", ...guide.topics]
    .join(" ")
    .toLowerCase();
  return haystack.includes(needle);
}

export default function BlogsExplorer({
  guides: allGuides,
  articleCategories,
}: {
  guides: BlogGuide[];
  articleCategories: string[];
}) {
  // Do not use useSearchParams here. On static export it bails the catalog out of
  // HTML, so Google only sees the Suspense fallback and almost no article links.
  const [kind, setKind] = useState<BlogKind>("Roadmaps");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("All Topics");

  useEffect(() => {
    const nextKind = kindFromLocation();
    setKind(nextKind);
    setFilter(nextKind === "Articles" ? ALL_ARTICLES : "All Topics");
  }, []);

  const counts = useMemo(
    () => ({
      Roadmaps: allGuides.filter((guide) => guide.kind === "roadmap").length,
      Articles: allGuides.filter((guide) => guide.kind === "article").length,
    }),
    [allGuides],
  );

  const topicFilters = useMemo(() => {
    if (kind === "Roadmaps") return BLOG_FILTERS;
    return [ALL_ARTICLES, ...articleCategories];
  }, [articleCategories, kind]);

  const needle = query.trim().toLowerCase();

  // Keep every roadmap and article link in the HTML. Tabs only change what is
  // visible, so crawlers can still discover the full catalog.
  const roadmaps = useMemo(() => {
    return allGuides.filter((guide) => {
      if (guide.kind !== "roadmap") return false;
      if (
        kind === "Roadmaps" &&
        filter !== "All Topics" &&
        !guide.topics.includes(filter as (typeof BLOG_FILTERS)[number])
      ) {
        return false;
      }
      return matchesQuery(guide, needle);
    });
  }, [allGuides, filter, kind, needle]);

  const articles = useMemo(() => {
    return allGuides.filter((guide) => {
      if (guide.kind !== "article") return false;
      if (kind === "Articles" && filter !== ALL_ARTICLES && guide.category !== filter) {
        return false;
      }
      return matchesQuery(guide, needle);
    });
  }, [allGuides, filter, kind, needle]);

  const changeKind = (next: BlogKind) => {
    setKind(next);
    setFilter(next === "Articles" ? ALL_ARTICLES : "All Topics");
  };

  return (
    <main className="blogs-page">
      <div className="blogs-glow" aria-hidden="true" />
      <div className="blogs-glow blogs-glow-side" aria-hidden="true" />
      <div className="blogs-shell">
        <BlogsHero
          query={query}
          onQueryChange={setQuery}
          onExplore={() => {
            document.getElementById("guides")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />
        <BlogsKindTabs active={kind} onChange={changeKind} counts={counts} />
        <BlogsFilters
          filters={topicFilters}
          active={filter}
          onChange={setFilter}
          label={kind === "Roadmaps" ? "Roadmap topics" : "Article categories"}
        />
        <div className="blogs-results" id="guides">
          <section id="roadmaps" hidden={kind !== "Roadmaps"} aria-hidden={kind !== "Roadmaps"}>
            <BlogsGrid guides={roadmaps} emptyLabel="roadmaps" />
          </section>
          <section id="articles" hidden={kind !== "Articles"} aria-hidden={kind !== "Articles"}>
            <BlogsGrid guides={articles} emptyLabel="articles" />
          </section>
        </div>
        <BlogsCta />
        <nav className="blogs-related-programs" aria-label="Related LLM Axis programs">
          <p>
            Ready to train with a structured program? Review{" "}
            <Link href="/ai-training">AI training</Link>,{" "}
            <Link href="/fde-training">Forward Deployed Engineer training</Link>, or
            the <Link href="/learning">12-week Generative AI and Agentic AI program</Link>.
          </p>
        </nav>
      </div>
    </main>
  );
}
