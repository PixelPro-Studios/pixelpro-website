// Design 2 since 8 Dec 2026 (Jovin approved, 7 Dec 11:30 PM). Content: app/mockup/speech-day-sound-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/speech-day-sound-v3/content";

const title = "Speech Day Sound System Rental Singapore";
const description =
  "Speech day sound system rental in Singapore: a rostrum mic for the speeches, wireless mics for emcees and performers, and a sound engineer on site. GeBIZ-registered.";
const path = "/events/speech-day-sound-system";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/school-sound-system-rental_speech-at-the-rostrum.webp",
});

export default function SpeechDaySoundSystemPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Speech Day Sound System Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Speech Day Sound System Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
