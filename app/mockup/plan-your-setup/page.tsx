// MOCKUP by Rankr (14 Dec 2026). PixelPlay, PixelPro's event planner, as a page on the website. See ./PlanYourSetup.tsx. Review only.
import type { Metadata } from "next";
import PlanYourSetup from "./PlanYourSetup";

export const metadata: Metadata = {
  title: "Event Planner: See Your Setup in 3D",
  description: "Plan your event setup in 3D. Place the stage, LED wall, sound and lighting in your room, then send the plan to PixelPro Studios on WhatsApp for a quotation.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PlanYourSetup />;
}