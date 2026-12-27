import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import "@/components/training/training.css";
import {
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_LEGAL_NAME,
  SITE_NAME,
  SITE_PHONE,
  breadcrumbJsonLd,
  pageMetadata,
  trainerJsonLd,
  webpageJsonLd,
} from "@/lib/seo";

const title = "About LLM Axis";
const description =
  "LLM Axis is an AI training company in Bengaluru. Learn who we teach, who leads the programs, and how to contact the team.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="training-page">
      <JsonLd
        data={[
          webpageJsonLd({
            name: title,
            description,
            path: "/about",
            type: "AboutPage",
            speakableCssSelectors: ["#about-title", "#about-lead"],
            author: "person",
            datePublished: "2026-12-27",
          }),
          trainerJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <div className="training-shell">
        <nav aria-label="Breadcrumb">
          <p className="training-kicker">
            <Link href="/">Home</Link> / About
          </p>
        </nav>
        <h1 id="about-title">About LLM Axis</h1>
        <p className="training-lead" id="about-lead">
          LLM Axis is an AI training company. {SITE_LEGAL_NAME} teaches
          Generative AI, Agentic AI, and Forward Deployed Engineer skills
          through practical programs, free career resources, and team training.
        </p>
        <p>
          Page updated <time dateTime="2026-12-27">27 December 2026</time>.
        </p>

        <section>
          <h2 id="about-what">What does LLM Axis do?</h2>
          <p>
            LLM Axis helps learners and organizations build practical AI skills.
            The work includes AI training, Forward Deployed Engineer training, a
            12-week Generative AI and Agentic AI program, career resources, and
            support for teams that want to hire trained AI talent.
          </p>
        </section>

        <section>
          <h2 id="about-trainer">Who leads the training?</h2>
          <p>
            Ganesh Adabala is the founder and lead trainer at LLM Axis. He is a
            Data and AI trainer with experience across Microsoft, Amazon,
            Eurofins, and Neudesic. His teaching focuses on Generative AI,
            Agentic AI, data, and cloud work that learners can apply in real
            projects.
          </p>
          <p>
            Read the full trainer profile on the{" "}
            <Link href="/learning#trainer">12-week program page</Link>.
          </p>
        </section>

        <section>
          <h2 id="about-contact">Where is LLM Axis based?</h2>
          <p>
            {SITE_NAME} is based at {SITE_ADDRESS.streetAddress}, {SITE_ADDRESS.addressLocality}, {SITE_ADDRESS.addressRegion} {SITE_ADDRESS.postalCode}, India. Email {SITE_EMAIL} or call {SITE_PHONE}.
          </p>
          <div className="training-related">
            <Link href="/ai-training">AI training</Link>
            <Link href="/fde-training">FDE training</Link>
            <Link href="/learning">12-week program</Link>
            <Link href="/contact">Contact LLM Axis</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
