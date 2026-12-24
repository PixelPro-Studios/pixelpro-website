"use client";

import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTASection";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { aboutFaqs } from "./about-content";
import { testimonials } from "@/components/TestimonialSection";
import { ArrowLink, PeekCarousel, type PeekItem } from "@/app/mockup/_v3/parts";

const J = "/portfolio-jobs/";
const photos: PeekItem[] = [
  { title: "LED wall in a mall atrium", meta: "Community roadshow", gear: ["LED wall", "Stage", "Sound and wireless mics"], img: J + "led-wall-rental_5-5x3m-led-wall-mall-atrium.webp", alt: "A PixelPro LED wall on a stage in a mall atrium" },
  { title: "School speech and prize day", meta: "School hall", gear: ["LED panels", "Stage lighting", "Sound"], img: J + "school-sound-system-rental_prize-day-stage-led-and-lighting.webp", alt: "School prize day stage with LED panels and coloured stage lighting" },
  { title: "Our crew building the LED wall", meta: "Behind the scenes", gear: ["Own equipment", "Own crew"], img: J + "event-production_building-the-led-wall.webp", alt: "PixelPro crew building an LED wall panel by panel" },
  { title: "Moving heads and haze", meta: "Wedding show", gear: ["Moving heads", "Haze", "Uplights"], img: J + "stage-lighting-rental_moving-head-beam-through-haze.webp", alt: "A moving head light beam cutting through haze" },
  { title: "Moving in the day before", meta: "School hall", gear: ["Sound system", "Set up a day early"], img: J + "school-hall-sound-system_moving-in-the-day-before.webp", alt: "PixelPro crew moving sound equipment into a school hall the day before" },
  { title: "Mall roadshow", meta: "Community festival", gear: ["LED screen", "Stage", "Sound"], img: J + "roadshow-led-screen-rental_mall-atrium-festival-from-above.webp", alt: "A festival in a mall atrium seen from above, with a PixelPro stage and LED screen" },
  { title: "Running the show from the control desk", meta: "Live event", gear: ["Sound engineer", "Screen operator"], img: J + "event-production_crew-at-the-control-desk-in-a-mall.webp", alt: "PixelPro crew running sound and screens from the control desk at a mall event" },
  { title: "Photo booth at a graduation", meta: "School", gear: ["Instant prints", "Custom backdrop"], img: J + "photo-booth-rental_instant-print-booth-at-a-graduation.webp", alt: "An instant-print photo booth at a school graduation" },
];

