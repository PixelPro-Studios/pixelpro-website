import { EVENT_LABELS } from "@/components/pixelplay/builder/EventSettings";
import { itemName, SCREEN_LABELS } from "@/components/pixelplay/lib/builder/catalog";
import type { Placement } from "@/components/pixelplay/lib/builder/types";
import { formatSgdRange } from "@/components/pixelplay/lib/pricing/estimate";
import { provideStage, wantsScreenRental, type PlayConfig, type PriceEstimate } from "@/components/pixelplay/lib/types";

export type PlanDetails = { date: string; venue: string; notes: string };

/** The layout as a WhatsApp message: one detail per line, with the page named so PixelPro can see where it came from. */
export function planMessage(config: PlayConfig, placements: Placement[], price: PriceEstimate, d: PlanDetails): string {
  const { venue, event, stage, screen } = config;
  const kit: string[] = [];
  if (provideStage(stage)) kit.push(`Stage ${stage.lengthM} m × ${stage.widthM} m, ${stage.heightM} m high`);
  if (wantsScreenRental(screen)) {
    const name = screen.type === "projector" ? "Projector screen" : `${SCREEN_LABELS[screen.type]} wall`;
    kit.push(`${name} ${screen.widthM} m × ${screen.heightM} m`);
  }
  const counts = new Map<string, number>();
  for (const p of placements) {
    if (p.kind === "stage" || p.kind === "led") continue;
    const name = itemName(p.kind, p.settings);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  for (const [name, n] of counts) kit.push(`${n} × ${name}`);

  const date = d.date && new Date(`${d.date}T00:00`).toLocaleDateString("en-SG", { day: "numeric", month: "short", year: "numeric" });
  const room = `${venue.name}, ${venue.lengthM} m × ${venue.depthM} m`;
  return [
    "Hi PixelPro, I planned my event setup on your website (from your event planner page).",
    `Date: ${date}`,
    `Venue: ${d.venue.trim() ? `${d.venue.trim()} (planned as: ${room})` : room}`,
    `Event type: ${EVENT_LABELS[event.type]}`,
    `Number of guests: ${event.pax}`,
    `Indoor or outdoor: ${venue.kind.startsWith("outdoor") ? "Outdoor" : "Indoor"}`,
    "Need operator on site: Yes/No",
    "Setup:",
    ...kit.map((k) => `- ${k}`),
    `Estimate shown: ${formatSgdRange(price.lowSgd, price.highSgd)} per day`,
    ...(d.notes.trim() ? [`Notes: ${d.notes.trim()}`] : []),
  ].join("\n");
}

export const planLink = (message: string) => `https://wa.me/6588605489?text=${encodeURIComponent(message)}`;
