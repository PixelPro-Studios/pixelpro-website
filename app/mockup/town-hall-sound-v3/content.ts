// Live since 3 Dec 2026 (Jovin approved both pages to go live).
// MOCKUP by Rankr (1 Dec 2026). Town hall sound system in Design 2, laid out like the pages Jovin approved (LED, AV, stage, sound,
// projector, CNY), so his feedback applies up front. Plan row (Free-otion): /events/town-hall-sound-system/, absorbs the AGM page.
// Jovin's own words: intro2 is his AV-page Corporate line; the support block is his AV-page support copy (as on the sound page);
// microphone types are his Festive Promotions sheet ("wireless, rostrum or lavalier"). Livestreaming: the track record lists
// livestream work for corporate events. Photos: PixelPro's own (a university tech commercialisation day, a medical school fireside
// chat, a six-person panel). No client names. Left out from Abel's 9 Nov draft: "up to four cameras", headset mics, "pack-down".
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const TH_PROJECTS: Project[] = [
  {
    img: "/events-hero/events_town-hall-sound-system.webp",
    alt: "A fireside chat at a medical school event with handheld mics and slides on screen, sound by PixelPro Studios",
    tag: "Fireside chat · Medical school",
    title: "A fireside chat at a medical school",
    spec: ["Handheld mics", "Slides on screen", "Sound"],
    line: "A fireside chat at a medical school event, with handheld mics for the host and the guest, the presentation on screen and the sound run by our team for the whole session.",
  },
  {
    img: "/portfolio-av-stage/pixelpro-studios-stage-productions-singapore-2.jpg",
    alt: "A six-person panel discussion on stage with microphones, sound by PixelPro Studios",
    tag: "Panel discussion",
    title: "A six-person panel on stage",
    spec: ["Mics for the panel", "Sound"],
    line: "A panel of six speakers on stage, with microphones for the panellists and the moderator, mixed by our sound engineer throughout the discussion.",
  },
  {
    img: "/events-hero/events_conference-av-rental.webp",
    alt: "A speaker answering questions on stage with a handheld wireless microphone, sound by PixelPro Studios",
    title: "Questions and answers on stage",
    spec: ["Handheld wireless mic"],
    line: "A speaker taking questions with a handheld wireless mic, with the levels run by our engineer for a clear, natural voice across the room.",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for a town hall sound system (from your town hall page).\nDate: \nVenue: \nEvent name & type: \nNumber of rental days: \nNumber of attendees: \nNumber of presenters: \nQ&A from the floor: Yes/No\nSlides on screen: Yes/No"),
  eyebrow: "Town hall sound system · Singapore",
  h1: "Town Hall Sound System Rental in Singapore",
  subhead: "Clear Sound for Every Update, Panel and Question",
  intro: "Town hall sound system rental with a sound engineer on site: microphones for your presenters, handheld mics for the Q&A and speakers sized for your room, so everyone hears every update and every question from the floor.",
  intro2: "From corporate conferences and town halls to dinner and dances, award ceremonies and company celebrations, we provide integrated audiovisual solutions for professional event environments.",
  hero: { img: "/portfolio-jobs/town-hall-sound-system_full-atrium-led-wall.webp", alt: "Town hall sound system rental in Singapore: a full atrium audience facing a presenter, an LED wall and PixelPro speakers", pos: "50% 45%" },
  seeWorkLabel: "See our event work",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Every Voice Heard", copy: "From the leadership update to the last question from the floor, we plan the microphones and speakers for your room and agenda, so every seat hears clearly." },
      { title: "Complete Event AV Solutions", copy: "Beyond sound, we provide LED walls, projectors, staging, lighting, photography, videography and livestreaming. Consolidate your town hall's technical requirements with one experienced AV partner for better coordination and a smooth session." },
      { title: "Experienced Sound Engineers", copy: "Our engineer sets up and tests every microphone before doors open, then runs the levels for the whole session, switching on each Q&A mic as people speak." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Talks, panels and town halls we've supported", showLines: true, projects: TH_PROJECTS },
  story: {
    title: "Clear sound first, then everything around it.",
    paragraphs: [
      "A town hall depends on the sound: if people can't hear the update or the questions, nothing else matters. Our sound engineer sets up, tests every microphone and runs the levels for the whole session.",
      "Around the sound, we can add an LED wall or projector for your slides, a stage so the speakers are seen, a livestream for staff who join online, and photography or a recording for internal communications.",
      "Send us your agenda and the number of presenters, and we'll match the microphones and screens to it.",
    ],
  },
  included: {
    title: "Complete Town Hall Sound & Technical Support",
    subtitle: "From Planning to Post-Event Dismantling",
    intro: "Every town hall is supported by our experienced crew to ensure professional installation, clear sound and a smooth session.",
    items: [
      "A sound plan for your room, agenda and number of speakers",
      "Delivery, setup and a sound check before doors open",
      "Microphones of your choice for presenters: wireless, rostrum or lavalier",
      "Handheld wireless mics for the Q&A from the floor",
      "A sound engineer running the levels for the whole session",
      "Slides and videos on an LED wall or projector, where required",
      "Post-event dismantling and equipment removal",
    ],
    more: { title: "More Than Just Sound", body: "Complete your town hall with our additional services, including LED walls, projectors, staging, photography, videography and livestreaming." },
  },
  supportBlock: {
    title: "Reliable Technical Support Throughout Your Session",
    body: "Our technical team conducts thorough equipment checks, system testing and pre-event preparations to minimise the risk of disruptions. Where on-site technical support is included, our crew remains available to monitor the systems, manage live operations and respond promptly to technical issues.",
  },
  buyers: {
    title: "Built around your kind of session",
    items: [
      { tab: "Town hall", who: "Company Town Halls", events: "Quarterly updates, all-hands meetings", copy: "The leadership update, a panel or fireside chat, then the Q&A. We set up microphones for every presenter, handheld mics for the floor and speakers sized for your room, with an engineer on site throughout.", links: [{ label: "Sound system rental", href: "/services/sound-system-rental/" }, { label: "Confidence monitor rental", href: "/services/confidence-monitor-rental/" }] },
      { tab: "AGM", who: "AGMs & Shareholder Meetings", events: "AGMs, EGMs, member meetings", copy: "Clear microphones for the chair and the board, mics for shareholder questions and the resolutions on screen, all tested before the meeting starts.", links: [{ label: "Projector rental", href: "/services/projector-rental/" }, { label: "Rostrum rental", href: "/services/rostrum-rental/" }] },
      { tab: "Conference", who: "Conferences & Seminars", events: "Seminars, forums, launches", copy: "From corporate conferences and seminars to product launches, we provide sound, LED walls and projection for presentations, panels and Q&A sessions, with technical crews from installation through live event operation.", links: [{ label: "LED wall rental", href: "/services/led-walls/" }, { label: "Confidence monitor rental", href: "/services/confidence-monitor-rental/" }, { label: "AV rental", href: "/services/av-systems/" }] },
      { tab: "Hybrid", who: "Hybrid & Remote Teams", events: "Livestreamed town halls", copy: "Staff joining online? We can livestream or record the session, so remote teams see the presenters and slides and hear every question.", links: [{ label: "Event videography", href: "/services/videography/" }] },
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to Event Execution",
    items: [
      ["Enquiry & Requirements", "Share your date, venue, attendee count and agenda."],
      ["Consultation & Planning", "We recommend the microphones, speakers and screens for your room and number of presenters."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the equipment and services. Confirm your booking in accordance with the agreed payment terms."],
      ["Installation & Testing", "Our crew delivers, sets up and sound-checks every microphone before doors open."],
      ["Live Operation & Dismantling", "Our engineer runs the session and manages the post-event dismantling."],
    ],
  },
  reviews: ["f eli", "Ng Sherelle", "Reshan Sivasamy"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rental Rates, Tailored to Your Event. At PixelPro Studios, we believe clear, professional sound should be accessible without compromising on quality or service reliability.",
    more: [
      "Our rental packages are customised according to your room size, number of microphones, screens, number of rental days and technical support needs.",
      "Whether you're planning a small team meeting or a company-wide town hall, we work with you to recommend a practical and cost-effective solution.",
    ],
    rows: [
      ["Attendees and room size", "A meeting room or small hall", "An auditorium or ballroom: more speakers"],
      ["Number of mics", "One presenter and a couple of Q&A mics", "A panel, several presenters and many Q&A mics"],
      ["Screen", "The venue's own screen, or a projector", "An LED wall"],
      ["Remote staff", "In-room only", "A livestream or recording"],
      ["Number of rental days", "A one-day session", "A meeting over several days"],
      ["Venue access and timing", "Easy loading and an early setup slot", "No loading bay, stairs only, or a tight setup window"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the equipment, installation and technical services required.",
  },
  quote: {
    title: "Request a Town Hall Sound System Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Date and timing", "Venue", "Number of rental days", "Number of attendees", "How many presenters and panellists", "Q&A from the floor?", "Slides on an LED wall or projector?", "Staff joining online?"],
  },
  faqTitle: "Town hall sound system questions",
  faqs: [
    { q: "What do you set up for each part of the session?", a: "Send us the agenda and how many people speak, and we'll match the microphones and screens to it:", list: ["Walk-in: background music and your title slide on screen", "Leadership update: microphones for the presenters, and every slide run through on setup day", "Panel or fireside chat: a mic for each panellist, so nobody has to share", "Q&A from the floor: handheld mics passed around the room, switched on by our engineer as each person speaks", "Remote staff: a livestream or recording for those who can't attend", "After the session: we manage the dismantling"] },
    { q: "How is this different from using the venue's own sound system?", a: "A venue system can be enough for one speaker in a small room. For a town hall with several presenters, a panel and Q&A from the floor, we bring the microphones and speakers for your room and an engineer who runs them for the whole session. We can also work alongside the venue's AV team." },
    { q: "How much does a town hall sound system cost?", a: "We quote per event, because the price depends on the room, the number of microphones, the screen, whether staff join online, the number of rental days and venue access. Send us your agenda and we'll reply with a setup and a quotation." },
    { q: "How many mics do we need for the Q&A?", a: "It depends on the room. A small room may need one or two handhelds; a large hall needs more, so the questions don't wait for one mic to travel. Tell us your room and attendee count and we'll recommend a number." },
    { q: "Can staff join the town hall online?", a: "Yes. We can livestream or record the session, so remote staff see the presenters and slides and hear the Q&A.", link: { label: "Event videography", href: "/services/videography/" } },
    { q: "Can you handle an AGM as well?", a: "Yes. AGMs need the same things as a town hall: clear microphones for the chair and speakers, mics for shareholder questions and the slides on screen." },
    { q: "Do you do sound for school halls too?", a: "Yes. School concerts, CCA shows and musicals need more microphones and stage monitors than a talk, so we plan them differently.", link: { label: "School hall sound system", href: "/events/school-hall-sound-system/" } },
    { q: "What if a mic fails during the session?", a: "Our engineer stays on site throughout. We conduct comprehensive pre-event testing and maintain contingency procedures to minimise disruptions." },
    { q: "How far ahead should I book?", a: "At least two to four weeks for standard events. We also take urgent requests: our WhatsApp is available 24/7, or give us a call." },
    { q: "Are you registered on GeBIZ?", a: "Yes. We are a GeBIZ-registered vendor listed on GeBIZ Mall, and we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing." },
  ],
};
