// MOCKUP by Rankr (8 Dec 2026). Last-minute sound system rental, "Design 2" (_v3/ServiceV3.tsx). See ./content.ts. Review only.
import type { Metadata } from "next";
import ServiceV3 from "../_v3/ServiceV3";
import { c } from "./content";

export const metadata: Metadata = {
  title: "Last-Minute Sound System Rental Singapore | Urgent Bookings",
  description: "Last-minute sound system rental in Singapore: call or WhatsApp us 24/7 with your date and venue. Speakers, wireless mics and a sound engineer on standby throughout.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ServiceV3 c={c} />;
}
