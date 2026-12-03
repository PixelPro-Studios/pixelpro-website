// Design 2 since 3 Dec 2026 (Jovin approved). Content: app/mockup/dinner-and-dance-av-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/dinner-and-dance-av-v3/content";

const title = "Dinner and Dance AV Singapore";
const description =
  "Dinner and dance AV in Singapore: sound for the emcee and speeches, an LED wall for videos and the lucky draw, a stage and lighting, set up and run by our team.";
const path = "/events/dinner-and-dance-av";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-av-stage/pixelpro-studios-stage-productions-singapore-3.jpg",
});

export default function DinnerAndDanceAvPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Dinner and Dance AV Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Dinner and Dance AV", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
