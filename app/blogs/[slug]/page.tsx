import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideBody from "@/components/blogs/guide/GuideBody";
import GuideCounselling from "@/components/blogs/guide/GuideCounselling";
import GuideFrame from "@/components/blogs/guide/GuideFrame";
import JsonLd from "@/components/seo/JsonLd";
import "@/components/blogs/guide/guide.css";
import { getGuide, guideSlugs } from "@/lib/guides";
import {
  SITE_NAME,
  absoluteUrl,
  articleJsonLd,
  breadcrumbJsonLd,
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

  const url = absoluteUrl(`/blogs/${slug}`);
  const kindLabel = guide.kind === "roadmap" ? "Roadmap" : "Article";
  const title = guide.metaTitle || guide.title;

  return {
    title,
    description: guide.metaDescription,
    alternates: {
      canonical: `/blogs/${slug}`,
    },
    openGraph: {
      title,
      description: guide.metaDescription,
      url,
      type: "article",
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: guide.metaDescription,
    },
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
    </>
  );
}
