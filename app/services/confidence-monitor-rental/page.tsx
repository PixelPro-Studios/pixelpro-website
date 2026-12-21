// Design 2, live since 21 Dec 2026. Content: app/mockup/confidence-monitor-rental-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/confidence-monitor-rental-v3/content";

const title = "Confidence Monitor Rental Singapore | Slides & Timer";
const description =
  "Confidence monitor rental in Singapore for conferences, town halls and pitch days. Slides, notes or a countdown facing your speaker, set up by our crew.";
const path = "/services/confidence-monitor-rental";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/confidence-monitor_countdown-on-a-pitch-stage.webp",
});

export default function ConfidenceMonitorRentalPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Confidence Monitor Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Confidence Monitor Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
