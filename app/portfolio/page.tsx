// Design 2 since 21 Dec 2026. Page: app/mockup/portfolio-v3/PortfolioV3.tsx; project groups: groups.ts beside it.
import type { Metadata } from "next";
import { GROUPS } from "@/app/mockup/portfolio-v3/groups";
import PortfolioV3 from "@/app/mockup/portfolio-v3/PortfolioV3";
import JsonLd, { breadcrumbJsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Event Portfolio Singapore | AV, Photo & Video",
  description:
    "Events PixelPro Studios has set up, run, photographed and filmed in Singapore: dinners, conferences, school events, mall roadshows, outdoor events and concerts.",
  path: "/portfolio",
  ogImage: "/portfolio-jobs/event-production_national-day-crowd-at-marina-barrage.webp",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }])} />
      <PortfolioV3 groups={GROUPS} />
    </>
  );
}
