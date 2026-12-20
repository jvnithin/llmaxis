import type { Metadata } from "next";
import { CareersPage } from "@/components/careers";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description:
    "Join LLM Axis. Explore open roles across engineering and training, sales and business development, and marketing.",
  path: "/careers",
});

export default function CareersRoutePage() {
  return <CareersPage />;
}
