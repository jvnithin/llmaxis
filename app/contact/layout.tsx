import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import {
  SITE_EMAIL,
  SITE_NAME,
  breadcrumbJsonLd,
  pageMetadata,
  webpageJsonLd,
} from "@/lib/seo";

const title = "Contact Us";
const description = `Contact ${SITE_NAME} about AI training, FDE training, corporate programs, partnerships, and career support. Email ${SITE_EMAIL}.`;

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={[
          webpageJsonLd({
            name: title,
            description,
            path: "/contact",
            type: "ContactPage",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
