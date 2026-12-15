"use client";
// The tool itself lives in components/pixelplay (source: PixelPro-Studios/pixelplay).
// Computers with a mouse plan inside the page (InlinePlanner); phones and tablets open it full screen (PlannerLauncher).
// Either way the 3D code only downloads when someone starts, so the page stays light.
import Image from "next/image";
import { useEffect, useState } from "react";
import { InlinePlanner, START_EVENT } from "@/components/pixelplay/InlinePlanner";
import { PlannerLauncher } from "@/components/pixelplay/PlannerLauncher";
import { waLink } from "../_v2/data";
import { ArrowLink, Badge, FloatingWa, WaComposer, WaIcon, useReveal } from "../_v3/parts";
import "./plan.css";

const WA = waLink("Hi PixelPro, I'd like a quote for an event (from your event planner page).\nDate: \nVenue: \nEvent name & type: \nNumber of guests: \nWhat I need: \nIndoor or outdoor: \nNeed operator on site: Yes/No");

const STEPS = [
  { img: "/planner/setup.webp", alt: "Choosing a room and the number of guests in the PixelPro event planner", h: "Choose your room and event", p: "Pick a ballroom, hall or outdoor space and set the number of guests. You start with a setup you can change." },
  { img: "/planner/sound-map.webp", alt: "Sound map in the PixelPro event planner showing where guests hear clearly", h: "Move things around", p: "Place the stage, LED wall, speakers and lights. The sound map shows where your guests will hear clearly." },
  { img: "/planner/send.webp", alt: "Sending an event plan to PixelPro on WhatsApp", h: "Send it to us", p: "WhatsApp opens with your plan written out. Press send, and we'll reply with a quotation." },
];

// a big screen and a mouse: dragging in a box on a phone fights the page scroll
function useInlinePlanner() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    setOk(m.matches);
    const on = () => setOk(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return ok;
}

const SHOT = (
  <Image src="/planner/planner.webp" alt="PixelPro event planner with a stage, LED wall, speakers and lighting in a 3D hall" width={1600} height={1000} priority quality={75} sizes="(min-width: 1200px) 1120px, 100vw" />
);

export default function PlanYourSetup() {
  useReveal();
  const inline = useInlinePlanner();
  return (
    <main className="v3">
      <FloatingWa wa={WA} endId="quote" />

      <header id="top" className="v3-hero pl-hero">
        <div className="v3-hero-in">
          <Badge />
          <h1 className="v3-h1 v3-rise-h">Plan Your Event Setup in 3D</h1>
          <p className="v3-lead v3-rise" style={{ animationDelay: "80ms" }}>
            Place your stage, LED wall, sound and lighting in a 3D room and see how it all fits. It&apos;s free, with no sign-up.
          </p>
          <div className="v3-btns v3-rise" style={{ animationDelay: "140ms" }}>
            {inline ? (
              <button
                type="button"
                className="v3-btn pl-start"
                onClick={() => {
                  document.getElementById("planner")?.scrollIntoView({ behavior: "smooth", block: "center" });
                  window.dispatchEvent(new Event(START_EVENT));
                }}
              >
                Start planning
              </button>
            ) : (
              <PlannerLauncher className="v3-btn pl-start">Start planning</PlannerLauncher>
            )}
            <a href={WA} target="_blank" rel="noopener noreferrer" className="v3-btn v3-btn-line">
              <WaIcon /> WhatsApp us instead
            </a>
          </div>
        </div>
        {inline ? (
          <InlinePlanner id="planner" className="pl-inline v3-rise" poster={SHOT} />
        ) : (
          <PlannerLauncher className="pl-shot v3-rise">{SHOT}</PlannerLauncher>
        )}
      </header>

      <section className="v3-sheet v3-sheet-charcoal" aria-labelledby="steps-h">
        <div className="v3-wrap">
          <h2 id="steps-h" className="v3-h2" data-rv>
            How it works
          </h2>
          <ol className="pl-steps">
            {STEPS.map((s) => (
              <li key={s.h} data-rv>
                <Image src={s.img} alt={s.alt} width={960} height={720} quality={75} sizes="(min-width: 900px) 33vw, 100vw" />
                <h3 className="v3-x-t">{s.h}</h3>
                <p className="v3-body">{s.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="quote" className="v3-sheet v3-sheet-black v3-sheet-last" aria-labelledby="quote-h">
        <div className="v3-wrap">
          <div className="v3-cta2">
            <div data-rv>
              <h2 id="quote-h" className="v3-h2 v3-cta2-h">
                Request a Quotation
              </h2>
              <p className="v3-body" style={{ marginTop: 16 }}>
                Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we&apos;ll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.
              </p>
              <div className="v3-links v3-cta2-links">
                <ArrowLink href="tel:+6588605489">Prefer to talk? Call +65 8860 5489</ArrowLink>
              </div>
            </div>
            <div data-rv>
              <WaComposer template={decodeURIComponent(WA.split("?text=")[1] ?? "")} greeting="Hi! Send us these details and we'll send you a quotation." />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}