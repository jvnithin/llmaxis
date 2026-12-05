import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl, courseJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "12-Week GenAI & Agentic AI Program",
  description:
    "Learn to design, build, and deploy real-world Generative AI and Agentic AI applications through hands-on projects, expert mentorship, and a practical 12-week learning journey.",
  keywords: [
    "GenAI program",
    "Agentic AI internship",
    "AI bootcamp",
    "LLM training",
    "RAG LangChain CrewAI",
    "AI portfolio projects",
  ],
  alternates: {
    canonical: "/learning",
  },
  openGraph: {
    title: "12-Week GenAI & Agentic AI Program | LLM Axis",
    description:
      "Get job-ready for the AI-powered future. Master Generative AI and Agentic AI with industry mentorship and hands-on projects.",
    url: absoluteUrl("/learning"),
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} GenAI program`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "12-Week GenAI & Agentic AI Program | LLM Axis",
    description:
      "Build portfolio-ready Generative AI and Agentic AI skills in 12 guided weeks.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function LearningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={courseJsonLd()} />
      {children}
    </>
  );
}
