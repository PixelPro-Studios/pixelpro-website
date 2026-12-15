// PixelPlay, PixelPro's own event layout planner, live since 14 Dec 2026 (was /plan-your-setup/; vercel.json redirects it).
// Page: app/mockup/plan-your-setup/PlanYourSetup.tsx; FAQs: app/mockup/plan-your-setup/faqs.ts; tool: components/pixelplay.
// Target searches (Rankr, 15 Dec 2026): event layout planner, event floor plan, stage layout. Not "event planner":
// people who search that want an event company.
import type { Metadata } from "next";
import JsonLd, { breadcrumbJsonLd, faqPageJsonLd } from "@/components/JsonLd";
import { absoluteUrl, organization, pageMetadata } from "@/lib/seo";
import PlanYourSetup from "@/app/mockup/plan-your-setup/PlanYourSetup";
import { FAQS } from "@/app/mockup/plan-your-setup/faqs";

const path = "/tools/event-layout-planner";
const description =
  "Event layout planner for Singapore venues. Place your stage, LED wall, speakers and lights in a free 3D room, check who hears clearly, then send the plan to us.";

export const metadata: Metadata = pageMetadata({
  title: "Event Layout Planner: Plan Your Setup in 3D",
  description,
  path,
  ogImage: "/planner/planner.webp",
});

const app = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "PixelPro Event Layout Planner",
  alternateName: "PixelPlay",
  url: absoluteUrl(path),
  description,
  applicationCategory: "DesignApplication",
  operatingSystem: "Any (web browser)",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "SGD" },
  provider: { "@type": "Organization", name: organization.name, url: organization.url },
};

export default function EventLayoutPlannerPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Event Layout Planner", path },
        ])}
      />
      <JsonLd data={app} />
      <JsonLd data={faqPageJsonLd(FAQS.map((f) => ({ question: f.q, answer: f.a })))} />
      <PlanYourSetup />
    </>
  );
}
