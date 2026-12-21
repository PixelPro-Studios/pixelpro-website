// Design 2, live since 21 Dec 2026. Content: app/mockup/photography-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/photography-v3/content";

const title = "Event Photography Singapore | Corporate Event Photographer";
const description =
  "Event photography in Singapore for conferences, dinners, schools and launches. Candid and planned shots, on-site headshots and same-day quick selects on request.";
const path = "/services/photography";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/photography_photographer-taking-a-group-photo-on-stage.webp",
});

export default function PhotographyPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Event Photography Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Event Photography", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
