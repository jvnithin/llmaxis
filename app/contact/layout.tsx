import type { Metadata } from "next";
import { SITE_EMAIL, SITE_NAME, absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${SITE_NAME} for AI training, corporate programs, partnerships, and career support. Email ${SITE_EMAIL}.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact ${SITE_NAME}`,
    description:
      "Reach LLM Axis for Generative AI training, corporate AI programs, hiring, and partnerships.",
    url: absoluteUrl("/contact"),
    siteName: SITE_NAME,
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
