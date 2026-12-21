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

const title = "Emcee, DJ & Live Band for Events in Singapore";
const description =
  "Emcees, DJs, live bands and cultural performers for events in Singapore, matched to your guests and languages, with sound, stage and cues planned by our AV team.";
const path = "/services/talent";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/talent_dj-and-the-national-day-crowd.webp",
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
