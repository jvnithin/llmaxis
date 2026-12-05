import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "@/components/home/home.css";
import HomeClientWrapper from "@/components/home/HomeClientWrapper";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhySection from "@/components/home/WhySection";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

const ExperienceSection = dynamic(
  () => import("@/components/home/ExperienceSection"),
);
const StoriesSection = dynamic(() => import("@/components/home/StoriesSection"));
const ContactSection = dynamic(() => import("@/components/home/ContactSection"));

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME} | AI Training, Projects & Career Growth`,
  },
  description:
    "Learn Generative AI, Agentic AI, and AI engineering through real projects, expert mentorship, career roadmaps, and job-ready training from LLM Axis.",
  keywords: [
    "AI training",
    "AI bootcamp",
    "learn AI online",
    "Generative AI course",
    "Agentic AI program",
    "AI career program",
    "AI projects",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_NAME} | AI Training, Projects & Career Growth`,
    description:
      "Build real-world AI projects, learn from mentors, and get career-ready with LLM Axis.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} logo`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | AI Training & Career Growth`,
    description: "Learn AI with real-world projects and expert mentorship.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  return (
    <main>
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
