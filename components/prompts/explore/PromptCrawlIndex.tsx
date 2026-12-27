import Link from "next/link";
import { listAllPrompts } from "./explore-data";

/** Server-rendered prompt directory so every prompt URL is in the HTML Google crawls. */
export default function PromptCrawlIndex() {
  const prompts = listAllPrompts();

  return (
    <nav className="explore-crawl-index" aria-label="All AI prompts">
      <div className="explore-shell">
        <h2>All AI prompts</h2>
        <p>Browse every prompt in the LLM Axis library.</p>
        <ul>
          {prompts.map((prompt) => (
            <li key={`${prompt.audienceId}-${prompt.slug}`}>
              <Link href={`/prompts/${prompt.slug}`}>{prompt.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
