// Design 2, live since 21 Dec 2026. Content: app/mockup/rostrum-rental-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/rostrum-rental-v3/content";

const title = "Rostrum Rental Singapore | Lectern & Podium With Mic";
const description =
  "Rostrum rental in Singapore for award ceremonies, conferences and school events. Delivered, set up with a microphone and sound-checked. GeBIZ-registered.";
const path = "/services/rostrum-rental";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/rostrum-rental_rostrum-with-a-mic-on-a-mall-stage.webp",
});

export default function RostrumRentalPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Rostrum Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Rostrum Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
