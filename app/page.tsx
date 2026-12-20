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

const title = "AI Training & FDE Training Programs | LLM Axis";
const description =
  "Explore industry-oriented AI Training, Generative AI, Agentic AI and Forward Deployed Engineer (FDE) training programs at LLM Axis. Build practical AI engineering skills through hands-on learning.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/",
  absoluteTitle: true,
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
