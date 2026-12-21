// Design 2, live since 21 Dec 2026. Content: app/mockup/school-hall-sound-v3/content.ts.
import type { Metadata } from "next";
import JsonLd, {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import ServiceV3 from "@/app/mockup/_v3/ServiceV3";
import { c } from "@/app/mockup/school-hall-sound-v3/content";

const title = "School Hall Sound System Rental Singapore | Concerts";
const description =
  "School hall sound system rental in Singapore for concerts and CCA shows: mics for singers and instruments, stage monitors and a sound engineer on site. GeBIZ-registered.";
const path = "/events/school-hall-sound-system";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  ogImage: "/portfolio-jobs/school-hall-sound-system_mics-across-a-school-auditorium-stage.webp",
});

export default function SchoolHallSoundSystemPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "School Hall Sound System Rental Singapore",
          description,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "School Hall Sound System Rental", path: path },
        ])}
      />
      <JsonLd data={faqPageJsonLd(c.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <ServiceV3 c={c} />
    </>
  );
}
