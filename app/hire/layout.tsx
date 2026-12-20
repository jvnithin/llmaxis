import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Hire AI Talent and AI Solutions",
  description:
    "Hire industry-ready AI engineers from LLM Axis, or talk with the team about practical AI solutions for business workflows.",
  path: "/hire",
});

export default function HireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
