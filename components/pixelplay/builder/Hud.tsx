"use client";

import { Icon } from "@/components/pixelplay/builder/icons";
import { TipList } from "@/components/pixelplay/builder/Tips";
import type { Tip } from "@/components/pixelplay/lib/builder/insights";
import { useInsights } from "@/components/pixelplay/builder/useInsights";
import { usePlayStore } from "@/components/pixelplay/lib/store";
import { useEffect, useRef, useState } from "react";

export function Stars({ stars, className = "h-4 w-4" }: { stars: number; className?: string }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${stars} of 3 stars`}>
      {[0, 1, 2].map((i) => (
        <Icon
          key={i}
          name="star"
          filled={i < stars}
          className={`${className} ${i < stars ? "text-[#f5b301] drop-shadow-[0_1px_0_#b07e00]" : "text-[var(--line-strong)]"}`}
        />
      ))}
    </span>
  );
}

/** Small burst when the plan hits three stars. */
function Confetti({ nonce }: { nonce: number }) {
  if (!nonce) return null;
  const colors = ["#294eff", "#f5b301", "#ff8fa3", "#6aa8ff", "#c58bff"];
  return (
    <div key={nonce} className="pointer-events-none absolute bottom-full left-6 h-0 w-0" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI - Math.PI;
        const r = 50 + (i % 4) * 18;
        return (
          <span
            key={i}
            className="confetti-bit absolute block h-2 w-1.5 rounded-[1px]"
            style={
              {
                background: colors[i % colors.length],
                "--dx": `${Math.cos(a) * r}px`,
                "--dy": `${Math.sin(a) * r}px`,
                animationDelay: `${(i % 3) * 30}ms`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

/** One-line version of the top tip, so the HUD never changes height. */
function HudTip({ tip }: { tip: Tip }) {
  const applyFix = usePlayStore((s) => s.applyFix);
  const dot = tip.tone === "fail" ? "bg-[var(--fail)]" : tip.tone === "warn" ? "bg-[var(--warn)]" : "bg-[var(--info)]";
  return (
    <div className="flex h-10 min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] pr-1.5 pl-3">
      <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
      <p className="min-w-0 flex-1 truncate text-[0.8125rem] font-semibold text-[var(--ink)]" title={tip.title}>
        {tip.title}
      </p>
      {tip.fix ? (
        <button
          type="button"
          onClick={() => applyFix(tip.fix!.action)}
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--ink)] px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-black"
        >
          <Icon name="wand" className="h-3.5 w-3.5" />
          {tip.fix.label}
        </button>
      ) : null}
    </div>
  );
}

export function Hud() {
  const { insights } = useInsights();
  const setQuoteOpen = usePlayStore((s) => s.setQuoteOpen);
  const placed = usePlayStore((s) => s.placements.length);
  const [tipsOpen, setTipsOpen] = useState(false);
  const [burst, setBurst] = useState(0);
  const lastStars = useRef(insights.stars);

  useEffect(() => {
    if (insights.stars === 3 && lastStars.current < 3 && placed > 0) {
      setBurst((n) => n + 1);
    }
    lastStars.current = insights.stars;
  }, [insights.stars, placed]);

  const top = insights.tips[0];
  const toggleTips = () => setTipsOpen((v) => !v);

  return (
    <div className="builder-hud relative z-20 shrink-0">
      {tipsOpen ? (
        <div className="absolute right-0 bottom-full left-0 flex justify-center px-3 pb-2 sm:px-4">
          <div className="animate-step-in card max-h-[min(65dvh,32rem)] w-full max-w-xl overflow-y-auto p-4 shadow-[var(--shadow-lg)]">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-pixel text-base font-bold text-[var(--ink)]">Recommendations</p>
              <button type="button" onClick={() => setTipsOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-lg text-[var(--ink-subtle)] hover:text-[var(--ink)]" aria-label="Close">
                <Icon name="close" />
              </button>
            </div>
            <TipList tips={insights.tips} passed={insights.passed.length} />
          </div>
        </div>
      ) : null}

      <div className="hud-bar grid grid-cols-[1fr_auto_auto] items-center gap-2 border-t border-[var(--line)] bg-white/90 px-3 py-2.5 backdrop-blur-xl sm:flex sm:gap-4 sm:px-4">
        {/* Score */}
        <div className="hud-score relative flex min-w-0 items-center gap-2.5 sm:flex-1 lg:flex-none">
          <Confetti nonce={burst} />
          <div>
            <Stars stars={insights.stars} />
            <p className="font-silkscreen mt-0.5 text-[10px] text-[var(--ink-muted)]">
              SCORE {insights.score}
              {insights.coverage != null ? ` · ${Math.round(insights.coverage * 100)}% HEARD` : ""}
            </p>
          </div>
        </div>

        {/* Top tip */}
        <div className="hidden min-w-0 flex-1 lg:block">
          {top ? (
            <div className="flex items-center gap-2">
              <HudTip tip={top} />
              {insights.tips.length > 1 ? (
                <button
                  type="button"
                  onClick={toggleTips}
                  className="shrink-0 rounded-lg px-2 py-1 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-softer)]"
                >
                  +{insights.tips.length - 1} more
                </button>
              ) : null}
            </div>
          ) : (
            <p className="text-sm font-semibold text-[var(--ok)]">✓ Everything checks out</p>
          )}
        </div>

        <button
          type="button"
          onClick={toggleTips}
          className="relative flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--ink)] lg:hidden"
          aria-expanded={tipsOpen}
        >
          Tips
          {insights.tips.length ? (
            <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[var(--warn)] px-1 text-[10px] text-white">
              {insights.tips.length}
            </span>
          ) : null}
        </button>

        <button
          type="button"
          onClick={() => setQuoteOpen(true)}
          disabled={!placed}
          className="min-h-11 shrink-0 rounded-xl bg-[var(--accent)] px-3.5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-accent)] transition hover:-translate-y-px hover:bg-[var(--accent-hover)] disabled:opacity-45 disabled:hover:translate-y-0"
        >
          <span className="hidden sm:inline">Get it quoted →</span>
          <span className="sm:hidden">Quote →</span>
        </button>
      </div>
    </div>
  );
}
