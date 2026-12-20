import type { Metadata } from "next";
import dynamic from "next/dynamic";
import {
  PromptsCategories,
  PromptsHero,
  PromptsOutcomes,
  PromptsSteps,
} from "@/components/prompts";
import "@/components/prompts/prompts.css";
import { pageMetadata } from "@/lib/seo";

const PromptsPopular = dynamic(() => import("@/components/prompts/PromptsPopular"));
const PromptsCta = dynamic(() => import("@/components/prompts/PromptsCta"));

export const metadata: Metadata = pageMetadata({
  title: "Free AI Prompt Library",
  description:
    "Practical, ready-to-use AI prompts for career, studies, work, and ideas. Browse free prompts for ChatGPT, Claude, Gemini, and more.",
  path: "/prompts",
});

export default function PromptsPage() {
  return (
    <main className="prompts-page">
      <PromptsHero />
      <PromptsCategories />
      <PromptsPopular />
      <PromptsOutcomes />
      <PromptsSteps />
      <PromptsCta />
    </main>
  );
}
