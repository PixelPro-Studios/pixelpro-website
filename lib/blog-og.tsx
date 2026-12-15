// Share image for a blog post (WhatsApp, LinkedIn, Facebook previews): the same design as the
// on-page thumbnail (components/blog/EditorialThumbnail.tsx). Used by every blog opengraph-image route.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { themeFor } from "@/components/blog/EditorialThumbnail";

export const BLOG_OG_SIZE = { width: 1200, height: 630 };

export async function renderBlogOgImage(title: string, slug: string) {
  const t = themeFor(slug);
  const [font, logo] = await Promise.all([
    readFile(path.join(process.cwd(), "app/fonts/oliveira.otf")),
    readFile(path.join(process.cwd(), "public/logos/pixelpro_logo_light.svg"), "utf8"),
  ]);
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "64px 72px",
          backgroundColor: "#0A0A0A",
          backgroundImage: `radial-gradient(circle at 84% 16%, ${t.second} 0, transparent 36%), radial-gradient(circle at 16% 90%, ${t.glow} 0, transparent 42%)`,
          color: "#FAFDFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 20, letterSpacing: 4, color: "rgba(250,253,255,0.65)" }}>
          <div style={{ width: 44, height: 2, backgroundColor: "#294EFF" }} />
          PIXELPRO JOURNAL
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", maxWidth: 900, fontFamily: "Oliveira", fontSize: 72, lineHeight: 1.05 }}>
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 14, fontSize: 26, color: "rgba(250,253,255,0.85)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={36} height={36} alt="" />
          PixelPro Studios
        </div>
      </div>
    ),
    { ...BLOG_OG_SIZE, fonts: [{ name: "Oliveira", data: font, style: "normal" }] },
  );
}
