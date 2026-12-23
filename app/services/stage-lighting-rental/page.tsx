// Design 2, draft 24 Dec 2026 (Rankr). Content: app/mockup/stage-lighting-rental-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/stage-lighting-rental-v3/content";

const title = "Stage Lighting Rental Singapore | Event Lighting, Set Up";
const description =
  "Stage lighting rental in Singapore: moving heads, wash lights, haze and low fog, delivered, set up and tested by our crew, with a lighting technician if you need one.";
const path = "/services/stage-lighting-rental";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/stage-lighting-rental_school-hall-stage-in-coloured-wash-light.webp",
});

export default function StageLightingRentalPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Stage Lighting Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Stage Lighting Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
