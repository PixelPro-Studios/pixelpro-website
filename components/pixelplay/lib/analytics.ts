import { track } from "@/lib/analytics";

export function trackPlan(event: string, payload: Record<string, unknown>): void {
  track(`planner_${event}`, payload);
}
