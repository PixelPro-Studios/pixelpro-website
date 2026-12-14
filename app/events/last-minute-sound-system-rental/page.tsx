// Design 2, approved by PixelPro on 14 Dec 2026. Content: app/mockup/last-minute-sound-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/last-minute-sound-v3/content";

const title = "Last-Minute Sound System Rental Singapore | Urgent Bookings";
const description =
  "Last-minute sound system rental in Singapore: call or WhatsApp us 24/7 with your date and venue. Speakers, wireless mics and a sound engineer on standby throughout.";
const path = "/events/last-minute-sound-system-rental";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/last-minute-sound-system-rental_sound-desk-beside-the-stage.webp",
});

export default function LastMinuteSoundSystemRentalPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Last-Minute Sound System Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Last-Minute Sound System Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
