"use client";
// Portfolio (/portfolio) in Design 2: projects by event type, then every photo and the videos.
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { waLink } from "../_v2/data";
import { ArrowLink, Badge, FloatingWa, WaComposer, WaIcon, goTo, useReveal } from "../_v3/parts";
import type { Group } from "./groups";
import "./portfolio.css";

const WA = waLink("Hi PixelPro, I'd like a quote for an event (from your portfolio page).\nDate: \nVenue: \nEvent name & type: \nNumber of guests: \nWhat I need: \nIndoor or outdoor: ");

type Shot = { img: string; alt: string; title: string };

const shots = (count: number, path: (i: number) => string, title: string): Shot[] =>
  Array.from({ length: count }, (_, k) => ({ img: path(k + 1), title, alt: `${title} by PixelPro Studios, photo ${k + 1}` }));

const GALLERY: { id: string; label: string; shots: Shot[] }[] = [
  { id: "events", label: "Events", shots: shots(29, (i) => `/portfolio-photo/Events/pixelpro-studios-event-photography-singapore-${i}.jpg`, "Event photography") },
  { id: "stage", label: "Stages", shots: shots(8, (i) => `/portfolio-av-stage/pixelpro-studios-stage-productions-singapore-${i}.jpg`, "Stage production") },
  { id: "audio", label: "Sound", shots: shots(10, (i) => `/portfolio-av-audio/pixelpro-studios-sound-system-rental-singapore-${i}.jpg`, "Sound system") },
  { id: "graduation", label: "Graduation", shots: shots(6, (i) => `/portfolio-photo/Graduation/pixelpro-studios-graduation-photography-singapore-0${i}.jpg`, "Graduation photography") },
  { id: "studio", label: "Studio", shots: shots(13, (i) => `/portfolio-photo/Studio/pixelpro-studios-studio-photography-singapore-${i}.jpg`, "Studio photography") },
  { id: "food", label: "Food", shots: shots(8, (i) => `/portfolio-photo/Food/pixelpro-studios-food-photography-singapore-${i}.jpg`, "Food photography") },
  { id: "pets", label: "Pets", shots: shots(13, (i) => `/portfolio-photo/Pets/pixelpro-studios-pet-photography-singapore-${i}.jpg`, "Pet photography") },
];

const VIDEOS = [
  { id: "M2EVYaAZnuE", title: "Event video" },
  { id: "ZvpU03aguZY", title: "First birthday video" },
  { id: "7XBPY9j5Xck", title: "School speech day video" },
];

