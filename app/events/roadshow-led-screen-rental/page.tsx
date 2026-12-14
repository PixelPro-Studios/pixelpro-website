// Design 2, approved by PixelPro on 14 Dec 2026. Content: app/mockup/roadshow-led-screen-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/roadshow-led-screen-v3/content";

const title = "Roadshow LED Screen Rental Singapore | Mall & Outdoor";
const description =
  "Roadshow LED screen rental in Singapore: a bright LED wall for mall atriums and outdoor sites, sound for your emcee, set up around the venue's hours with technicians on standby.";
const path = "/events/roadshow-led-screen-rental";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/roadshow-led-screen-rental_mall-atrium-festival-from-above.webp",
});

export default function RoadshowLedScreenRentalPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Roadshow LED Screen Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Roadshow LED Screen Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
