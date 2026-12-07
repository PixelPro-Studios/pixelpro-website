// MOCKUP by Rankr (7 Dec 2026). Photo booth rental, "Design 2" (_v3/ServiceV3.tsx). See ./content.ts. Review only.
import type { Metadata } from "next";
import ServiceV3 from "../_v3/ServiceV3";
import { c } from "./content";

export const metadata: Metadata = {
  title: "Photo Booth Rental Singapore | Instant Prints",
  description: "Photo booth rental in Singapore with instant prints, your logo on the photo layout and a crew running the booth. For graduations, company events, parties and public events.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ServiceV3 c={c} />;
}
