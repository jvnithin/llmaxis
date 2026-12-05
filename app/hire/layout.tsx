import type { Metadata } from "next";
import { SITE_NAME, absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Hire Industry-Ready AI Talent",
  description:
    "Hire pre-vetted AI engineers trained on real-world Generative AI and Agentic AI projects with LLM Axis.",
  alternates: {
    canonical: "/hire",
  },
  openGraph: {
    title: `Hire AI Talent | ${SITE_NAME}`,
    description:
      "Access industry-ready AI talent trained on practical projects with LLM Axis.",
    url: absoluteUrl("/hire"),
    siteName: SITE_NAME,
  },
};

export default function HireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
