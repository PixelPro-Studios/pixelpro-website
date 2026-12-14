import { evaluateAudio, recommendSpeakerCount, recommendSubwooferCount } from "@/components/pixelplay/lib/engine/audio";
import { evaluateExtras, evaluateLighting, evaluateMics } from "@/components/pixelplay/lib/engine/general";
import { evaluateLed, maxLedHeightM } from "@/components/pixelplay/lib/engine/led";
import { evaluatePower } from "@/components/pixelplay/lib/engine/power";
import { evaluateStage } from "@/components/pixelplay/lib/engine/stage";
import type { CheckResult, PlayConfig } from "@/components/pixelplay/lib/types";

export function runSufficiencyEngine(config: PlayConfig): CheckResult[] {
  return [
    ...evaluateLed(config),
    ...evaluateAudio(config),
    ...evaluateStage(config),
    ...evaluatePower(config),
    ...evaluateLighting(config),
    ...evaluateMics(config),
    ...evaluateExtras(config),
  ];
}

export {
  evaluateAudio,
  evaluateLed,
  evaluateStage,
  evaluatePower,
  recommendSpeakerCount,
  recommendSubwooferCount,
  maxLedHeightM,
};
