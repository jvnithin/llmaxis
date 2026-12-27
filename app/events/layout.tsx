import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description: "LLM Axis events and masterclasses.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
