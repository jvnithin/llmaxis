import type { Metadata } from "next";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  SITE_NAME,
  absoluteUrl,
} from "@/lib/seo";

// /programs is an alias of the flagship learning program — canonicalize to /learning.
export const metadata: Metadata = {
  title: "12-Week Generative AI and Agentic AI Program",
  description:
    "Enroll in the LLM Axis 12-week program to design, build, and deploy Generative AI and Agentic AI applications through projects, mentorship, and Forward Deployed Engineer practice.",
  alternates: {
    canonical: "/learning",
  },
  openGraph: {
    title: "12-Week GenAI & Agentic AI Program | LLM Axis",
    description:
      "Get job-ready for the AI-powered future with LLM Axis hands-on GenAI and Agentic AI training.",
    url: absoluteUrl("/learning"),
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: DEFAULT_OG_IMAGE_WIDTH,
        height: DEFAULT_OG_IMAGE_HEIGHT,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ProgramsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
