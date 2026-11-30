// Design 2 since 30 Nov 2026 (Jovin approved, WhatsApp 7:04 PM). Content: app/mockup/projector-rental-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/projector-rental-v3/content";

const title = "Projector Rental Singapore";
const description =
  "Projector and screen rental in Singapore for seminars, town halls, school events and outdoor movie nights, set up, tested and dismantled by our crew.";
const path = "/services/projector-rental";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/services-hero/projector-rental_tampines-movie-screening.webp",
});

export default function ProjectorRentalPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Projector and Screen Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Projector Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
