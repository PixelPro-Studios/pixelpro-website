// Design 2, live since 21 Dec 2026. Content: app/mockup/event-production-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/event-production-v3/content";

const title = "Corporate Event Production Company Singapore | AV & Stage";
const description =
  "Corporate event production company in Singapore, also for school and public events. LED walls, sound, stage, lighting and crew on one quotation. GeBIZ-registered.";
const path = "/services/event-production";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/event-production_crew-and-led-wall-at-marina-barrage.webp",
});

export default function EventProductionPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Event Production Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Event Production", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
