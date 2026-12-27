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

const title = "Forward Deployed Engineer Training";
const description =
  "Forward Deployed Engineer training at LLM Axis covers FDE skills: AI engineering, LLM applications, AI agent development, and production delivery for real business problems.";

const faqs = [
  {
    question: "What does FDE mean?",
    answer:
      "FDE means Forward Deployed Engineer. A Forward Deployed Engineer works close to the customer or business team, then designs, builds, integrates, and deploys the technical solution.",
  },
  {
    question: "What does an FDE do?",
    answer:
      "An FDE clarifies an operational problem, designs a workable system, implements integrations, deploys the application, and stays involved while the solution is used in the real environment.",
  },
  {
    question: "Is FDE training the same as general AI training?",
    answer:
      "They overlap. AI training builds Generative AI and Agentic AI skills. FDE training adds the delivery skills used when those systems have to work for a customer: scoping, integration, deployment, and production support.",
  },
  {
    question: "Does LLM Axis offer an FDE certification program?",
    answer:
      "LLM Axis focuses on practical Forward Deployed Engineer training and project evidence. A certificate alone does not prove that someone can deliver an AI system. Review the program and the public FDE roadmap before you enroll.",
  },
];

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/fde-training",
  keywords: [
    "Forward Deployed Engineer",
    "Forward Deployed Engineering",
    "FDE training",
    "Forward Deployed AI Engineering",
  ],
});

export default function FdeTrainingPage() {
  return (
    <main className="training-page">
      <JsonLd
        data={[
          webpageJsonLd({
            name: title,
            description,
            path: "/fde-training",
            speakableCssSelectors: ["#fde-training-title", "#fde-training-lead"],
          }),
          courseJsonLd({
            name: "LLM Axis Forward Deployed Engineer Training",
            description,
            path: "/fde-training",
          }),
          serviceJsonLd({
            name: "LLM Axis Forward Deployed Engineer Training",
            description,
            path: "/fde-training",
            serviceType: "Forward Deployed Engineer training",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "FDE Training", path: "/fde-training" },
          ]),
          faqJsonLd(faqs, "/fde-training"),
        ]}
      />
      <div className="training-shell">
        <nav aria-label="Breadcrumb">
          <p className="training-kicker">
            <Link href="/">Home</Link> / FDE Training
          </p>
        </nav>
        <h1 id="fde-training-title">FDE training for Forward Deployed Engineers</h1>
        <p className="training-lead" id="fde-training-lead">
          FDE stands for Forward Deployed Engineer. LLM Axis FDE training
          prepares learners to combine AI engineering with customer-facing
          delivery: understanding the problem, building LLM applications and AI
          agents, and taking the system into a production setting.
        </p>
        <div className="training-actions">
          <Link className="is-primary" href="/learning">
            Explore the training program
          </Link>
          <Link className="is-secondary" href="/blogs/forward-deployed-engineer-roadmap">
            Read the FDE roadmap
          </Link>
        </div>

        <section>
          <h2>What Forward Deployed Engineering means</h2>
          <p>
            Forward Deployed Engineering is the practice of putting engineers
            close to the environment where software is used. Instead of handing
            a finished model to another team, a Forward Deployed Engineer works
            with the people who own the workflow, then builds the integration
            that makes the system useful.
          </p>
        </section>

        <section>
          <h2>What an FDE does</h2>
          <ul>
            <li>Translate an ambiguous business problem into a technical scope</li>
            <li>Design LLM applications and AI agent workflows around real data</li>
            <li>Integrate the solution with existing tools and processes</li>
            <li>Deploy, evaluate, and support a production-ready AI system</li>
            <li>Explain tradeoffs to both engineers and business stakeholders</li>
          </ul>
        </section>

        <section>
          <h2>Skills required to become an FDE</h2>
          <div className="training-grid">
            <article className="training-card">
              <h3>AI engineering</h3>
              <p>
                Generative AI, retrieval, evaluation, and the judgment to know
                when a model answer is not reliable.
              </p>
            </article>
            <article className="training-card">
              <h3>Agentic AI</h3>
              <p>
                AI agent development, tool use, and multi-agent coordination for
                tasks that need more than a single prompt.
              </p>
            </article>
            <article className="training-card">
              <h3>Delivery</h3>
              <p>
                APIs, deployment, monitoring, and the ability to keep a system
                working after the demo.
              </p>
            </article>
            <article className="training-card">
              <h3>Customer collaboration</h3>
              <p>
                Clear communication, requirement discovery, and ownership from
                first conversation through rollout.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2>Technologies covered in FDE training</h2>
          <p>
            Forward Deployed Engineer training at LLM Axis uses the same
            practical stack as the AI program: LLM applications, RAG and vector
            databases, agent frameworks such as LangChain, LangGraph, and
            CrewAI, FastAPI services, and cloud deployment basics. The
            difference is the outcome. Learners practice applying those tools to
            enterprise AI solutions, not only isolated exercises.
          </p>
          <h3>Practical project-based learning</h3>
          <p>
            The 12-week program uses labs, portfolio builds, and a capstone.
            FDE-oriented work emphasizes integration, deployment, and explaining
            how the system serves a real workflow. Start with{" "}
            <Link href="/ai-training">AI training</Link> if you want the broader
            program overview, or open the{" "}
            <Link href="/learning">learning page</Link> to enroll.
          </p>
          <h3>Career pathways and learning outcomes</h3>
          <ul>
            <li>Describe Forward Deployed Engineering in plain language</li>
            <li>Scope an AI use case with constraints, data, and success checks</li>
            <li>Build and deploy an LLM or agent application</li>
            <li>Show project evidence that an employer can review</li>
          </ul>
          <p>
            Career outcomes depend on prior experience, portfolio quality, and
            the hiring market. Training does not guarantee a job, salary, or
            visa.
          </p>
        </section>

        <section className="training-faq">
          <h2>FDE training FAQs</h2>
          {faqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>

        <section>
          <h2>Continue learning</h2>
          <div className="training-related">
            <Link href="/ai-training">AI training programs</Link>
            <Link href="/learning">12-week program</Link>
            <Link href="/blogs/forward-deployed-engineer-roadmap">
              Forward Deployed Engineer roadmap
            </Link>
            <Link href="/contact">Contact LLM Axis</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
