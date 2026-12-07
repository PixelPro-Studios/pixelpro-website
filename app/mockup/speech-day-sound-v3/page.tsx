// MOCKUP by Rankr (7 Dec 2026). Speech day sound system, "Design 2" (_v3/ServiceV3.tsx). See ./content.ts. Review only.
import type { Metadata } from "next";
import ServiceV3 from "../_v3/ServiceV3";
import { c } from "./content";

export const metadata: Metadata = {
  title: "Speech Day Sound System Rental Singapore | Engineer Included",
  description: "Speech day sound system rental in Singapore: a rostrum mic for the speeches, wireless mics for emcees and performers, and a sound engineer on site. GeBIZ-registered.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ServiceV3 c={c} />;
}
