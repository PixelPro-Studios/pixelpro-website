"use client";
// The tool itself lives in components/pixelplay (source: PixelPro-Studios/pixelplay).
// Computers with a mouse plan inside the page (InlinePlanner); phones and tablets open it full screen (PlannerLauncher).
// Either way the 3D code only downloads when someone starts, so the page stays light.
import Image from "next/image";
import { useEffect, useState } from "react";
import { InlinePlanner, START_EVENT } from "@/components/pixelplay/InlinePlanner";
import { PlannerLauncher } from "@/components/pixelplay/PlannerLauncher";
import { waLink } from "../_v2/data";
import { Accordion, ArrowLink, Badge, FloatingWa, WaComposer, WaIcon, useReveal } from "../_v3/parts";
import { FAQS } from "./faqs";
import "./plan.css";

const WA = waLink("Hi PixelPro, I'd like a quote for an event (from your event planner page).\nDate: \nVenue: \nEvent name & type: \nNumber of guests: \nWhat I need: \nIndoor or outdoor: \nNeed operator on site: Yes/No");

const STEPS = [
  { img: "/planner/setup.webp", alt: "Choosing a room and the number of guests in the event layout planner", h: "Choose your room and event", p: "Pick the room closest to your venue, from a school hall to a hotel ballroom, and set your guest count. You start with a suggested setup that you can change." },
  { img: "/planner/sound-map.webp", alt: "Sound map in the event layout planner showing where guests hear clearly", h: "Drag your stage layout into place", p: "Place the stage, LED wall, speakers and lights where you want them. The sound map shows where your guests will hear clearly." },
  { img: "/planner/send.webp", alt: "Sending an event layout plan to PixelPro on WhatsApp", h: "Send it to us", p: "WhatsApp opens with your plan written out. Press send, and we'll reply with a quotation." },
];

// colours match the planner's own sound map legend (components/pixelplay/builder/BuilderShell.tsx)
const SOUND = [
  { c: "#10b981", l: "Strong", p: "Close to the speakers: speeches and music come through fully." },
  { c: "#84cc16", l: "Clear", p: "Every word is easy to follow." },
  { c: "#f59e0b", l: "Thin", p: "Guests here strain a little. Worth another speaker or a turn." },
  { c: "#ef4444", l: "Quiet", p: "Guests here will miss parts of the programme." },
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
  <Image src="/planner/planner.webp" alt="Event layout planner showing a stage, LED wall, speakers and lighting in a 3D hall" width={1600} height={1000} priority quality={75} sizes="(min-width: 1200px) 1120px, 100vw" />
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
          <h1 className="v3-h1 v3-rise-h">Event Layout Planner: See Your Setup in 3D</h1>
          <p className="v3-lead v3-rise" style={{ animationDelay: "80ms" }}>
            Our event layout planner lets you place your stage, LED wall, sound and lighting in a 3D room and see how it all fits before you book. It&apos;s free, with no sign-up.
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

      <section className="v3-sheet v3-sheet-black" aria-labelledby="checks-h">
        <div className="v3-wrap pl-split">
          <div data-rv>
            <h2 id="checks-h" className="v3-h2">
              Check Who Can Hear You Before the Day
            </h2>
            <p className="v3-body" style={{ marginTop: 16 }}>
              The back corners and the side tables are where guests usually miss the speeches. As you place speakers, the sound map colours the floor of your room, and the score at the bottom shows how many of your guests hear clearly. Turn a speaker to face the crowd or add a subwoofer, and the numbers update straight away.
            </p>
            <p className="v3-body" style={{ marginTop: 14 }}>
              Rooms come in real sizes, so the planner tells you when something won&apos;t fit. On a computer, you can also walk the room at eye level and see the stage the way your guests will.
            </p>
            <div className="v3-links" style={{ marginTop: 22 }}>
              <ArrowLink href="/services/sound-system-rental/">See our sound system rental</ArrowLink>
            </div>
          </div>
          <ul className="pl-legend" data-rv aria-label="What the sound map colours mean">
            {SOUND.map((s) => (
              <li key={s.l}>
                <span className="pl-swatch" style={{ background: s.c }} aria-hidden="true" />
                <span>
                  <strong>{s.l}</strong> {s.p}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="v3-sheet v3-sheet-charcoal" aria-labelledby="sizes-h">
        <div className="v3-wrap">
          <div className="pl-cards">
            <div className="pl-card" data-rv>
              <h2 id="sizes-h" className="v3-h2 pl-card-h">
                How Big Should Your Stage and LED Wall Be?
              </h2>
              <p className="v3-body" style={{ marginTop: 14 }}>
                It depends on your room, your guest count and what&apos;s on the programme. Whatever size you have in mind, we can build it. Common LED wall sizes include 6 m × 4 m and 8 m × 3 m. Try a size in the planner first, then book a free consultation with our team.
              </p>
              <div className="v3-links" style={{ marginTop: 20 }}>
                <ArrowLink href="/services/led-walls/">LED wall rental</ArrowLink>
                <ArrowLink href="/services/stage-rental/">Stage rental</ArrowLink>
              </div>
            </div>
            <div className="pl-card" data-rv>
              <h2 className="v3-h2 pl-card-h">What the Planner Can&apos;t See</h2>
              <p className="v3-body" style={{ marginTop: 14 }}>
                The planner works with typical room sizes, not your exact venue. Pillars, a low ceiling, loading access and where the power points are all change what&apos;s possible on the day, and none of them show in a 3D model. That&apos;s why we check every plan against your venue before we quote, so add the venue name when you send it.
              </p>
              <p className="v3-body" style={{ marginTop: 14 }}>
                Planning a company dinner? Our <a href="/events/dinner-and-dance-av/" className="pl-inlink">dinner and dance AV page</a> shows the setups we usually bring.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="v3-sheet v3-sheet-black" aria-labelledby="faq-h">
        <div className="v3-wrap">
          <h2 id="faq-h" className="v3-h2" style={{ textAlign: "center", margin: "0 auto" }} data-rv>
            Event Layout Planner Questions
          </h2>
          <div data-rv>
            <Accordion faqs={FAQS} />
          </div>
        </div>
      </section>

      <section id="quote" className="v3-sheet v3-sheet-charcoal v3-sheet-last" aria-labelledby="quote-h">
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