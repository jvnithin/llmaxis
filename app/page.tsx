import type { Metadata } from "next";
import "@/components/home/home.css";
import HomeClientWrapper from "@/components/home/HomeClientWrapper";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhySection from "@/components/home/WhySection";
import AnswerSection, { HOME_FAQS } from "@/components/home/AnswerSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import StoriesSection from "@/components/home/StoriesSection";
import ContactSection from "@/components/home/ContactSection";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, trainerJsonLd, webpageJsonLd } from "@/lib/seo";

const title = "AI Training and Forward Deployed Engineer Training | LLM Axis";
const description =
  "LLM Axis AI training and Forward Deployed Engineer training in Generative AI and Agentic AI, with projects, from India and online.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/",
  absoluteTitle: true,
  keywords: [
    "AI training",
    "Forward Deployed Engineer training",
    "Generative AI training",
    "Agentic AI training",
  ],
});

export default function Home() {
  return (
    <main>
      <JsonLd
        data={[
          webpageJsonLd({
            name: title,
            description,
            path: "/",
            speakableCssSelectors: [
              "#home-title",
              "#home-answer",
              "#answers-lead",
              "#what-is-llm-axis-answer",
            ],
            author: "person",
            breadcrumb: true,
          }),
          trainerJsonLd(),
          breadcrumbJsonLd([{ name: "Home", path: "/" }]),
          faqJsonLd([...HOME_FAQS], "/"),
        ]}
      />
      <HomeClientWrapper>
        <HeroSection />
        <ServicesSection />
        <WhySection />
        <AnswerSection />
        <ExperienceSection />
        <StoriesSection />
        <ContactSection />
      </HomeClientWrapper>
    </main>
  );
}
