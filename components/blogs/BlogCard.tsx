"use client";

import Link from "next/link";
import ShareButton from "@/components/blogs/ShareButton";
import type { BlogGuide } from "./data";

export default function BlogCard({ guide }: { guide: BlogGuide }) {
  const href = guide.href || `/blogs/${guide.id}`;

  const card = (
    <>
      <div className="blog-card-media">
        {/* Content covers are dynamic public paths; next/image unoptimized host uses plain img. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="blog-cover" src={encodeURI(guide.image)} alt={guide.title} />
        <ShareButton
          className="blog-card-share"
          title={guide.title}
          text={guide.subtitle}
          url={href}
          kind={guide.kind}
          variant="icon"
        />
      </div>
      <div className="blog-card-body">
        {guide.kind === "article" && guide.category ? (
          <p className="blog-card-category">{guide.category}</p>
        ) : null}
        <h2 className="blog-card-title">{guide.title}</h2>
        <p className="blog-card-subtitle">{guide.subtitle}</p>
      </div>
    </>
  );

  if (!guide.href && !guide.id) {
    return <article className="blog-card">{card}</article>;
  }

  return (
    <Link className="blog-card" href={href}>
      {card}
    </Link>
  );
}
