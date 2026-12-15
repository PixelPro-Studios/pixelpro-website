// Blog thumbnail made in code, so every post gets one without a photo (same idea as Lullaflex's EditorialThumbnail).
// Near-black card, a stage-light glow picked from the slug, a faint LED pixel grid, the title and the logo.
// The share image (app/blog/[slug]/opengraph-image.tsx) uses the same THEMES, so the two always match.

export const THEMES = [
  { glow: "rgba(41, 78, 255, 0.62)", second: "rgba(120, 150, 255, 0.22)" }, // PixelPro blue
  { glow: "rgba(0, 170, 210, 0.5)", second: "rgba(41, 78, 255, 0.24)" }, // cool cyan wash
  { glow: "rgba(214, 140, 40, 0.5)", second: "rgba(41, 78, 255, 0.2)" }, // warm stage amber
  { glow: "rgba(130, 70, 230, 0.55)", second: "rgba(41, 78, 255, 0.22)" }, // violet
] as const;

export function themeFor(slug: string) {
  const n = Array.from(slug).reduce((total, ch) => total + ch.charCodeAt(0), 0);
  return THEMES[n % THEMES.length];
}

export function EditorialThumbnail({ title, slug, className = "" }: { title: string; slug: string; className?: string }) {
  const t = themeFor(slug);
  return (
    <div
      aria-hidden="true"
      // sized by the card's own width (container query units), so it reads the same in a small card and a wide header
      className={`@container relative isolate flex aspect-[3/2] w-full overflow-hidden bg-brand-black ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 84% 16%, ${t.second} 0, transparent 36%), radial-gradient(circle at 16% 90%, ${t.glow} 0, transparent 42%), linear-gradient(118deg, rgba(255,255,255,0.04), transparent 42%)`,
      }}
    >
      {/* LED pixel grid, fading out toward the bottom right */}
      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1.4px)] [background-size:14px_14px] [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]" />
      <div className="absolute -right-16 -bottom-24 h-64 w-64 rounded-full border border-white/10" />
      <div className="absolute -right-4 -bottom-12 h-40 w-40 rounded-full border border-white/10" />

      <div className="relative z-10 flex w-full flex-col px-[7cqw] py-[6cqw]">
        <div className="flex items-center gap-[2cqw] font-sans text-[clamp(0.55rem,2.1cqw,0.8rem)] font-semibold uppercase tracking-[0.2em] text-brand-off-white/65">
          <span className="h-px w-[6cqw] bg-brand-blue" />
          PixelPro Journal
        </div>

        <p className="my-auto line-clamp-4 max-w-[17ch] font-display text-[clamp(1rem,7.6cqw,2.8rem)] leading-[1.05] tracking-[-0.01em] text-balance text-brand-off-white">
          {title}
        </p>

        <div className="ml-auto flex items-center gap-[1.5cqw] text-brand-off-white/85">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/pixelpro_logo_light.svg" alt="" className="h-[clamp(1rem,4cqw,1.6rem)] w-[clamp(1rem,4cqw,1.6rem)]" />
          <span className="font-sans text-[clamp(0.7rem,2.6cqw,1rem)] font-semibold tracking-[0.04em]">PixelPro Studios</span>
        </div>
      </div>
    </div>
  );
}
