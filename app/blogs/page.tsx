import type { Metadata } from "next";
import { Suspense } from "react";
import BlogsExplorer from "@/components/blogs/BlogsExplorer";
import "@/components/blogs/blogs.css";
import { getArticleCategories, getBlogGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Career Roadmaps, Guides and Free Resources",
  description:
    "Read AI training guides, the Forward Deployed Engineer roadmap, career roadmaps, and free learning resources from LLM Axis.",
  path: "/blogs",
});

export default function BlogsPage() {
  return (
    <Suspense
      fallback={
        <main>
          <h1>AI career roadmaps, guides, and free resources</h1>
          <p>
            Read AI training guides, the Forward Deployed Engineer roadmap, and
            free learning resources from LLM Axis.
          </p>
        </main>
      }
    >
      <BlogsExplorer guides={getBlogGuides()} articleCategories={getArticleCategories()} />
    </Suspense>
  );
}
