"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./pixelplay.css";

// the 3D code only downloads when someone opens the planner
const BuilderShell = dynamic(() => import("./builder/BuilderShell").then((m) => m.BuilderShell), {
  ssr: false,
  loading: () => <p className="flex h-full items-center justify-center text-sm">Opening the planner…</p>,
});

export function PlannerLauncher({ className, children }: { className: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    const close = () => setOpen(false);
    window.addEventListener("popstate", close);
    return () => {
      root.style.overflow = before;
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          // so the phone's back button closes the planner instead of leaving the page
          history.pushState(null, "", "#planner");
          setOpen(true);
        }}
      >
        {children}
      </button>
      {open
        ? createPortal(
            // above the page's noise overlay (z-index 9999) and the menu
            <div role="dialog" aria-modal="true" aria-label="Event planner" className="pixelplay fixed inset-0 z-[10000]">
              <BuilderShell onExit={() => history.back()} />
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
