// MOCKUP by Rankr (8 Dec 2026). Roadshow LED screen rental, "Design 2" (_v3/ServiceV3.tsx). See ./content.ts. Review only.
import type { Metadata } from "next";
import ServiceV3 from "../_v3/ServiceV3";
import { c } from "./content";

export const metadata: Metadata = {
  title: "Roadshow LED Screen Rental Singapore | Mall & Outdoor",
  description: "Roadshow LED screen rental in Singapore: a bright LED wall for mall atriums and outdoor sites, sound for your emcee, set up around the venue's hours with technicians on standby.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ServiceV3 c={c} />;
}
