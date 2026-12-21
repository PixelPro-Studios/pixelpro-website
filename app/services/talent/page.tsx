// Design 2, live since 21 Dec 2026. Content: app/mockup/talent-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/talent-v3/content";

const title = "Corporate & Dinner and Dance Emcee Singapore | DJs, Bands";
const description =
  "Emcees for dinner and dances and corporate events in Singapore, plus DJs and live bands. Matched to your guests and languages, with sound and cues planned by us.";
const path = "/services/talent";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-av-audio/pixelpro-studios-sound-system-rental-singapore-6.jpg",
});

export default function TalentPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Emcee, DJ and Live Band Booking Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Emcees, DJs & Live Bands", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
