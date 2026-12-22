// Event production in Design 2, live since 21 Dec 2026. Route: app/services/event-production.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const EP_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/event-production_national-day-crowd-at-marina-barrage.webp",
    alt: "The National Day 2026 crowd at Marina Barrage at night, gathered around the DJ console with the city skyline behind them",
    tag: "Featured project · Government · Outdoor",
    title: "National Day 2026 celebrations at Marina Barrage",
    spec: ["Outdoor LED wall", "Sound covering over 100 m", "DJ sets", "Photo booth"],
    line: "The parade livestream played on our outdoor LED wall, with sound across more than 100 metres of the Barrage. A DJ played before and after it, and our photo booth was free for the public. We visited the site beforehand to plan where everything would go.",
  },
  {
    img: "/portfolio-jobs/event-production_crew-at-the-control-desk-in-a-mall.webp",
    alt: "PixelPro crew at the control desk beside a red-carpeted stage in a mall, with the audience seated on the other side",
    tag: "Community · Mall",
    title: "A community festival in a mall",
    spec: ["5.5 m × 3 m LED wall", "7 m × 4 m stage", "Rostrum and sound", "Built overnight"],
    line: "Talks, performances and speeches on one stage, for a caregiving festival in a shopping mall. We built the LED wall and stage overnight, before the mall opened, then ran the programme from a desk beside the steps.",
  },
  {
    img: "/portfolio-jobs/event-production_control-desk-on-a-pitch-day.webp",
    alt: "PixelPro crew running slides and a 4:15 countdown from the control desk at a university pitch day",
    tag: "University · Atrium",
    title: "A pitch day against the clock",
    spec: ["LED wall", "Countdown timers", "Sound and crew"],
    line: "Every presenter at this university pitch day had a time limit. Our crew ran the slides, the microphones and the countdown from one desk facing the stage.",
  },
  {
    img: "/portfolio-jobs/led-wall-graduation_stage-led-wall-and-seated-guests.webp",
    alt: "Guests seated in a university atrium in front of a PixelPro stage and LED wall during a student showcase",
    tag: "University · Showcase",
    title: "Three months of filming, then the finale",
    spec: ["7 m × 2.5 m LED wall", "Stage and sound", "Photography and videography"],
    line: "We photographed and filmed a university programme for three months, then set up the stage, LED wall and sound for the showcase at the end of it.",
  },
  {
    img: "/portfolio-jobs/event-production_building-the-led-wall.webp",
    alt: "PixelPro crew assembling LED wall panels on site before an event, with flight cases behind them",
    tag: "Setup",
    title: "Before the doors open",
    spec: ["Installation", "Testing"],
    line: "Our crew putting an LED wall together, panel by panel. It's tested with your slides and videos before guests arrive.",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for event production (from your event production page).\nDate: \nVenue: \nEvent name & type: \nNumber of rental days: \nNumber of guests: \nWhat you need (LED wall, sound, stage, lighting, crew): \nIndoor or outdoor: "),
  eyebrow: "Event production · Singapore",
  h1: "Corporate Event Production Company in Singapore",
  subhead: "From the Site Visit to the Final Dismantling",
  intro: "Corporate event production in Singapore, from town halls to award nights, and the same team for school and public events. We plan the LED wall, sound, stage and lighting around your programme, then set up, test and run them on the day.",
  intro2: "One team for your corporate audio visual production: everything comes on one quotation, with a dedicated technical lead overseeing the setup from planning to dismantling.",
  hero: { img: "/portfolio-jobs/event-production_crew-and-led-wall-at-marina-barrage.webp", alt: "Event production company in Singapore: the PixelPro crew in front of the outdoor LED wall at the National Day 2026 celebrations at Marina Barrage", pos: "50% 60%" },
  seeWorkLabel: "See events we've produced",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "One Contact Throughout", copy: "A dedicated technical lead oversees your setup, so a question about the screen, the sound or the stage goes to the same person every time." },
      { title: "Planned Around Your Venue", copy: "Where the event needs it, we visit the venue first to check the access, the setup space and what guests will see from their seats." },
      { title: "Crew for the Whole Programme", copy: "Our crew operates the screens, sound and cues while your event runs. Ushers, registration crew and stagehands can join the same booking." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Events we've produced", showLines: true, projects: EP_PROJECTS },
  story: {
    title: "The event starts long before the first guest.",
    paragraphs: [
      "Send us your programme and we work backwards from it: which segment needs the LED wall, who is holding a microphone, how long the crew has to set up and when the venue wants everything out.",
      "Outdoor events need more groundwork. For a junior college orientation at a public plaza, we arranged the generator, the power distribution, the LEW certification and the permit support before a single speaker went up.",
      "On the day, our crew stays at the desk until the last segment is over, then takes everything down.",
    ],
  },
  included: {
    title: "Complete Event Production & Technical Support",
    subtitle: "From Planning to Post-Event Dismantling",
    intro: "Take the full setup, or only the parts your venue doesn't already have.",
    items: [
      "Pre-event consultation and a site visit, where required",
      "Indoor and outdoor LED walls, projectors and screens",
      "Sound systems, microphones and a sound engineer",
      "Modular stages with skirting and access steps",
      "Stage lighting for speeches and performances",
      "Photography, videography and livestreaming",
      "Emcees, DJs and live bands",
      "Ushers, registration crew and stagehands",
      "Generators, with LEW and PE endorsements where required",
      "Setup, testing, live operation and dismantling",
    ],
    more: { title: "Plan It Before You Call", body: "Our free 3D event planner lets you place a stage, LED wall and tables in a room to scale, then send the plan to us on WhatsApp." },
  },
  supportBlock: {
    title: "Reliable Technical Support Throughout Your Event",
    body: "Our technical team conducts thorough equipment checks, system testing and pre-event preparations to minimise the risk of disruptions. Where on-site technical support is included, our crew remains available to monitor the systems, manage live operations and respond promptly to technical issues.",
  },
  buyers: {
    title: "Built around your kind of event",
    items: [
      { tab: "Corporate", who: "Corporate Events", events: "Conferences, dinners, town halls", copy: "Conferences, town halls, launches, and dinner and dances. Share your run sheet and we'll plan the screen, microphones and stage for each segment, with someone at the desk following it on the day.", links: [{ label: "Dinner and dance AV", href: "/events/dinner-and-dance-av/" }, { label: "Town hall sound system", href: "/events/town-hall-sound-system/" }] },
      { tab: "Schools", who: "Schools & Universities", events: "Graduations, showcases, concerts", copy: "Graduations, prize presentations, concerts and student showcases. We regularly work with MOE schools and understand their procurement processes.", links: [{ label: "LED wall for graduation", href: "/events/led-wall-rental-for-graduation/" }, { label: "School hall sound system", href: "/events/school-hall-sound-system/" }] },
      { tab: "Government", who: "Government & Community Events", events: "National Day, festivals, screenings", copy: "National celebrations, community festivals and public screenings, indoors or in the open. GeBIZ registered and bizSAFE Level 3 certified.", links: [{ label: "NDP 2026 at Marina Barrage", href: "/blog/ndp-2026-marina-barrage-live-screening/" }] },
      { tab: "Brands", who: "Roadshows & Brand Activations", events: "Mall atriums and public spaces", copy: "Malls usually give you a night to set up. We plan the LED wall, stage and sound to go up in that window, so your booth is ready when the shutters open.", links: [{ label: "Roadshow LED screen rental", href: "/events/roadshow-led-screen-rental/" }] },
      { tab: "Agencies", who: "Event Agencies & Organisers", events: "Your AV team on the day", copy: "You keep the client and the creative. We take your brief, quote the technical side and run it on site as your AV team.", links: [{ label: "AV rental", href: "/services/av-systems/" }] },
    ],
  },
  compare: {
    title: "What We Handle, and What We Leave to You",
    paragraphs: [
      "We look after the technical side of your event and the people who run it. Venue booking, catering and security stay with you or your event planner.",
      "Already have a planner? We'll take the technical brief from them directly.",
    ],
    points: [
      ["We handle", "Screens, sound, stage, lighting, power, photo and video, performers and event-day crew."],
      ["You or your planner handle", "The venue, food, guest list, security and the overall programme."],
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to Event Execution",
    items: [
      ["Enquiry & Requirements", "Share your event date, venue, number of guests and draft programme."],
      ["Consultation & Planning", "We recommend the setup and crew for each segment, and visit the venue where required."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the equipment, crew and services. Confirm your booking in accordance with the agreed payment terms."],
      ["Installation & Testing", "Our crew sets up and tests everything with your slides, videos and microphones."],
      ["Live Operation & Dismantling", "We run the technical side of your programme and manage the post-event dismantling."],
    ],
  },
  reviews: ["Candy Mak", "Chloe Lim", "f eli"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rental Rates, Tailored to Your Event. At PixelPro Studios, we believe professional event production should be accessible without compromising on quality or service reliability.",
    more: [
      "Our quotations are customised according to the equipment you need, the number of rental days, the crew on site, and your venue's access and setup hours.",
      "If your budget is fixed, tell us the figure. We'll show you what it covers and what to leave out first.",
    ],
    rows: [
      ["Equipment", "Sound and one screen", "An LED wall, stage, lighting and sound together"],
      ["Number of rental days", "A single day", "Several days, or a repeat run"],
      ["Crew", "An operator for the event", "Extra stagehands, ushers and registration crew"],
      ["Outdoor needs", "An indoor venue with power", "Generators, and LEW or PE endorsements"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the equipment, crew and services.",
  },
  quote: {
    title: "Request an Event Production Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Event date and timing", "Venue", "Number of rental days", "Number of guests", "Draft programme or run sheet", "LED wall, sound, stage or lighting?", "Extra crew needed?", "Indoor or outdoor?"],
  },
  faqTitle: "Event production questions",
  faqs: [
    { q: "What does an event production company do?", a: "It plans, sets up and runs the technical side of an event: the LED wall or screens, sound, stage and lighting, and the crew who operate them. We can also arrange photography, videography, performers and event-day crew on the same quotation." },
    { q: "What's the difference between an event planner and an event production company?", a: "A planner looks after the programme, venue, catering and guests. A production company makes the programme work on the day: what guests see on the screen, what they hear and who is running it. We can work with your planner, or directly with your team." },
    { q: "Do you visit the venue before the event?", a: "Yes, where the event needs it. Before the National Day celebrations at Marina Barrage, our site visits shaped where the LED wall and speakers went, so the whole crowd could see and hear.", link: { label: "NDP 2026 at Marina Barrage", href: "/blog/ndp-2026-marina-barrage-live-screening/" } },
    { q: "Can you provide event crew as well?", a: "Yes. Besides our technical crew, we can arrange ushers, registration crew and stagehands. Tell us the roles and hours you need, and we'll add them to your quotation." },
    { q: "Can you handle generators and outdoor permits?", a: "Yes. We arrange generators and power distribution, with LEW and PE endorsements where required. We've done this for a junior college orientation at a public plaza, and coordinated the installation with the venue's management." },
    { q: "Do you work with event agencies?", a: "Yes. Agencies and organisers can use us as their AV team. We take the brief from you, quote the technical side and run it on site." },
    { q: "How much does event production cost?", a: "We quote per event, because the price depends on the equipment, the number of rental days, the crew and the venue's setup hours. Send us your programme and venue, and we'll reply with a setup and a quotation." },
    { q: "How far ahead should I book?", a: "At least two to four weeks for standard events, and earlier for an outdoor event that needs permits. We also take urgent requests: our WhatsApp is available 24/7, or give us a call." },
    { q: "Are you registered on GeBIZ?", a: "Yes. We are a GeBIZ-registered vendor listed on GeBIZ Mall, and we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing." },
  ],
};