export default function PortfolioV3({ groups }: { groups: Group[] }) {
  useReveal();
  const [tab, setTab] = useState("events");
  const [open, setOpen] = useState<{ list: Shot[]; i: number } | null>(null);
  const box = useRef<HTMLDialogElement>(null);

  // Older links point at #audio, #stage and #photography, which are now tabs in the gallery.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash !== "photography" && !GALLERY.some((g) => g.id === hash)) return;
    const t = setTimeout(() => {
      if (hash !== "photography") setTab(hash);
      goTo("gallery");
    }, 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (open && !box.current?.open) box.current?.showModal();
  }, [open]);

  const show = (list: Shot[], i: number, category: string) => {
    setOpen({ list, i });
    track("portfolio_image_viewed", { title: list[i].title, category });
  };
  const step = (d: number) => setOpen((o) => o && { ...o, i: (o.i + d + o.list.length) % o.list.length });

  const used = new Set(groups.flatMap((g) => g.projects.map((x) => x.img)));
  const shot = open?.list[open.i];

  return (
    <main className="v3 v3-p">
      <FloatingWa wa={WA} endId="quote" />

      <header id="top" className="v3-hero v3-hero-photo">
        <div className="v3-hero-bg">
          <Image src="/portfolio-jobs/portfolio_national-day-crowd-and-skyline.webp" alt="The National Day 2026 crowd at Marina Barrage, with sound and an LED wall by PixelPro" fill priority quality={70} sizes="100vw" className="v3-cover v3-photo" style={{ objectPosition: "50% 45%" }} />
        </div>
        <div className="v3-hero-in">
          <Badge />
          <h1 className="v3-h1 v3-rise-h">Our Event Portfolio</h1>
          <p className="v3-lead v3-rise" style={{ animationDelay: "80ms" }}>
            Events in Singapore that our crew has set up, run, photographed and filmed. Choose your kind of event to see what we supplied.
          </p>
          <div className="v3-btns v3-rise" style={{ animationDelay: "140ms" }}>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="v3-btn v3-btn-wa">
              <WaIcon /> WhatsApp us for a quote
            </a>
            <button type="button" onClick={() => goTo("gallery")} className="v3-btn v3-btn-line">
              See all photos
            </button>
          </div>
        </div>
      </header>

      {groups.map((g, k) => (
        <section key={g.id} id={g.id} className={`v3-sheet ${k % 2 ? "v3-sheet-black" : "v3-sheet-charcoal"}`} aria-labelledby={`${g.id}-h`}>
          <div className="v3-wrap">
            {k === 0 && (
              <nav className="v3-tabs v3-p-jump" aria-label="Kinds of event">
                {groups.map((x) => (
                  <a key={x.id} className="v3-tab" href={`#${x.id}`} onClick={() => track("portfolio_category_changed", { category: x.id })}>
                    {x.title.split(" & ")[0]}
                  </a>
                ))}
              </nav>
            )}
            <h2 id={`${g.id}-h`} className="v3-h2" data-rv>
              {g.title}
            </h2>
            <ul className="v3-p-grid" data-rv>
              {g.projects.map((x, i) => (
                <li key={x.img}>
                  <button type="button" className="v3-p-img" aria-label={`Open photo: ${x.title}`} onClick={() => show(g.projects, i, g.id)}>
                    <Image src={x.img} alt={x.alt} fill sizes="(min-width: 900px) 400px, 84vw" quality={70} className="v3-cover" style={x.pos ? { objectPosition: x.pos } : undefined} />
                  </button>
                  <h3 className="v3-p-h">{x.title}</h3>
                  <p className="v3-body">{x.line}</p>
                  <ul className="v3-card-gear">
                    {x.spec.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <div className="v3-links v3-links-row v3-p-links">
              {g.links.map((l) => (
                <ArrowLink key={l.href} href={l.href}>
                  {l.label}
                </ArrowLink>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section id="gallery" className="v3-sheet v3-sheet-charcoal" aria-labelledby="gallery-h">
        <div className="v3-wrap">
          <h2 id="gallery-h" className="v3-h2" data-rv>
            More photos
          </h2>
          <div className="v3-tabs v3-p-tabs" role="group" aria-label="Photo categories">
            {GALLERY.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={tab === g.id}
                className={`v3-tab ${tab === g.id ? "is-active" : ""}`}
                onClick={() => {
                  setTab(g.id);
                  track("portfolio_category_changed", { category: g.id });
                }}
              >
                {g.label}
              </button>
            ))}
          </div>
          {GALLERY.map((g) => {
            const list = g.shots.filter((x) => !used.has(x.img));
            return (
              <div key={g.id} hidden={tab !== g.id} className="v3-p-shots">
                {list.map((x, i) => (
                  <button key={x.img} type="button" className="v3-p-img" aria-label={`Open photo ${i + 1} of ${list.length}: ${x.title}`} onClick={() => show(list, i, g.id)}>
                    <Image src={x.img} alt={x.alt} fill sizes="(min-width: 900px) 300px, 50vw" quality={70} className="v3-cover" />
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      <section id="videography" className="v3-sheet v3-sheet-black" aria-labelledby="video-h">
        <div className="v3-wrap">
          <h2 id="video-h" className="v3-h2" data-rv>
            Videos
          </h2>
          <div className="v3-p-videos">
            {VIDEOS.map((v) => (
              <iframe key={v.id} src={`https://www.youtube.com/embed/${v.id}`} title={`${v.title} by PixelPro Studios`} loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            ))}
          </div>
          <div className="v3-links v3-links-row v3-p-links">
            <ArrowLink href="/services/videography/">Event videography</ArrowLink>
            <ArrowLink href="/services/photography/">Event photography</ArrowLink>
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
                <ArrowLink href="/services/">See our services</ArrowLink>
              </div>
            </div>
            <div data-rv>
              <WaComposer template={decodeURIComponent(WA.split("?text=")[1] ?? "")} greeting="Hi! Send us these details and we'll send you a quotation." />
            </div>
          </div>
        </div>
      </section>

      <dialog
        ref={box}
        className="v3-p-box"
        aria-label={shot?.title ?? "Photo"}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && box.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {shot && open && (
          <>
            <div className="v3-p-box-img">
              <Image key={shot.img} src={shot.img} alt={shot.alt} fill sizes="94vw" quality={85} />
            </div>
            <div className="v3-p-box-bar">
              <p>
                {shot.title}{" "}
                <span>
                  {open.i + 1} / {open.list.length}
                </span>
              </p>
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)}>
                ←
              </button>
              <button type="button" aria-label="Next photo" onClick={() => step(1)}>
                →
              </button>
              <button type="button" aria-label="Close" onClick={() => box.current?.close()}>
                ✕
              </button>
            </div>
          </>
        )}
      </dialog>
    </main>
  );
}
