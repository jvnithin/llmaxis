import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { courseJsonLd, pageMetadata, webpageJsonLd } from "@/lib/seo";

const title = "12-Week Generative AI and Agentic AI Program";
const description =
  "Enroll in the LLM Axis 12-week program to design, build, and deploy Generative AI and Agentic AI applications through projects, mentorship, and Forward Deployed Engineer practice.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/learning",
});

export default function LearningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={[
          webpageJsonLd({ name: title, description, path: "/learning" }),
          courseJsonLd(),
        ]}
      />
      {children}
    </>
  );
}
