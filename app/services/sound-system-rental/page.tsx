// Design 2 since 30 Nov 2026 (Jovin approved, WhatsApp 7:04 PM). Content: app/mockup/sound-system-rental-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/sound-system-rental-v3/content";

const title = "Sound System Rental Singapore";
const description =
  "Sound system rental in Singapore: speakers, microphones and digital mixers, set up, sound-checked and run by our sound engineers.";
const path = "/services/sound-system-rental";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/services-hero/sound-system-rental_ndp-marina-barrage-crowd.webp",
});

export default function SoundSystemRentalPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Sound System Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Sound System Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
