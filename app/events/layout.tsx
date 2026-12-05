import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description: "LLM Axis events and masterclasses.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
