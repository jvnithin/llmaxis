import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import "./ai-news.css";

export const metadata: Metadata = pageMetadata({
  title: "AI News and Updates",
  description:
    "Subscribe to free AI news and updates from LLM Axis for learners and teams following the global AI market.",
  path: "/ai-news",
});

export default function AiNewsPage() {
  return (
    <main className="ai-news-page">
      <h1 className="ai-news-page-title">AI news and updates</h1>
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
