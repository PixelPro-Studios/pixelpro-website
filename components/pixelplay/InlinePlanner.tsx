"use client";
// The planner inside the page (computers with a mouse). PlannerLauncher is the phone version (full screen).
// The box has CSS `contain: layout paint` (plan.css .pl-inline), so the planner's "fixed" pop-ups (setup screen, quote form) stay inside it.
// It carries data-pp-contain while in the box (Palette's drag chip reads it) and data-pp-active once
// clicked (BuilderScene only takes the mouse wheel and keys then).

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import "./pixelplay.css";

const BuilderShell = dynamic(() => import("./builder/BuilderShell").then((m) => m.BuilderShell), {
  ssr: false,
  loading: () => <p className="flex h-full items-center justify-center text-sm">Opening the planner…</p>,
});

/** Fired by the page's "Start planning" button. */
export const START_EVENT = "pixelplay:start";

export function InlinePlanner({ id, className, poster }: { id: string; className: string; poster: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [active, setActive] = useState(false);
  const [full, setFull] = useState(false);

  // the page button starts the planner too
  useEffect(() => {
    const start = () => {
      setStarted(true);
      setActive(true);
    };
    window.addEventListener(START_EVENT, start);
    return () => window.removeEventListener(START_EVENT, start);
  }, []);

  // a click inside the box hands it the wheel and keys; a click outside gives them back to the page
  useEffect(() => {
    if (!started) return;
    const down = (e: PointerEvent) => setActive(!!box.current?.contains(e.target as Node));
    document.addEventListener("pointerdown", down, true);
    return () => document.removeEventListener("pointerdown", down, true);
  }, [started]);

  // full screen: no page scroll, and the back button returns to the box instead of leaving the page
  useEffect(() => {
    if (!full) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    const back = () => setFull(false);
    window.addEventListener("popstate", back);
    return () => {
      root.style.overflow = before;
      window.removeEventListener("popstate", back);
    };
  }, [full]);

  return (
    <div
      ref={box}
      id={id}
      role="region"
      aria-label="Event planner"
      data-pp-inline=""
      data-pp-contain={full ? undefined : ""}
      data-pp-active={active || full ? "1" : "0"}
      // above the page's noise overlay (z-index 9999) and the menu when full screen
      className={full ? "pixelplay fixed inset-0 z-[10000]" : `pixelplay ${className}`}
    >
      {started ? (
        <BuilderShell
          inline={!full}
          onExpand={() => {
            history.pushState(null, "", "#planner");
            setFull(true);
          }}
          onExit={() => history.back()}
        />
      ) : (
        <button
          type="button"
          className="pl-inline-poster"
          onClick={() => {
            setStarted(true);
            setActive(true);
          }}
        >
          {poster}
          <span className="pl-inline-cta">Click to start planning</span>
        </button>
      )}
    </div>
  );
}
