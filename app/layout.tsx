import type { Metadata, Viewport } from "next";
import "./globals.css";
import AppLayout from "@/components/layout/AppLayout";
import JsonLd from "@/components/seo/JsonLd";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  SITE_CONTENT_PUBLISHED,
  SITE_CONTENT_UPDATED,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
  TRAINER_NAME,
  absoluteUrl,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import localFont from "next/font/local";

// Self-hosted latin files keep production builds independent of Google Fonts.
// next/font/google on Next 16.2.2 can fail when Google returns an extensionless font URL.
const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 800",
  display: "swap",
  variable: "--font-jakarta",
});

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "400 800",
  display: "swap",
  variable: "--font-manrope",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "500 700",
  display: "swap",
  variable: "--font-space",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "500 700",
  display: "swap",
  variable: "--font-mono",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#526dff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AI Training and Forward Deployed Engineer Training | LLM Axis",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "LLM Axis AI training and Forward Deployed Engineer training in Generative AI and Agentic AI, with projects, from India and online.",
  applicationName: SITE_NAME,
  keywords: [
    "AI training",
    "AI trainings",
    "FDE training",
    "FDE trainings",
    "Forward Deployed Engineer training",
    "Generative AI course",
    "Agentic AI program",
    "AI bootcamp",
    "AI career roadmaps",
    "learn AI with projects",
    "AI corporate training",
    "hire AI talent",
  ],
  authors: [
    { name: SITE_NAME, url: SITE_URL },
    { name: TRAINER_NAME, url: absoluteUrl("/about") },
  ],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "education",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AI Training and Forward Deployed Engineer Training | LLM Axis",
    description:
      "LLM Axis offers AI training and Forward Deployed Engineer training for Generative AI, Agentic AI, and practical AI engineering.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: DEFAULT_OG_IMAGE_WIDTH,
        height: DEFAULT_OG_IMAGE_HEIGHT,
        alt: `${SITE_NAME} logo`,
      },
    ],
    locale: SITE_LOCALE,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Training and Forward Deployed Engineer Training | LLM Axis",
    description:
      "Build practical AI engineering skills through hands-on Generative AI, Agentic AI, and Forward Deployed Engineer training.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  verification: {
    // Keep existing Search Console token if present in env; avoid truncating hard-coded values.
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  other: {
    "format-detection": "telephone=no",
    date: SITE_CONTENT_UPDATED,
    revised: SITE_CONTENT_UPDATED,
    "article:published_time": SITE_CONTENT_PUBLISHED,
    "article:modified_time": SITE_CONTENT_UPDATED,
  },
};

const fontVars = `${jakarta.variable} ${manrope.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVars}>
      <body className={`${jakarta.className} antialiased text-[#0F172A] bg-white`}>
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <meta property="article:published_time" content={SITE_CONTENT_PUBLISHED} />
        <meta property="article:modified_time" content={SITE_CONTENT_UPDATED} />
        <meta property="og:updated_time" content={SITE_CONTENT_UPDATED} />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
