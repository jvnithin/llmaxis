export const SITE_URL = "https://llmaxis.in";
export const SITE_NAME = "LLM Axis";
export const SITE_LEGAL_NAME = "LLM Axis Private Limited";
export const SITE_EMAIL = "team@llmaxis.in";
export const SITE_PHONE = "+91-8309782214";
export const SITE_LOCALE = "en_IN";
export const DEFAULT_OG_IMAGE = "/logo.jpeg";

export const SITE_ADDRESS = {
  streetAddress: "2nd Floor, 17th Cross Rd, Sector 7, HSR Layout",
  addressLocality: "Bengaluru",
  addressRegion: "Karnataka",
  postalCode: "560102",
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
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: SITE_LEGAL_NAME,
    url: SITE_URL,
    logo: absoluteUrl(DEFAULT_OG_IMAGE),
    email: SITE_EMAIL,
    telephone: SITE_PHONE,
    foundingDate: "2024",
    description:
      "LLM Axis provides Generative AI and Agentic AI training, career resources, corporate AI programs, and AI talent services.",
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
    ],
    sameAs: [
      process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL,
      process.env.NEXT_PUBLIC_LLM_AXIS_LINKEDIN_URL,
      process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM_URL,
      process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK_URL,
    ].filter((value): value is string => Boolean(value && /^https?:\/\//i.test(value))),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en",
  };
}

export function courseJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "12-Week GenAI & Agentic AI Program",
    description:
      "Hands-on Generative AI and Agentic AI program with portfolio projects, mentorship, and job-ready skills.",
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      sameAs: SITE_URL,
    },
    url: absoluteUrl("/learning"),
    educationalLevel: "Professional",
    inLanguage: "en",
    offers: {
      "@type": "Offer",
      category: "Paid",
      url: absoluteUrl("/learning"),
      availability: "https://schema.org/InStock",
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
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
