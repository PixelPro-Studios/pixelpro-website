// MOCKUP by Rankr (1 Dec 2026). Town hall sound system, "Design 2" (_v3/ServiceV3.tsx). See ./content.ts. Review only.
import type { Metadata } from "next";
import ServiceV3 from "../_v3/ServiceV3";
import { c } from "./content";

export const metadata: Metadata = {
  title: "Town Hall Sound System Rental Singapore | Engineer Included",
  description: "Town hall sound system rental in Singapore: microphones for presenters, handheld mics for the Q&A, slides on screen and a sound engineer on site throughout.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ServiceV3 c={c} />;
}
