"use client";

import { useInsights } from "@/components/pixelplay/builder/useInsights";
import { trackPlan } from "@/components/pixelplay/lib/analytics";
import { usePlayStore } from "@/components/pixelplay/lib/store";
import { planLink, planMessage } from "@/components/pixelplay/lib/whatsapp";
import { useState } from "react";

const field =
  "mt-1.5 w-full rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-2.5 text-sm font-normal text-[var(--ink)]";
const label = "block text-[0.8125rem] font-semibold text-[var(--ink)]";

/** Last step: the layout goes to PixelPro as a WhatsApp message the visitor sends themselves. */
export function WhatsAppForm() {
  const config = usePlayStore((s) => s.config);
  const placements = usePlayStore((s) => s.placements);
  const { price } = useInsights();
  const [d, setD] = useState({ date: "", venue: "", notes: "" });
  const set = (k: keyof typeof d) => (e: { target: { value: string } }) => setD((v) => ({ ...v, [k]: e.target.value }));

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xl tracking-tight text-[var(--ink)]">Send this plan to PixelPro</h3>
        <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
          WhatsApp opens with your layout written out. Check it, press send, and we&apos;ll reply with a quotation.
        </p>
      </div>
      <label className={label}>
        Event date (optional)
        <input type="date" className={field} value={d.date} onChange={set("date")} />
      </label>
      <label className={label}>
        Your venue (optional)
        <input className={field} value={d.venue} onChange={set("venue")} placeholder="Name of the hall, hotel or site" />
      </label>
      <label className={label}>
        Anything else? (optional)
        <textarea rows={3} className={field} value={d.notes} onChange={set("notes")} />
      </label>
      <a
        href={planLink(planMessage(config, placements, price, d))}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackPlan("whatsapp_clicked", { venue: config.venue.name, event: config.event.type, pax: config.event.pax })}
        className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#25d366] px-4 py-3 text-sm font-semibold text-[#03200e] transition hover:bg-[#2ee173]"
      >
        Send my plan on WhatsApp
      </a>
    </div>
  );
}
