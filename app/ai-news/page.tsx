import type { Metadata } from "next";
import "./ai-news.css";

export const metadata: Metadata = {
  title: "AI News and Updates",
  description:
    "Get free AI alerts for the global market from LLM Axis. Subscribe for AI news and updates.",
  alternates: {
    canonical: "/ai-news",
  },
};

export default function AiNewsPage() {
  return (
    <main className="ai-news-page">
      <div className="ai-news-page-shell">
        <iframe
          title="Free AI News and Updates signup"
          src="/brevo/ai-news-updates.html"
          className="ai-news-page-frame"
          loading="eager"
        />
      </div>
    </main>
  );
}
