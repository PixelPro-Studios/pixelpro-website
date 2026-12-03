// Design 2 since 3 Dec 2026 (Jovin approved). Content: app/mockup/town-hall-sound-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/town-hall-sound-v3/content";

const title = "Town Hall Sound System Rental Singapore";
const description =
  "Town hall sound system rental in Singapore: microphones for presenters, handheld mics for the Q&A, slides on screen and a sound engineer on site throughout.";
const path = "/events/town-hall-sound-system";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/town-hall-sound-system_full-atrium-led-wall.webp",
});

export default function TownHallSoundSystemPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Town Hall Sound System Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Town Hall Sound System Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
