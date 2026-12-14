// Design 2 since 8 Dec 2026 (Jovin approved, 7 Dec 11:30 PM). Content: app/mockup/videography-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/videography-v3/content";

const title = "Event Videography & Video Production Singapore";
const description =
  "Event videography in Singapore: full event coverage, highlight reels, multi-camera, drone footage and same-day edits for corporate, school and outdoor events.";
const path = "/services/videography";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/videography_camera-crew-boarding-the-camera-boat.webp",
});

export default function VideographyPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Event Videography Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Videography", path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
