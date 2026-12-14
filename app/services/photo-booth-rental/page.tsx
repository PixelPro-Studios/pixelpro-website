// Design 2 since 8 Dec 2026 (Jovin approved, 7 Dec 11:30 PM). Content: app/mockup/photo-booth-rental-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/photo-booth-rental-v3/content";

const title = "Photo Booth Rental Singapore | Instant Prints";
const description =
  "Photo booth rental in Singapore with instant prints, your logo on the photo layout and a crew running the booth. For graduations, company events, parties and public events.";
const path = "/services/photo-booth-rental";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/photo-booth-rental_instant-print-booth-at-a-graduation.webp",
});

export default function PhotoBoothRentalPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Photo Booth Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Photo Booth Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
