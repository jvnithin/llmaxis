"use client";

import Link from "next/link";
import ShareButton from "@/components/blogs/ShareButton";
import type { ExplorePrompt } from "./explore-data";

type ExplorePromptCardProps = {
  prompt: ExplorePrompt;
};

export default function ExplorePromptCard({ prompt }: ExplorePromptCardProps) {
  return (
    <Link href={`/prompts/${prompt.slug}`} className="explore-card" id={prompt.id}>
      <div className="explore-card-top">
        <span className="explore-card-tag">{prompt.subcategoryTitle}</span>
        <ShareButton
          className="explore-card-share"
          title={prompt.title}
          text={prompt.description}
          url={`/prompts/${prompt.slug}`}
          kind="prompt"
          variant="icon"
        />
      </div>
      <h3>{prompt.title}</h3>
      <p>{prompt.description}</p>
      <div className="explore-card-footer">
        <span>
          {prompt.level} · {prompt.time}
        </span>
        <span className="explore-card-link">View prompt ↗</span>
      </div>
    </Link>
  );
}
