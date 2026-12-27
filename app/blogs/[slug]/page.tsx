import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import GuideBody from "@/components/blogs/guide/GuideBody";
import GuideCounselling from "@/components/blogs/guide/GuideCounselling";
import GuideFrame from "@/components/blogs/guide/GuideFrame";
import JsonLd from "@/components/seo/JsonLd";
import "@/components/blogs/guide/guide.css";
import { getBlogGuides, getGuide, guideSlugs } from "@/lib/guides";
import {
  absoluteUrl,
  articleJsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/lib/seo";

export function generateStaticParams() {
  return guideSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  const kindLabel = guide.kind === "roadmap" ? "Roadmap" : "Article";
  const title = guide.metaTitle || guide.title;

  return {
    ...pageMetadata({
      title,
      description: guide.metaDescription,
      path: `/blogs/${slug}`,
      type: "article",
    }),
    other: {
      "content:kind": kindLabel,
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const url = absoluteUrl(`/blogs/${slug}`);
  const related = getBlogGuides()
    .filter((item) => item.kind === guide.kind && item.id !== guide.slug)
    .slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: guide.metaTitle || guide.title,
            description: guide.metaDescription,
            url,
            kind: guide.kind,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/blogs" },
            { name: guide.title, path: `/blogs/${slug}` },
          ]),
        ]}
      />
      <GuideFrame
        title={guide.title}
        description={guide.metaDescription}
        toc={guide.toc}
        body={<GuideBody key="guide-body" blocks={guide.blocks} />}
        slug={guide.slug}
        kind={guide.kind}
        aside={
          <GuideCounselling
            key="guide-aside"
            contentTitle={guide.title}
            contentKind={guide.kind}
            contentSlug={guide.slug}
          />
        }
      />
      {related.length > 0 ? (
        <nav className="guide-related" aria-label={guide.kind === "roadmap" ? "More roadmaps" : "More articles"}>
          <h2>{guide.kind === "roadmap" ? "More roadmaps" : "More articles"}</h2>
          <ul>
            {related.map((item) => (
              <li key={item.id}>
                <Link href={item.href || `/blogs/${item.id}`}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      <nav className="guide-related" aria-label="Related LLM Axis programs">
        <h2>Related programs</h2>
        <ul>
          <li>
            <Link href="/ai-training">AI training programs</Link>
          </li>
          <li>
            <Link href="/fde-training">Forward Deployed Engineer training</Link>
          </li>
          <li>
            <Link href="/learning">12-week Generative AI and Agentic AI program</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
