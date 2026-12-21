import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "PixelPro Studios started in 2019 with two friends. Today our team provides AV, photography, videography and entertainment for events across Singapore.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutPageClient />;
}
