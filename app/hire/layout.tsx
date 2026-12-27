import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd, webpageJsonLd } from "@/lib/seo";

const title = "Hire Industry-Ready AI Talent";
const description =
  "Hire industry-ready AI engineers from LLM Axis, trained on real-world Generative AI and Agentic AI projects.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/hire",
  keywords: ["hire AI talent", "hire AI engineers", "AI engineering talent"],
});

export default function HireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={[
          webpageJsonLd({ name: title, description, path: "/hire" }),
          serviceJsonLd({
            name: "Hire AI talent from LLM Axis",
            description,
            path: "/hire",
            serviceType: "AI talent hiring",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Hire Talent", path: "/hire" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
