// PixelPlay, PixelPro's own event planner, live since 14 Dec 2026. Page: app/mockup/plan-your-setup/PlanYourSetup.tsx; tool: components/pixelplay.
import type { Metadata } from "next";
import JsonLd, { breadcrumbJsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import PlanYourSetup from "@/app/mockup/plan-your-setup/PlanYourSetup";

const path = "/plan-your-setup";

export const metadata: Metadata = pageMetadata({
  title: "Event Planner: See Your Setup in 3D",
  description:
    "Plan your event setup in 3D. Place the stage, LED wall, sound and lighting in your room, then send the plan to PixelPro Studios on WhatsApp for a quotation.",
  path,
  ogImage: "/planner/planner.webp",
});

export default function PlanYourSetupPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Event Planner", path },
        ])}
      />
      <PlanYourSetup />
    </>
  );
}