import type { Metadata } from "next";

// Canonical host is the apex domain. www.llmaxis.in permanently redirects here.
export const SITE_URL = "https://llmaxis.in";
export const SITE_NAME = "LLM Axis";
export const SITE_LEGAL_NAME = "LLM Axis Private Limited";
export const SITE_EMAIL = "team@llmaxis.in";
export const SITE_PHONE = "+91-8309782214";
export const SITE_PHONE_ALT = "+91-6300205469";
export const SITE_LOCALE = "en_IN";
export const SITE_CONTENT_UPDATED = "2026-12-27";
export const SITE_CONTENT_PUBLISHED = "2026-04-17";
export const TRAINER_NAME = "Ganesh Adabala";
export const TRAINER_ID = `${SITE_URL}/#ganesh-adabala`;
export const TRAINER_LINKEDIN = "https://www.linkedin.com/in/ganeshadabala";
export const DEFAULT_OG_IMAGE = "/logo.jpeg";
export const DEFAULT_OG_IMAGE_WIDTH = 1536;
export const DEFAULT_OG_IMAGE_HEIGHT = 1024;

// Keep schema address aligned with the public contact page.
export const SITE_ADDRESS = {
  streetAddress: "Innov8 Mantri Commercio, Tower A, 5th Floor, Deeta, Bellandur",
  addressLocality: "Bengaluru",
  addressRegion: "Karnataka",
  postalCode: "560103",
  addressCountry: "IN",
} as const;

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "Organization"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: SITE_LEGAL_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(DEFAULT_OG_IMAGE),
      width: DEFAULT_OG_IMAGE_WIDTH,
      height: DEFAULT_OG_IMAGE_HEIGHT,
    },
    image: absoluteUrl("/MainLogo.webp"),
    email: SITE_EMAIL,
    telephone: SITE_PHONE,
    foundingDate: "2024",
    founder: {
      "@type": "Person",
      "@id": TRAINER_ID,
      name: TRAINER_NAME,
      jobTitle: "Founder and Lead Trainer",
      url: absoluteUrl("/about"),
    },
    areaServed: "Worldwide",
    knowsAbout: [
      "AI training",
      "Generative AI",
      "Agentic AI",
      "Forward Deployed Engineer training",
    ],
    description:
      "LLM Axis provides AI training in Generative AI, Agentic AI, and Forward Deployed Engineer skills, plus career resources, corporate programs, and AI talent services.",
    address: {
      "@type": "PostalAddress",
      ...SITE_ADDRESS,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: SITE_EMAIL,
        telephone: SITE_PHONE,
        areaServed: ["IN", "US"],
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: SITE_EMAIL,
        telephone: SITE_PHONE_ALT,
        areaServed: ["IN"],
        availableLanguage: ["English"],
      },
    ],
    sameAs: uniqueSameAs([
      process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL,
      process.env.NEXT_PUBLIC_LLM_AXIS_LINKEDIN_URL,
      process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM_URL,
      process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK_URL,
    ]),
  };
}

function uniqueSameAs(values: Array<string | undefined>) {
  const seen = new Set<string>();
  const urls: string[] = [];

  for (const value of values) {
    if (!value || !/^https?:\/\//i.test(value)) continue;
    try {
      const parsed = new URL(value);
      parsed.hash = "";
      parsed.search = "";
      const normalized = parsed.toString().replace(/\/$/, "");
      if (seen.has(normalized)) continue;
      seen.add(normalized);
      urls.push(normalized);
    } catch {
      // Ignore malformed social URLs rather than publishing them in JSON-LD.
    }
  }

  return urls;
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "LLM Axis provides AI training and Forward Deployed Engineer training in Generative AI and Agentic AI.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en",
  };
}

export function courseJsonLd(input?: {
  name?: string;
  description?: string;
  path?: string;
}) {
  const path = input?.path ?? "/learning";
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: input?.name ?? "12-Week Generative AI and Agentic AI Program",
    description:
      input?.description ??
      "Hands-on AI training covering Generative AI, Agentic AI, RAG, and Forward Deployed Engineer skills, with portfolio projects and mentorship.",
    provider: {
      "@type": "EducationalOrganization",
      name: SITE_NAME,
      sameAs: SITE_URL,
    },
    url: absoluteUrl(path),
    educationalLevel: "Professional",
    inLanguage: "en",
    timeRequired: "P12W",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "P12W",
    },
  };
}

