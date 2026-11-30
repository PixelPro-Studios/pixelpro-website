// Design 2 since 30 Nov 2026 (Jovin approved, WhatsApp 7:04 PM). Content: app/mockup/stage-rental-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/stage-rental-v3/content";

const title = "Stage Rental Singapore";
const description =
  "Modular stage platform rental in Singapore, 60 to 100 cm high, with skirting and access steps, set up and dismantled by our crew.";
const path = "/services/stage-rental";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/services-hero/services_stage-rental.webp",
});

export default function StageRentalPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Stage Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Stage Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
