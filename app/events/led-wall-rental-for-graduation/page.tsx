// Design 2, live since 21 Dec 2026. Content: app/mockup/led-wall-graduation-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/led-wall-graduation-v3/content";

const title = "LED Wall Rental for Graduation Singapore | School Halls";
const description =
  "LED wall rental for graduation in Singapore: each graduate's name on screen as they walk up, in your school hall or a booked venue, with technicians on standby.";
const path = "/events/led-wall-rental-for-graduation";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/led-wall-graduation_stage-led-wall-and-seated-guests.webp",
});

export default function LedWallGraduationPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "LED Wall Rental for Graduation Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "LED Wall Rental for Graduation", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
