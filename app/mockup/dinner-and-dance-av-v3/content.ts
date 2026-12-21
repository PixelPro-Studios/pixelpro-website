// Live since 3 Dec 2026 (Jovin approved both pages to go live).
// MOCKUP by Rankr (1 Dec 2026). Dinner and dance AV in Design 2, laid out like the pages Jovin approved (LED, AV, stage, sound,
// projector, CNY), so his feedback applies up front: subhead + two intro lines, Why choose, a write-up per project, Complete ...
// & Technical Support, support block, Our Process without the 50% booking, pricing write-up, rental days in the quote message,
// "dismantling". Plan row (Free-otion): /events/dinner-and-dance-av/, year-round; the CNY page covers the season.
// Jovin's own words: support block is his LED contingency copy; the festive tab and FAQ use his Christmas and CNY promotion copy.
// Photos: PixelPro's own stage-production shots (the ballroom anniversary dinner, a live band, the lighting desk). No client names.
// Left out from Abel's 9 Nov draft (voice guide): "partners", "pack-down", spare LED panels, "no minimum booking" (unconfirmed).
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const DND_PROJECTS: Project[] = [
  {
    img: "/portfolio-av-stage/pixelpro-studios-stage-productions-singapore-1.jpg",
    alt: "An anniversary dinner in a packed ballroom with an LED wall and stage set up by PixelPro Studios",
    tag: "Annual dinner · Ballroom",
    title: "An anniversary dinner in a ballroom",
    spec: ["LED wall", "Stage", "Sound"],
    line: "An anniversary celebration dinner in a packed ballroom, with an LED wall behind the stage, sound for the speeches and an on-stage panel, and a stage for the guests of honour, run by our team through the night.",
  },
  {
    img: "/portfolio-live-music/sound-system-rental_live-band-stage-monitors.webp",
    alt: "A live band on stage with PixelPro stage monitors and microphones",
    title: "A live band set",
    spec: ["Stage monitors", "Instrument mics"],
    line: "Stage monitors, microphones and DI boxes for a live band set. Send us the band's tech rider and we'll plan the inputs and the stage around it.",
  },
  {
    img: "/portfolio-av-stage/pixelpro-studios-stage-productions-singapore-8.jpg",
    alt: "PixelPro lighting and sound desk running a live performance under moving-head lights",
    title: "Lighting and sound run from the desk",
    spec: ["Stage lighting", "Sound"],
    line: "Our technicians run the lighting and sound from the desk through every performance, so each act starts on cue and the dance floor keeps going.",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for our dinner and dance (from your dinner and dance AV page).\nDate: \nVenue: \nEvent name & type: \nNumber of rental days: \nNumber of guests: \nPerformances or a live band: \nLED wall, stage or lighting needed: "),
  eyebrow: "Dinner and dance AV · Singapore",
  h1: "Dinner and Dance AV in Singapore",
  subhead: "Professional Sound, LED Walls, Staging & Lighting for Your D&D",
  intro: "Dinner and dance AV for your company D&D or annual dinner: sound for the emcee and speeches, an LED wall for videos and the lucky draw, a stage for performances and lighting for the dance floor, set up and run by our team.",
  intro2: "From run sheet planning and installation to live operation and post-event dismantling, PixelPro Studios delivers complete event AV solutions tailored to your venue and programme.",
  hero: { img: "/portfolio-av-stage/pixelpro-studios-stage-productions-singapore-3.jpg", alt: "Dinner and dance AV in Singapore: a live band on a PixelPro stage with an LED wall and stage lighting", pos: "50% 50%" },
  seeWorkLabel: "See our event work",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Planned Around Your Run Sheet", copy: "The welcome, the guest of honour's speech, dinner, performances, games, the lucky draw and the dance floor each need something different. We plan the sound, LED wall, stage and lighting around every part of your night." },
      { title: "Complete Event AV Solutions", copy: "Sound systems, LED walls, staging, lighting, photography, videography, emcees and live bands from one experienced AV partner, for better coordination and one quotation for the whole night." },
      { title: "Experienced Technical Crew", copy: "Our crew manages delivery, installation, sound checks and live operation. Every slide, video and microphone is tested before your guests arrive, with technicians on standby throughout the night." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Dinners and stages we've supported", showLines: true, projects: DND_PROJECTS },
  story: {
    title: "One team for the whole night.",
    paragraphs: [
      "A dinner and dance runs for hours: the welcome, the guest of honour's speech, dinner, performances, games, the lucky draw and the dance floor. The sound, screen, stage and lighting all have to work together for each part.",
      "Send us your run sheet, venue and guest count, and we'll plan the setup around it, then set up and test everything before your guests arrive.",
      "Our technicians stay on standby until the last song, so you can host the night instead of chasing vendors.",
    ],
  },
  included: {
    title: "Complete D&D Event AV & Technical Support",
    subtitle: "From Planning to Post-Event Dismantling",
    intro: "Every dinner and dance is supported by our experienced crew to ensure professional installation, reliable operation and a smooth night for your guests.",
    items: [
      "A setup planned around your run sheet and venue",
      "Delivery, setup and testing before guests arrive",
      "Your videos, slides and lucky-draw graphics run on cue",
      "Wireless mics for the emcee, speakers and winners",
      "Stage lighting for performances and the dance floor, where required",
      "Technicians on standby throughout the night",
      "Post-event dismantling and equipment removal",
    ],
    more: { title: "More Than Just AV", body: "Complete your night with our additional services, including emcees, DJs and live bands, photography, videography and live video production." },
  },
  supportBlock: {
    title: "Dedicated Support Throughout Your Event",
    body: "Our technical crew remains on-site to manage sound, playback and lighting through every part of your programme, and to respond promptly to any technical issues. We conduct comprehensive pre-event testing and maintain contingency procedures to minimise disruptions and ensure a smooth night.",
  },
  buyers: {
    title: "Planned around your night",
    items: [
      { tab: "Company D&D", who: "Company Dinner and Dances", events: "Year-end D&Ds, staff appreciation nights", copy: "A long programme in one room: the welcome, speeches, dinner, performances, games and the lucky draw, then the dance floor. We plan the sound, LED wall, stage and lighting around your run sheet and stay until the last song.", links: [{ label: "LED wall rental", href: "/services/led-walls/" }, { label: "Stage rental", href: "/services/stage-rental/" }, { label: "Photo booth for corporate events", href: "/events/photo-booth-for-corporate-events/" }] },
      { tab: "Annual dinner", who: "Annual Dinners & Anniversaries", events: "Annual dinners, anniversary celebrations", copy: "Speeches from the chairman and the guest of honour, a corporate video on the LED wall, and a stage for the toast and the awards, all set up and tested before your guests arrive.", links: [{ label: "Sound system rental", href: "/services/sound-system-rental/" }] },
      { tab: "Award night", who: "Award Ceremonies", events: "Staff awards, long-service awards", copy: "Walk-up music and each winner's name on the LED wall, a mic at the rostrum, and stage lighting so the winners stand out on stage and in the photos.", links: [{ label: "Event photography", href: "/services/photography/" }, { label: "Rostrum rental", href: "/services/rostrum-rental/" }] },
      { tab: "Festive", who: "Christmas & CNY Dinners", events: "Christmas parties, Chinese New Year dinners", copy: "Planning a Christmas party or a Chinese New Year dinner? Our festive sound and lighting packages start from S$888, with setup, dismantling and technical support included.", links: [{ label: "Our Christmas packages", href: "/promotions/christmas-av-packages-singapore/" }, { label: "CNY event AV", href: "/events/cny-event-av/" }] },
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to Event Execution",
    items: [
      ["Enquiry & Requirements", "Share your event date, venue, guest count and run sheet."],
      ["Consultation & Planning", "We recommend a setup for each part of your night: sound, screen, stage and lighting."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the equipment and services. Confirm your booking in accordance with the agreed payment terms."],
      ["Installation & Testing", "Our crew delivers, sets up and tests every slide, video and mic before your guests arrive."],
      ["Live Operation & Dismantling", "Our technicians run the night and manage the post-event dismantling."],
    ],
  },
  reviews: ["f eli", "Gwendolyn Anne David", "Candy Mak"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rental Rates, Tailored to Your Event. At PixelPro Studios, we believe a professional dinner and dance setup should be accessible without compromising on quality or service reliability.",
    more: [
      "Our rental packages are customised according to your guest count and venue, the screen, stage and lighting you need, your entertainment and your technical support needs.",
      "Whether you're planning a small company dinner or a ballroom D&D, we work with you to recommend a practical and cost-effective solution.",
    ],
    rows: [
      ["Guests and room size", "A function room or restaurant for a small team", "A ballroom for several hundred guests: more speakers and a bigger screen"],
      ["Screen", "A projector and screen", "An LED wall sized for the back tables"],
      ["Entertainment", "Speeches and recorded music", "A live band, several acts or a DJ"],
      ["Stage and lighting", "No stage, or a small platform", "A larger stage with steps, skirting and stage lighting"],
      ["Programme length and timing", "A short programme", "A long night, or a tight setup slot at the venue"],
      ["Add-ons", "Sound only", "Adding photography, videography, an emcee or a photo booth (one quotation for all of it)"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the equipment, installation and technical services required.",
  },
  quote: {
    title: "Request a Dinner and Dance AV Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Event date and timing", "Venue", "Number of rental days", "Number of guests", "Run sheet", "Performances or a live band?", "LED wall, stage or lighting", "Need an emcee, DJ, photographer or photo booth?"],
  },
  faqTitle: "Dinner and dance AV questions",
  faqs: [
    { q: "What do you set up for each part of the night?", a: "Send us your run sheet and we'll match the sound, screen, stage and lighting to every part of it:", list: ["Guests arrive: background music and your welcome slide or theme video on the LED wall", "Emcee and guest of honour's speech: wireless or rostrum mics, sound-checked on setup day", "Performances: mics for singers and musicians, stage lighting, and a stage every table can see", "Games and lucky draw: your graphics and videos on the LED wall on cue, plus a walk-up mic for the winners", "Dance floor: music through the full sound system and stage lighting; a DJ can be arranged", "After the event: we manage the dismantling once the last guest leaves"] },
    { q: "How is this different from the hotel's in-house AV?", a: "For a short speech in a small room, the venue's own setup may be enough. For a full D&D with performances, videos and a lucky draw, we bring the sound, LED wall, stage and lighting together and run them with our team. We can also work alongside the venue's AV team on the day.", link: { label: "Hotel AV or an outside AV vendor?", href: "/blog/hotel-av-vs-external-av-vendor/" } },
    { q: "How much does AV for a dinner and dance cost?", a: "We quote per event, because the price depends on your guest count and room, the screen, the entertainment, the stage and lighting, and how long the night runs. Send us your details and we'll reply with a setup and a quotation." },
    { q: "It's my first time organising a D&D. What do I need to do?", a: "Send us your date, venue, guest count and a rough run sheet. We'll recommend a setup, then build, test and run it on the day. You don't need to know anything technical.", link: { label: "How to plan a dinner and dance", href: "/blog/how-to-plan-cny-dinner-and-dance/" } },
    { q: "Can you show our lucky draw on the screen?", a: "Yes. Send us your lucky-draw graphics and videos and we run them on the LED wall on cue, with a walk-up mic for the winners." },
    { q: "Can you arrange a dinner and dance emcee, DJ or band?", a: "Yes. Tell us your programme and we'll suggest emcees, DJs and live bands to suit it, coordinated with the sound and screen.", link: { label: "Emcees, DJs and live bands", href: "/services/talent/" } },
    { q: "Do you have packages for Christmas or Chinese New Year dinners?", a: "Yes. Our festive sound and lighting packages start from S$888, with setup, dismantling and technical support included. The Christmas packages run until 31 December 2026 and the Chinese New Year packages until 28 February 2027.", link: { label: "Our Christmas packages", href: "/promotions/christmas-av-packages-singapore/" } },
    { q: "How far ahead should we book?", a: "As soon as your venue is fixed. Year-end and Chinese New Year dates fill up first, so book earlier than the usual two to four weeks, especially if you need an LED wall." },
    { q: "What if something goes wrong during the event?", a: "Our technicians stay on standby throughout. We conduct comprehensive pre-event testing and maintain contingency procedures to minimise disruptions." },
  ],
};
