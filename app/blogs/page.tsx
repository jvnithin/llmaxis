import type { Metadata } from "next";
import BlogsExplorer from "@/components/blogs/BlogsExplorer";
import JsonLd from "@/components/seo/JsonLd";
import "@/components/blogs/blogs.css";
import { getArticleCategories, getBlogGuides } from "@/lib/guides";
import { breadcrumbJsonLd, pageMetadata, webpageJsonLd } from "@/lib/seo";

const title = "AI Career Roadmaps, Guides and Free Resources";
const description =
  "Read AI training guides, the Forward Deployed Engineer roadmap, career roadmaps, and free learning resources from LLM Axis.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/blogs",
});

export default function BlogsPage() {
  return (
    <>
      <JsonLd
        data={[
          webpageJsonLd({
            name: title,
            description,
            path: "/blogs",
            type: "CollectionPage",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/blogs" },
          ]),
        ]}
      />
      <BlogsExplorer guides={getBlogGuides()} articleCategories={getArticleCategories()} />
    </>
  );
}
