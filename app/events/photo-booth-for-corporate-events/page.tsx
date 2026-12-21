// Design 2, live since 21 Dec 2026. Content: app/mockup/photo-booth-corporate-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/photo-booth-corporate-v3/content";

const title = "Photo Booth for Corporate Events Singapore | Logo Prints";
const description =
  "Photo booth for corporate events in Singapore: instant prints with your logo, a backdrop for your theme and crew to run it. For D&Ds, launches and more.";
const path = "/events/photo-booth-for-corporate-events";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/photo-booth-corporate_booth-ready-before-guests-arrive.webp",
});

export default function PhotoBoothCorporateEventsPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Photo Booth for Corporate Events Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Photo Booth for Corporate Events", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
