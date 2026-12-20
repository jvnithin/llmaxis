import type { Metadata } from "next";
import { SITE_EMAIL, SITE_NAME, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact ${SITE_NAME} about AI training, FDE training, corporate programs, partnerships, and career support. Email ${SITE_EMAIL}.`,
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
