// MOCKUP by Rankr (14 Dec 2026). LED wall rental for graduation, "Design 2" (_v3/ServiceV3.tsx). See ./content.ts. Review only.
import type { Metadata } from "next";
import ServiceV3 from "../_v3/ServiceV3";
import { c } from "./content";

export const metadata: Metadata = {
  title: "LED Wall Rental for Graduation Singapore | School Halls",
  description: "LED wall rental for graduation ceremonies in Singapore: each graduate's name on screen, your montage video, and stage and sound from one team. GeBIZ-registered.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ServiceV3 c={c} />;
}