function ReviewMarquee() {
  const items = testimonials.filter((t) => t.role);
  return (
    <div className="about-marquee relative overflow-hidden" aria-label="Client reviews">
      <div className="about-marquee-track flex w-max gap-4">
        {[...items, ...items].map((t, i) => (
          <figure
            key={`${t.id}-${i}`}
            aria-hidden={i >= items.length}
            className="w-[300px] md:w-[360px] shrink-0 bg-brand-charcoal/30 border border-white/10 rounded-2xl p-6 flex flex-col"
          >
            <p className="text-brand-silver text-sm mb-3" aria-label="5 stars">★★★★★</p>
            <blockquote className="text-sm text-brand-off-white/85 leading-relaxed line-clamp-6 flex-1">
              &ldquo;{t.text}&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm">
              <span className="text-brand-off-white font-medium">{t.author}</span>
              <span className="block text-brand-off-white/60">{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <style jsx>{`
        .about-marquee-track { animation: about-scroll 90s linear infinite; }
        .about-marquee:hover .about-marquee-track { animation-play-state: paused; }
        @keyframes about-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) {
          .about-marquee { overflow-x: auto; }
          .about-marquee-track { animation: none; }
        }
      `}</style>
    </div>
  );
}

const WHATSAPP =
  "https://wa.me/6588605489?text=" +
  encodeURIComponent("Hi PixelPro, I'd like a quote for an event (from your About page).");

const stats = [
  { value: "500+", label: "Events since 2019" },
  { value: "100+", label: "Schools and government agencies served" },
  { value: "40+", label: "People in our team, full-time and freelance" },
  { value: "In-house", label: "All equipment owned and maintained by us" },
];

const ways = [
  {
    title: "Rent the equipment",
    copy: "LED walls, sound systems, stage lighting, stages and projectors, delivered, set up and tested before your event.",
    links: [
      { label: "LED wall rental", href: "/services/led-walls/" },
      { label: "Sound system rental", href: "/services/sound-system-rental/" },
      { label: "Stage lighting rental", href: "/services/stage-lighting-rental/" },
    ],
  },
  {
    title: "We run it for you",
    copy: "For conferences and school events, our crew plans the setup and runs the show, where on-site technical support is included.",
    links: [
      { label: "Event production", href: "/services/event-production/" },
      { label: "AV rental", href: "/services/av-systems/" },
    ],
  },
  {
    title: "For event agencies",
    copy: "Event agencies and organisers bring us in as their AV team. We work to your plan and your client's brand.",
    links: [{ label: "All services", href: "/services/" }],
  },
];

const clients = [
  "Ministry of Education Singapore",
  "PUB",
  "Land Transport Authority",
  "People's Association",
  "Singapore Airlines",
  "Mediacorp",
  "Universal Studios Singapore",
  "Nanyang Technological University",
  "Singapore Management University",
  "Singapore University of Technology and Design",
  "Victoria Junior College",
  "Nanyang Junior College",
  "Singapore Schools Sports Council",
  "Hard Rock Cafe Singapore",
  "Gushcloud",
];

const howWeWork = [
  {
    title: "Setup agreed before the day",
    copy: "We agree the layout, timings and venue access with you first, so nothing is guessed on the day.",
  },
  {
    title: "Our own equipment, our own maintenance",
    copy: "Every LED wall, speaker and light is ours and is checked in our warehouse before it leaves.",
  },
  {
    title: "Tested before guests arrive",
    copy: "We set up early and test every screen, microphone and light before the doors open.",
  },
  {
    title: "Safety signed off",
    copy: "bizSAFE Level 3. When an event needs it, a Professional Engineer (PE) endorses structures and a Licensed Electrical Worker (LEW) endorses the electrical work.",
  },
];

const details: { label: string; value: React.ReactNode }[] = [
  { label: "Company", value: "PixelPro Studios Pte. Ltd." },
  { label: "UEN", value: "202340399H" },
  { label: "Started", value: "2019" },
  { label: "Address", value: "9002 Tampines Street 93, #02-50, Singapore 528836 (Tampines Industrial Park A)" },
  { label: "Government buyers", value: "GeBIZ registered supplier" },
  { label: "Safety", value: "bizSAFE Level 3. PE and LEW endorsement when the event needs it" },
  { label: "Insurance", value: "Event-specific public liability insurance when the event needs it" },
  {
    label: "Contact",
    value: (
      <>
        <a href="tel:+6588605489" className="underline underline-offset-4">+65 8860 5489</a> (call or WhatsApp) ·{" "}
        <a href="mailto:hello@pixelprostudios.sg" className="underline underline-offset-4">hello@pixelprostudios.sg</a>
      </>
    ),
  },
  { label: "Replies", value: "WhatsApp usually within an hour, 9am to 10pm daily" },
];

const fade = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 } };

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs uppercase tracking-[0.18em] text-brand-silver mb-3">{children}</p>;
}

export default function AboutPage() {
  return (
    <main className="min-h-screen pb-32 px-4 md:px-8 bg-gradient-to-b from-brand-black from-70% to-brand-silver/10">
      {/* Hero: crew photo full-bleed behind the text */}
      <section className="relative -mx-4 md:-mx-8 mb-16 min-h-[640px] md:min-h-[88vh] flex items-end overflow-hidden text-brand-off-white">
        <Image
          src="/portfolio-jobs/event-production_crew-and-led-wall-at-marina-barrage.webp"
          alt="The PixelPro crew in front of their LED wall at the National Day 2026 celebrations at Marina Barrage"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[60%_45%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(to right, rgba(10,10,10,0.94) 0%, rgba(10,10,10,0.86) 40%, rgba(10,10,10,0.45) 62%, rgba(10,10,10,0.15) 100%), linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0) 35%)" }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[rgba(10,10,10,0.6)] md:hidden" />
        <motion.div {...fade} className="relative w-full max-w-6xl mx-auto px-4 md:px-8 pt-40 pb-14 md:pb-20">
          <div className="max-w-2xl">
            <Eyebrow>About PixelPro Studios · Singapore</Eyebrow>
            <h1 className="text-[34px] md:text-6xl font-display leading-tight mb-4 md:mb-6">
              Event AV company in Singapore, since 2019
            </h1>
            <p className="text-[15px] leading-relaxed md:text-xl md:leading-relaxed font-light text-brand-off-white/90 mb-5 md:mb-6">
              PixelPro Studios is a Singapore event AV company that has run 500+ events since 2019 and
              served 100+ schools and government agencies. We provide LED walls, sound systems, stage
              lighting, stages, photography, videography and entertainment, with our own equipment and a
              team of 40+ people.
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs md:text-sm text-brand-off-white/90 mb-6 md:mb-8">
              {["Rated 5.0 on Google", "GeBIZ registered", "bizSAFE Level 3"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-brand-silver" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact/" className="px-6 py-3 rounded-full bg-brand-off-white text-brand-black font-medium hover:bg-white transition-colors">
                Get a quote
              </Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full border border-brand-off-white/40 hover:border-brand-off-white transition-colors">
                WhatsApp us
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <div className="max-w-6xl mx-auto text-brand-off-white">
        {/* Stats */}
        <section aria-label="PixelPro in numbers" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {stats.map((s) => (
            <div key={s.label} className="bg-brand-charcoal/30 border border-white/5 rounded-2xl p-6">
              <p className="text-3xl md:text-4xl font-display mb-2">{s.value}</p>
              <p className="text-sm text-brand-off-white/75 leading-snug">{s.label}</p>
            </div>
          ))}
        </section>

        {/* Who we are */}
        <section className="grid lg:grid-cols-[1fr_1.4fr] gap-8 border-t border-brand-silver/20 pt-12 mb-20">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="text-[26px] leading-tight md:text-5xl font-display">A Singapore crew that owns its gear</h2>
          </div>
          <div className="space-y-4 md:space-y-5 text-[15px] md:text-lg font-light text-brand-off-white/90 leading-relaxed">
            <p>
              PixelPro Studios started in 2019 and has since run more than 500 events. Today we are a team
              of 40+ people, full-time and freelance, based in Tampines.
            </p>
            <p>
              We own every LED wall, speaker and light we bring, and we maintain it ourselves. The people
              who test the equipment in our warehouse are the people who set it up at your venue.
            </p>
            <p>
              We work directly with companies, more than 100 schools and government agencies, and event
              agencies that need an AV team.
            </p>
          </div>
        </section>

        {/* Photos */}
        <section className="mb-20">
          <Eyebrow>Inside our events</Eyebrow>
          <h2 className="text-[26px] leading-tight md:text-5xl font-display">Events we&apos;ve supported</h2>
          <div className="v3" style={{ background: "transparent" }}>
            <PeekCarousel items={photos} label="Photos from events PixelPro has supported" noun="photo" />
            <div className="v3-links-row flex flex-wrap gap-x-8 justify-center mt-6">
              <ArrowLink href="/portfolio/">See all projects</ArrowLink>
              <ArrowLink href="/services/">All services</ArrowLink>
            </div>
          </div>
        </section>

        {/* Ways to work with us */}
        <section className="border-t border-brand-silver/20 pt-12 mb-20">
          <Eyebrow>How we can help</Eyebrow>
          <h2 className="text-[26px] leading-tight md:text-5xl font-display mb-8">Three ways to work with us</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {ways.map((w) => (
              <div key={w.title} className="bg-brand-charcoal/30 border border-white/5 rounded-2xl p-6 flex flex-col">
                <h3 className="text-xl font-display mb-3">{w.title}</h3>
                <p className="text-brand-off-white/80 text-sm leading-relaxed mb-5 flex-1">{w.copy}</p>
                <div className="v3" style={{ background: "transparent" }}>
                  {w.links.map((l) => (
                    <ArrowLink key={l.href} href={l.href}>{l.label}</ArrowLink>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Case story */}
        <section className="grid lg:grid-cols-2 gap-8 items-center border-t border-brand-silver/20 pt-12 mb-20">
          <Image
            src="/portfolio-jobs/event-production_national-day-crowd-at-marina-barrage.webp"
            alt="Crowd at the National Day 2026 celebration at Marina Barrage with PixelPro's outdoor LED wall"
            width={1600}
            height={981}
            sizes="(min-width: 1024px) 560px, 92vw"
            className="w-full h-auto rounded-2xl"
          />
          <div>
            <Eyebrow>Recent work</Eyebrow>
            <h2 className="text-[26px] leading-tight md:text-4xl font-display mb-5">National Day 2026 at Marina Barrage</h2>
            <p className="text-[15px] md:text-lg font-light text-brand-off-white/90 leading-relaxed mb-4">
              For PUB&apos;s National Day celebration on 9 August 2026, we ran the outdoor LED wall, sound
              that carried more than 100 metres across the waterfront, and the stage lighting. We visited
              the site before the day to plan the setup, and ran a free photo booth for the public.
            </p>
            <div className="v3 max-w-sm" style={{ background: "transparent" }}>
              <ArrowLink href="/portfolio/">See more events we&apos;ve worked on</ArrowLink>
              <ArrowLink href="/services/event-production/">Event production</ArrowLink>
            </div>
          </div>
        </section>

        {/* Clients */}
        <section className="border-t border-brand-silver/20 pt-12 mb-20">
          <Eyebrow>Our clients</Eyebrow>
          <h2 className="text-[26px] leading-tight md:text-5xl font-display mb-8">Some of the organisations we have worked with</h2>
          <ul className="flex flex-wrap gap-2">
            {clients.map((c) => (
              <li key={c} className="px-4 py-2 rounded-full border border-white/10 text-sm text-brand-off-white/85">
                {c}
              </li>
            ))}
          </ul>
        </section>

        {/* Reviews */}
        <section className="border-t border-brand-silver/20 pt-12 mb-20">
          <Eyebrow>Reviews · Rated 5.0 on Google</Eyebrow>
          <h2 className="text-[26px] leading-tight md:text-5xl font-display mb-8">What schools, agencies and companies say</h2>
          <ReviewMarquee />
        </section>

        {/* How we work */}
        <section className="border-t border-brand-silver/20 pt-12 mb-20">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="text-[26px] leading-tight md:text-5xl font-display mb-8">How we run every event, from planning to tear-down</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {howWeWork.map((h) => (
              <div key={h.title} className="bg-brand-charcoal/30 border border-white/5 rounded-2xl p-6">
                <h3 className="text-lg font-display mb-2">{h.title}</h3>
                <p className="text-brand-off-white/80 text-sm leading-relaxed">{h.copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Company details */}
        <section className="border-t border-brand-silver/20 pt-12 mb-20">
          <Eyebrow>Company details</Eyebrow>
          <h2 className="text-[26px] leading-tight md:text-5xl font-display mb-8">For procurement and finance teams</h2>
          <dl className="divide-y divide-white/10 border border-white/10 rounded-2xl overflow-hidden">
            {details.map((d) => (
              <div key={d.label} className="grid sm:grid-cols-[220px_1fr] gap-1 sm:gap-6 px-6 py-4">
                <dt className="text-sm text-brand-silver">{d.label}</dt>
                <dd className="text-brand-off-white/90">{d.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* FAQ */}
        <section className="border-t border-brand-silver/20 pt-12">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="text-[26px] leading-tight md:text-5xl font-display mb-8">About PixelPro: FAQ</h2>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {aboutFaqs.map((f) => (
              <details key={f.question} className="group py-5">
                <summary className="cursor-pointer list-none flex justify-between gap-4 text-base md:text-lg">
                  {f.question}
                  <span className="text-brand-silver group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-brand-off-white/80 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
      <CTA />
    </main>
  );
}
