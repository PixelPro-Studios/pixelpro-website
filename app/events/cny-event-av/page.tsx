// Design 2 since 30 Nov 2026 (Jovin approved, WhatsApp 7:04 PM). Content: app/mockup/cny-event-av-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/cny-event-av-v3/content";

const title = "Chinese New Year Event AV Singapore";
const description =
  "Chinese New Year event AV in Singapore: sound for the lo hei and speeches, an LED wall for the lucky draw and a stage for performances, set up and run by our team.";
const path = "/events/cny-event-av";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/events-hero/events_cny-event-av.webp",
});

export default function CnyEventAvPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Chinese New Year Event AV Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Chinese New Year Event AV", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
