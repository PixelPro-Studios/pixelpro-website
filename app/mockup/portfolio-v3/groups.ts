// Portfolio groups by event type. Each project is picked by photo from a live page's content, so the wording stays in one place.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import type { Project } from "../_v2/data";
import { c as av } from "../av-systems-v3/content";
import { c as cny } from "../cny-event-av-v3/content";
import { c as dnd } from "../dinner-and-dance-av-v3/content";
import { c as lastMinute } from "../last-minute-sound-v3/content";
import { c as graduation } from "../led-wall-graduation-v3/content";
import { c as led } from "../led-walls-v3/content";
import { c as booth } from "../photo-booth-rental-v3/content";
import { c as photo } from "../photography-v3/content";
import { c as roadshow } from "../roadshow-led-screen-v3/content";
import { c as townHall } from "../town-hall-sound-v3/content";
import { c as video } from "../videography-v3/content";

export type Group = { id: string; title: string; links: { label: string; href: string }[]; projects: Project[] };

function pick(from: ServiceV2Content, file: string): Project {
  const found = from.work.projects.find((x) => x.img.includes(file));
  if (!found) throw new Error(`Portfolio: no project with photo "${file}"`); // stops the build if a photo is renamed
  return found;
}

export const GROUPS: Group[] = [
  {
    id: "dinners",
    title: "Dinners & Celebrations",
    links: [
      { label: "Dinner and dance AV", href: "/events/dinner-and-dance-av/" },
      { label: "CNY event AV", href: "/events/cny-event-av/" },
    ],
    projects: [pick(dnd, "stage-productions-singapore-1.jpg"), pick(photo, "event-photography-singapore-6.jpg"), pick(cny, "talent-and-entertainment-singapore.jpg")],
  },
  {
    id: "corporate",
    title: "Conferences & Town Halls",
    links: [
      { label: "Town hall sound system", href: "/events/town-hall-sound-system/" },
      { label: "AV rental", href: "/services/av-systems/" },
    ],
    projects: [pick(led, "6x2-5m-led-wall-pitch-day"), pick(townHall, "events_town-hall-sound-system"), pick(townHall, "stage-productions-singapore-2.jpg")],
  },
  {
    id: "schools",
    title: "Schools & Graduations",
    links: [
      { label: "Speech day sound system", href: "/events/speech-day-sound-system/" },
      { label: "School hall sound system", href: "/events/school-hall-sound-system/" },
      { label: "LED wall for graduation", href: "/events/led-wall-rental-for-graduation/" },
    ],
    projects: [pick(led, "prize-day-stage-led-and-lighting"), pick(booth, "graduation-group-at-the-gold-backdrop"), pick(graduation, "students-on-stage-in-front-of-the-led-wall")],
  },
  {
    id: "roadshows",
    title: "Roadshows & Mall Events",
    links: [
      { label: "Roadshow LED screen rental", href: "/events/roadshow-led-screen-rental/" },
      { label: "Photo booth rental", href: "/services/photo-booth-rental/" },
    ],
    projects: [pick(led, "5-5x3m-led-wall-mall-atrium"), pick(roadshow, "cny-photo-booth-in-a-mall"), pick(roadshow, "weekend-market-in-a-mall-atrium")],
  },
  {
    id: "outdoor",
    title: "Outdoor & Community Events",
    links: [
      { label: "LED wall rental", href: "/services/led-walls/" },
      { label: "Event production", href: "/services/event-production/" },
    ],
    projects: [pick(led, "ndp-marina-barrage-flag-led-wall"), pick(video, "filming-dragon-boats-from-the-water"), pick(lastMinute, "mixing-a-live-band-outdoors")],
  },
  {
    id: "performances",
    title: "Concerts & Performances",
    links: [
      { label: "Sound system rental", href: "/services/sound-system-rental/" },
      { label: "Emcees, DJs and live bands", href: "/services/talent/" },
    ],
    projects: [pick(av, "stage-speakers-and-mixer"), pick(cny, "stage-productions-singapore-6.jpg"), pick(lastMinute, "ukulele-night-community-club-hall")],
  },
];
