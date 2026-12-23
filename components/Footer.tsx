"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const AnimatedPixelBackground = ({ isVisible }: { isVisible: boolean }) => {
  const [pixels, setPixels] = useState<{ id: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    if (isVisible) {
      // Generate random pixels when footer becomes visible
      const pixelCount = 80;
      const generatedPixels = Array.from({ length: pixelCount }, (_, i) => ({
        id: i,
        delay: Math.random() * 5, // Random delay
        duration: 3 + Math.random() * 4, // Random duration (3-7 seconds)
      }));
      setPixels(generatedPixels);
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none">
      <div className="relative w-full h-full grid grid-cols-20 gap-4 p-4">
        {pixels.map((pixel) => (
          <div
            key={pixel.id}
            className="w-full aspect-square rounded-sm bg-brand-silver/20"
            style={{
              animation: `pixelPulse ${pixel.duration}s ease-in-out ${pixel.delay}s infinite`,
            }}
          />
        ))}
      </div>
      <style jsx>{`
        @keyframes pixelPulse {
          0%, 100% {
            opacity: 0.05;
            transform: scale(0.8);
          }
          50% {
            opacity: 0.3;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  );
};

// Every live page, grouped. Add new service/event pages here so they get a link from every page.
const footerColumns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Equipment rental",
    links: [
      { label: "AV Rental", href: "/services/av-systems/" },
      { label: "LED Wall Rental", href: "/services/led-walls/" },
      { label: "Sound System Rental", href: "/services/sound-system-rental/" },
      { label: "Stage Lighting Rental", href: "/services/stage-lighting-rental/" },
      { label: "Stage Rental", href: "/services/stage-rental/" },
      { label: "Projector Rental", href: "/services/projector-rental/" },
      { label: "Rostrum Rental", href: "/services/rostrum-rental/" },
      { label: "Confidence Monitor Rental", href: "/services/confidence-monitor-rental/" },
      { label: "Photo Booth Rental", href: "/services/photo-booth-rental/" },
    ],
  },
  {
    title: "Event services",
    links: [
      { label: "Event Production", href: "/services/event-production/" },
      { label: "Event Photography", href: "/services/photography/" },
      { label: "Event Videography", href: "/services/videography/" },
      { label: "Emcees, DJs & Bands", href: "/services/talent/" },
      { label: "Event Layout Planner", href: "/tools/event-layout-planner/" },
      { label: "All Services", href: "/services/" },
    ],
  },
  {
    title: "By event",
    links: [
      { label: "Chinese New Year Event AV", href: "/events/cny-event-av/" },
      { label: "Dinner and Dance AV", href: "/events/dinner-and-dance-av/" },
      { label: "Town Hall Sound System", href: "/events/town-hall-sound-system/" },
      { label: "Speech Day Sound System", href: "/events/speech-day-sound-system/" },
      { label: "School Hall Sound System", href: "/events/school-hall-sound-system/" },
      { label: "LED Wall for Graduation", href: "/events/led-wall-rental-for-graduation/" },
      { label: "Roadshow LED Screen", href: "/events/roadshow-led-screen-rental/" },
      { label: "Corporate Event Photo Booth", href: "/events/photo-booth-for-corporate-events/" },
      { label: "Last-Minute Sound System", href: "/events/last-minute-sound-system-rental/" },
    ],
  },
  {
    title: "PixelPro",
    links: [
      { label: "About", href: "/about/" },
      { label: "Portfolio", href: "/portfolio/" },
      { label: "Blog", href: "/blog/" },
      { label: "Promotions", href: "/promotions/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
];

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/pixelprostudiossg" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/pixelprostudios.sg" },
    { name: "TikTok", icon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
      </svg>
    ), href: "https://tiktok.com/@pixelprostudios.sg" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/pixelprostudios" },
  ];

  return (
    <footer ref={footerRef} className="relative bg-gradient-to-b from-brand-silver/10 to-brand-silver/50">
      <AnimatedPixelBackground isVisible={isVisible} />
      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-8 z-10">
        <div className="bg-brand-black/90 rounded-3xl p-8 md:p-10 border border-white/5 backdrop-blur-sm">
          {/* Site links: every service, event and company page, grouped */}
          <nav aria-label="Footer" className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 pb-8 mb-8 border-b border-white/10">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <p className="text-brand-off-white text-xs font-semibold uppercase tracking-[0.14em] mb-3">
                  {col.title}
                </p>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-brand-off-white/70 hover:text-brand-off-white text-sm transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
            {/* Left Side - Copyright and Legal */}
            <div className="text-center md:text-left flex-1">
              <p className="text-brand-off-white/90 text-sm mb-1">
                Copyright © {new Date().getFullYear()} PixelPro Studios Pte. Ltd. All Rights Reserved.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-1 text-brand-off-white/90 text-sm">
                <Link href="/terms/" className="hover:text-brand-off-white transition-colors">Terms</Link>
                <span>|</span>
                <Link href="/privacy/" className="hover:text-brand-off-white transition-colors">Privacy</Link>
              </div>
              <p className="text-brand-off-white/90 text-sm mt-2">
                <a href="tel:+6588605489" className="hover:text-brand-off-white transition-colors">
                  +65 8860 5489
                </a>
                {" · "}
                <a href="mailto:hello@pixelprostudios.sg" className="hover:text-brand-off-white transition-colors">
                  hello@pixelprostudios.sg
                </a>
              </p>
              <p className="text-brand-off-white/90 text-sm mt-1">
                UEN: 202340399H
              </p>
            </div>

            {/* Center - Brand Name (Desktop Only) */}
            <div className="hidden md:block">
              <motion.div whileTap={{ y: 2, scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                <Link href="/" className="font-montserrat font-bold text-2xl tracking-wide text-brand-off-white hover:text-brand-silver transition-colors cursor-pointer">
                  pixelpro
                </Link>
              </motion.div>
            </div>

            {/* Right Side - Government Badge and Social Media Icons */}
            <div className="flex flex-col items-center gap-4 flex-1 justify-center md:justify-end">
              {/* Certification Badges */}
              <div className="flex items-center justify-center md:justify-end gap-4">
                <Image
                  src="/client_logos/pixelpro-studios-government-supplier-gebiz-registered.png"
                  alt="Singapore Government Registered Supplier - GeBIZ"
                  width={200}
                  height={60}
                  className="h-12 w-auto invert opacity-80 hover:opacity-100 transition-opacity"
                  style={{ filter: 'brightness(0) saturate(100%) invert(1)' }}
                />
                <Image
                  src="/client_logos/pixelpro-studios-bizsafe-level-3.png"
                  alt="bizSAFE Level 3"
                  width={180}
                  height={90}
                  className="h-16 w-auto opacity-80 hover:opacity-100 transition-opacity"
                  style={{ filter: 'brightness(0) saturate(100%) invert(1)' }}
                />
              </div>
              {/* Social Media Icons */}
              <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.div
                  key={social.name}
                  whileTap={{ y: 2, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Link
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center hover:bg-brand-off-white hover:text-brand-black text-brand-off-white/80 rounded-full transition-all duration-300 cursor-pointer"
                    aria-label={social.name}
                  >
                    <social.icon className="w-6 h-6" />
                  </Link>
                </motion.div>
              ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

