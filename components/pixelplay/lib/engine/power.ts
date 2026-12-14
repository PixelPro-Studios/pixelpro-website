import type { CheckResult, PlayConfig } from "@/components/pixelplay/lib/types";
import { wantsScreenRental } from "@/components/pixelplay/lib/types";

/** Approximate watt draws for power sufficiency (planning only). */
const POWER_DRAW_W = {
  indoorLedPerSqm: 400,
  outdoorLedPerSqm: 700,
  speakerEach: 650,
  subEach: 1000,
  parEach: 400,
  movingHeadEach: 650,
  fogMachine: 1200,
  projector: 400,
} as const;

export function estimatePowerDrawW(config: PlayConfig): number {
  const { screen, audio, lighting } = config;
  const area = Math.max(0.5, screen.widthM * screen.heightM);
  let w = 0;

  if (wantsScreenRental(screen)) {
    if (screen.type === "indoor_led") w += area * POWER_DRAW_W.indoorLedPerSqm;
    else if (screen.type === "outdoor_led") w += area * POWER_DRAW_W.outdoorLedPerSqm;
    else w += POWER_DRAW_W.projector;
  }

  w += audio.speakerCount * POWER_DRAW_W.speakerEach;
  w += audio.subwooferCount * POWER_DRAW_W.subEach;

  if (lighting.package === "par_wash" || lighting.package === "both") {
    w += lighting.parCount * POWER_DRAW_W.parEach;
  }
  if (lighting.package === "moving_heads" || lighting.package === "both") {
    w += lighting.movingHeadCount * POWER_DRAW_W.movingHeadEach;
  }

  return Math.round(w);
}

/**
 * Power load is an internal planning number — we do not surface "too much
 * draw" warnings on checkout (they confuse clients). Keep the estimator for
 * ops / later quoting.
 */
export function evaluatePower(_config?: PlayConfig): CheckResult[] {
  return [];
}
