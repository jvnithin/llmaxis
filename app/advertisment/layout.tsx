import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Training Campaign",
  description:
    "Learn Generative AI and Agentic AI with LLM Axis. Campaign landing page for AI training inquiries.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "/learning",
  },
};

export default function AdvertismentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
