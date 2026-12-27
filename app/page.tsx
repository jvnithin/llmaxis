import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "@/components/home/home.css";
import HomeClientWrapper from "@/components/home/HomeClientWrapper";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhySection from "@/components/home/WhySection";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, webpageJsonLd } from "@/lib/seo";

const ExperienceSection = dynamic(
  () => import("@/components/home/ExperienceSection"),
);
const StoriesSection = dynamic(() => import("@/components/home/StoriesSection"));
const ContactSection = dynamic(() => import("@/components/home/ContactSection"));

const title = "AI Training and Forward Deployed Engineer Training | LLM Axis";
const description =
  "LLM Axis offers AI training and Forward Deployed Engineer training for Generative AI, Agentic AI, and practical AI engineering. Learn with projects, from India and online internationally.";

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
      <JsonLd data={webpageJsonLd({ name: title, description, path: "/" })} />
      <HomeClientWrapper>
        <HeroSection />
        <ServicesSection />
        <WhySection />
        <ExperienceSection />
        <StoriesSection />
        <ContactSection />
      </HomeClientWrapper>
    </main>
  );
}
