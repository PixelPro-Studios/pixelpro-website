// MOCKUP by Rankr (7 Dec 2026). Event videography rewrite, "Design 2" (_v3/ServiceV3.tsx). See ./content.ts. Review only.
import type { Metadata } from "next";
import ServiceV3 from "../_v3/ServiceV3";
import { c } from "./content";

export const metadata: Metadata = {
  title: "Event Videography Singapore | Event Video Production",
  description: "Event videography in Singapore: full event coverage, highlight reels, multi-camera, drone footage and same-day edits for corporate, school and outdoor events.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ServiceV3 c={c} />;
}