export function webpageJsonLd(input: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "ContactPage" | "AboutPage" | "CollectionPage";
  speakableCssSelectors?: string[];
  author?: "organization" | "person";
  datePublished?: string;
  breadcrumb?: boolean;
}) {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": input.type ?? "WebPage",
    "@id": `${url}#webpage`,
    name: input.name,
    description: input.description,
    url,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    author: {
      "@id": input.author === "person" ? TRAINER_ID : `${SITE_URL}/#organization`,
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    datePublished: input.datePublished ?? SITE_CONTENT_PUBLISHED,
    dateModified: SITE_CONTENT_UPDATED,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(DEFAULT_OG_IMAGE),
      width: DEFAULT_OG_IMAGE_WIDTH,
      height: DEFAULT_OG_IMAGE_HEIGHT,
    },
    ...(input.breadcrumb
      ? { breadcrumb: { "@id": `${url}#breadcrumb` } }
      : {}),
    inLanguage: "en",
    ...(input.speakableCssSelectors && input.speakableCssSelectors.length > 0
      ? {
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: input.speakableCssSelectors,
          },
        }
      : {}),
  };
}

export function trainerJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": TRAINER_ID,
    name: TRAINER_NAME,
    jobTitle: "Founder and Lead Trainer",
    description:
      "Ganesh Adabala is the founder and lead trainer at LLM Axis. He teaches Generative AI, Agentic AI, and Forward Deployed Engineer skills.",
    url: absoluteUrl("/about"),
    image: {
      "@type": "ImageObject",
      url: absoluteUrl("/Ganesh.jpg"),
      width: 400,
      height: 400,
    },
    sameAs: [TRAINER_LINKEDIN],
    worksFor: { "@id": `${SITE_URL}/#organization` },
    knowsAbout: [
      "Generative AI",
      "Agentic AI",
      "Data Analytics",
      "Cloud technologies",
    ],
  };
}

export function faqJsonLd(items: { question: string; answer: string }[], path = "/") {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    isPartOf: { "@id": `${url}#webpage` },
    dateModified: SITE_CONTENT_UPDATED,
    inLanguage: "en",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url: absoluteUrl(input.path),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Worldwide",
    inLanguage: "en",
  };
}

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  keywords?: string[];
  index?: boolean;
}): Metadata {
  const url = absoluteUrl(input.path);
  const socialTitle = input.absoluteTitle
    ? input.title
    : `${input.title} | ${SITE_NAME}`;
  const index = input.index ?? true;

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    ...(input.keywords && input.keywords.length > 0 ? { keywords: input.keywords } : {}),
    alternates: {
      canonical: input.path,
    },
    openGraph: {
      title: socialTitle,
      description: input.description,
      url,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type: input.type ?? "website",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: DEFAULT_OG_IMAGE_WIDTH,
          height: DEFAULT_OG_IMAGE_HEIGHT,
          alt: `${SITE_NAME} logo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: input.description,
      images: [DEFAULT_OG_IMAGE],
    },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    other: {
      "format-detection": "telephone=no",
      date: SITE_CONTENT_UPDATED,
      revised: SITE_CONTENT_UPDATED,
      "article:published_time": SITE_CONTENT_PUBLISHED,
      "article:modified_time": SITE_CONTENT_UPDATED,
    },
  };
}

export function articleJsonLd(input: {
  title: string;
  description?: string;
  url: string;
  kind?: "roadmap" | "article";
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    mainEntityOfPage: input.url,
    url: input.url,
    image: input.image ? [absoluteUrl(input.image)] : [absoluteUrl(DEFAULT_OG_IMAGE)],
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(DEFAULT_OG_IMAGE),
      },
    },
    articleSection: input.kind === "roadmap" ? "AI Career Roadmaps" : "AI Articles",
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const pagePath = items[items.length - 1]?.path ?? "/";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(pagePath)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
