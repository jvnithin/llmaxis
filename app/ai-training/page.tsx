import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import "@/components/training/training.css";
import {
  breadcrumbJsonLd,
  courseJsonLd,
  faqJsonLd,
  pageMetadata,
  serviceJsonLd,
  webpageJsonLd,
} from "@/lib/seo";

const title = "AI Training Programs for Generative and Agentic AI";
const description =
  "LLM Axis AI training covers Generative AI, Agentic AI, LLM engineering, RAG, and hands-on projects in a practical 12-week program for learners in India and internationally.";

const faqs = [
  {
    question: "What does the LLM Axis AI training program cover?",
    answer:
      "The 12-week program covers LLM fundamentals, prompt and context engineering, RAG and vector databases, AI agents, multi-agent systems, and deployment practices used to build working AI applications.",
  },
  {
    question: "Who can join AI training at LLM Axis?",
    answer:
      "Students, fresh graduates, working professionals, and career switchers can join. The program is delivered online for learners in India and international markets, including the USA, UK, Canada, and Australia.",
  },
  {
    question: "Is this Generative AI training or Agentic AI training?",
    answer:
      "Both. Learners start with Generative AI and LLM application development, then move into Agentic AI, tool use, and multi-agent workflows.",
  },
  {
    question: "How is the training delivered?",
    answer:
      "Learning is practical. Each stage includes guided labs, mini-projects, and a capstone so learners can show what they built, not only what they watched.",
  },
];

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/ai-training",
  keywords: [
    "AI training",
    "artificial intelligence training",
    "Generative AI training",
    "Agentic AI training",
    "AI engineering training",
  ],
});

export default function AiTrainingPage() {
  return (
    <main className="training-page">
      <JsonLd
        data={[
          webpageJsonLd({
            name: title,
            description,
            path: "/ai-training",
            speakableCssSelectors: ["#ai-training-title", "#ai-training-lead"],
          }),
          courseJsonLd({
            name: "LLM Axis AI Training Program",
            description,
            path: "/ai-training",
          }),
          serviceJsonLd({
            name: "LLM Axis AI Training",
            description,
            path: "/ai-training",
            serviceType: "AI training",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "AI Training", path: "/ai-training" },
          ]),
          faqJsonLd(faqs, "/ai-training"),
        ]}
      />
      <div className="training-shell">
        <nav aria-label="Breadcrumb">
          <p className="training-kicker">
            <Link href="/">Home</Link> / AI Training
          </p>
        </nav>
        <h1 id="ai-training-title">AI training for practical AI engineering</h1>
        <p className="training-lead" id="ai-training-lead">
          LLM Axis AI training helps learners build Generative AI and Agentic AI
          applications through a structured 12-week program. The focus is
          practical AI engineering: understanding models, connecting them to
          data, and shipping projects that work outside a notebook.
        </p>
        <div className="training-actions">
          <Link className="is-primary" href="/learning">
            View the 12-week program
          </Link>
          <Link className="is-secondary" href="/contact">
            Talk to the team
          </Link>
        </div>

        <section>
          <h2>What the AI training program offers</h2>
          <p>
            The program is an industry-oriented path from LLM basics to
            production-minded application work. Learners practice Generative AI
            training topics such as prompting, retrieval, and evaluation, then
            continue into Agentic AI training with tools, workflows, and
            multi-agent systems.
          </p>
        </section>

        <section>
          <h2>Who can join</h2>
          <div className="training-grid">
            <article className="training-card">
              <h3>Students and graduates</h3>
              <p>
                Build projects that show applied AI skills beyond classroom
                theory.
              </p>
            </article>
            <article className="training-card">
              <h3>Working professionals</h3>
              <p>
                Add LLM engineering, RAG, and agent development to an existing
                technical or domain background.
              </p>
            </article>
            <article className="training-card">
              <h3>Career switchers</h3>
              <p>
                Follow a guided sequence instead of collecting disconnected
                tutorials.
              </p>
            </article>
            <article className="training-card">
              <h3>International learners</h3>
              <p>
                Join online from India, the USA, the UK, Canada, Australia, and
                other markets.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2>Technologies covered</h2>
          <ul>
            <li>Large language models and LLM engineering</li>
            <li>RAG training with vector databases</li>
            <li>AI agent development and tool-using workflows</li>
            <li>Multi-agent systems with frameworks used in the program, including LangChain, LangGraph, and CrewAI</li>
            <li>Application delivery with FastAPI and cloud deployment basics</li>
          </ul>
        </section>

        <section>
          <h2>Practical learning and project experience</h2>
          <p>
            AI engineering training at LLM Axis is built around weekly labs,
            mini-projects, and a capstone. Learners apply retrieval, agents, and
            evaluation to realistic use cases, then assemble a portfolio that
            shows how the system was designed and tested.
          </p>
          <h3>Program structure and duration</h3>
          <p>
            The flagship program runs for 12 guided weeks. Early weeks establish
            Generative AI foundations. Later weeks cover RAG, agents,
            multi-agent systems, and deployment. See the{" "}
            <Link href="/learning">learning program</Link> for curriculum,
            mentorship, and enrollment.
          </p>
          <h3>Learning outcomes</h3>
          <ul>
            <li>Explain how LLM applications retrieve and use private data</li>
            <li>Build a RAG workflow and evaluate its answers</li>
            <li>Design an AI agent that uses tools to complete a task</li>
            <li>Describe how a multi-agent system divides work</li>
            <li>Present a capstone project with a clear problem, design, and result</li>
          </ul>
        </section>

        <section className="training-faq">
          <h2>AI training FAQs</h2>
          {faqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>

        <section>
          <h2>Related programs</h2>
          <p>
            If your goal is customer-facing AI delivery, read the{" "}
            <Link href="/fde-training">FDE training</Link> page. Forward
            Deployed Engineer training builds on the same AI engineering base.
          </p>
          <div className="training-related">
            <Link href="/learning">12-week AI program</Link>
            <Link href="/fde-training">Forward Deployed Engineer training</Link>
            <Link href="/blogs/forward-deployed-engineer-roadmap">FDE roadmap</Link>
            <Link href="/contact">Talk to LLM Axis about team training</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
