// Design 2 since 25 Nov 2026 (Jovin approved, WhatsApp 7:58 PM). Content: app/mockup/av-systems-v3/content.ts. Old page: AVSystemsPageClient.tsx, kept unused.
import type { Metadata } from "next";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/av-systems-v3/content";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";

// 23 Dec 2026 (Rankr): title, description and schema name aimed at "AV rental Singapore" (90 searches/month); was "AV Systems".
const title = "AV Rental Singapore | Sound, LED Walls & Crew, Set Up";
const description =
  "AV rental in Singapore: sound systems, LED walls, projectors, staging and lighting on one quotation, delivered, set up and tested by our technical crew.";
const path = "/services/av-systems";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/services-av-audio/pixelpro-studios-audio-visual-productions-singapore.jpg",
});

export default function AVSystemsPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "AV Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "AV Rental", path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
