import type { Metadata } from "next";
import { Suspense } from "react";
import BlogsExplorer from "@/components/blogs/BlogsExplorer";
import "@/components/blogs/blogs.css";
import { getArticleCategories, getBlogGuides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "AI Career Roadmaps, Guides & Free Resources",
  description:
    "Explore AI career roadmaps, technical guides, and free learning resources from LLM Axis practitioners.",
  alternates: {
    canonical: "/blogs",
  },
};

export default function BlogsPage() {
  return (
    <Suspense fallback={null}>
      <BlogsExplorer guides={getBlogGuides()} articleCategories={getArticleCategories()} />
    </Suspense>
  );
}
