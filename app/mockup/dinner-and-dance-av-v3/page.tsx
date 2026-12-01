// MOCKUP by Rankr (1 Dec 2026). Dinner and dance AV, "Design 2" (_v3/ServiceV3.tsx). See ./content.ts. Review only.
import type { Metadata } from "next";
import ServiceV3 from "../_v3/ServiceV3";
import { c } from "./content";

export const metadata: Metadata = {
  title: "Dinner and Dance AV Singapore | Crew Included",
  description: "Dinner and dance AV in Singapore: sound for the emcee and speeches, an LED wall for videos and the lucky draw, a stage and lighting, set up and run by our team.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ServiceV3 c={c} />;
}
