import type { Metadata } from "next";
import Link from "next/link";
import "@/components/training/training.css";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested is not available on LLM Axis.",
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

export default function NotFound() {
  return (
    <main className="training-page">
      <div className="training-shell">
        <p className="training-kicker">404</p>
        <h1>This page is not available</h1>
        <p className="training-lead">
          The link may be outdated. You can return home or open the AI training
          and FDE training pages.
        </p>
        <div className="training-actions">
          <Link className="is-primary" href="/">
            Go to homepage
          </Link>
          <Link className="is-secondary" href="/ai-training">
            AI training
          </Link>
          <Link className="is-secondary" href="/fde-training">
            FDE training
          </Link>
        </div>
      </div>
    </main>
  );
}
