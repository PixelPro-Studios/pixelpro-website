// MOCKUP by Rankr (14 Dec 2026). School hall sound system, "Design 2" (_v3/ServiceV3.tsx). See ./content.ts. Review only.
import type { Metadata } from "next";
import ServiceV3 from "../_v3/ServiceV3";
import { c } from "./content";

export const metadata: Metadata = {
  title: "School Hall Sound System Rental Singapore | Concerts",
  description: "School hall sound system rental in Singapore for concerts and CCA shows: mics for singers and instruments, stage monitors and a sound engineer on site.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ServiceV3 c={c} />;
}
