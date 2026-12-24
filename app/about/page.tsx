import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";
import { aboutFaqs } from "./about-content";
import JsonLd, { breadcrumbJsonLd, faqPageJsonLd } from "@/components/JsonLd";
import { pageMetadata, absoluteUrl, organization } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About PixelPro Studios | Event AV Company Singapore Since 2019",
  description:
    "PixelPro Studios is an event AV company in Singapore since 2019: 500+ events, 100+ schools and government agencies, a team of 40+ people and our own LED walls, sound and lighting.",
  path: "/about",
  ogImage: "/portfolio-jobs/event-production_crew-and-led-wall-at-marina-barrage.webp",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: absoluteUrl("/about"),
            name: "About PixelPro Studios",
            about: { "@type": "Organization", name: organization.legalName, url: organization.url },
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          faqPageJsonLd(aboutFaqs),
        ]}
      />
      <AboutPageClient />
    </>
  );
}
