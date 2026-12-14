// MOCKUP by Rankr (8 Dec 2026). Last-minute sound system rental in Design 2, laid out like the approved event pages (speech day, town hall).
// Plan row (Free-otion, M2): /events/last-minute-sound-system-rental/, target "last minute sound system rental singapore".
// Facts: track record testimonials (an international conference organiser: "very last minute with a 2 weeks runway ... engaged them on
// short notice"; a community organiser: last-minute requests handled "with calm efficiency"; an outdoor orientation: "responsive on-site
// whenever adjustments were needed"), Google reviews (Ng Sherelle, Gwendolyn Anne David), the live contact page ("Quick responses for
// urgent inquiries"), and "Changi Simei Ukulele Night Website Copy" (2 full-range speakers, 2 stage monitors, a 16-channel mixer, a
// wireless mic, 6 instrument mics). Photos: PixelPro's own (Drive folders "Changi Simei Ukelele Night", "Clubpets", "APSN Katong Sound
// and screen"), none already used on a live page. No client names. Left out: "they own their equipment" (WRITING-RULES section 3),
// any promise of same-day setup, any rush fee, the 30-minute guarantee.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const LM_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/last-minute-sound-system-rental_ukulele-night-community-club-hall.webp",
    alt: "A full community club hall facing a stage of ukulele players, with PixelPro speakers on stands and two projection screens",
    tag: "Featured project · Community club hall",
    title: "A ukulele night in a community club hall",
    spec: ["16-channel digital mixer", "6 instrument mics", "2 stage monitors"],
    line: "A sing-along with ukulele players on stage and a full hall joining in. Our engineer balanced the instrument mics, vocals and stage monitors so every song carried to the back while keeping feedback out.",
  },
  {
    img: "/portfolio-jobs/last-minute-sound-system-rental_mixing-on-a-tablet-from-the-seats.webp",
    alt: "A PixelPro sound engineer adjusting the mix on a tablet from among the audience in a community club hall",
    tag: "From the seats",
    title: "Mixing from the audience",
    spec: ["Tablet control", "Live mixing"],
    line: "Our engineer walked the hall with the mix on a tablet, so the levels were set by what the audience actually heard.",
  },
  {
    img: "/portfolio-jobs/last-minute-sound-system-rental_sound-engineers-on-standby.webp",
    alt: "Three PixelPro sound engineers on standby at the side of a community club hall during a performance",
    tag: "On standby",
    title: "Our engineers at the side of the hall",
    spec: ["Sound engineers on site"],
    line: "Our sound engineers stayed at the side of the hall for the whole evening, ready to adjust between songs.",
    pos: "50% 70%",
  },
  {
    img: "/portfolio-jobs/last-minute-sound-system-rental_mixing-a-live-band-outdoors.webp",
    alt: "PixelPro's mixing screen in the foreground and a speaker on a stand, with a live band performing outdoors",
    tag: "Outdoors · Live band",
    title: "A live band in the open air",
    spec: ["Digital mixer", "Speakers and subwoofer"],
    line: "A weekend event beside a mall, with a live band on the programme. We mixed from the side of the stage, with the band and the speakers in view.",
    pos: "50% 75%",
  },
  {
    img: "/portfolio-jobs/last-minute-sound-system-rental_school-courtyard-evening-setup.webp",
    alt: "A PixelPro operator at a flight-case desk in a school courtyard, with a screen and a low stage set up for an evening programme",
    tag: "Evening · School courtyard",
    title: "An evening programme in a school courtyard",
    spec: ["Speakers", "Screen", "Operator on site"],
    line: "Speakers, a screen and our operator's desk for an evening programme in a school courtyard, set up and tested while it was still light.",
    pos: "50% 75%",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I need a sound system at short notice (from your last-minute sound page).\nDate: \nVenue: \nEvent name & type: \nNumber of guests: \nSpeeches, music or live band: \nVenue has its own sound system: Yes/No/Not sure\nIndoor or outdoor: \nNeed operator on site: Yes/No"),
  eyebrow: "Last-minute sound system · Singapore",
  h1: "Last-Minute Sound System Rental in Singapore",
  subhead: "Need Sound at Short Notice? Call Us First.",
  intro: "Last-minute sound system rental for when your date is close and the sound isn't sorted: call or WhatsApp us with your date and venue, and we'll check what we can set up for you and send a quotation.",
  intro2: "Our sound engineers test every microphone before your guests arrive and stay on standby throughout your event, even when the programme keeps changing.",
  hero: { img: "/portfolio-jobs/last-minute-sound-system-rental_sound-desk-beside-the-stage.webp", alt: "Last-minute sound system rental in Singapore: PixelPro's sound desk with a digital mixer, laptop and tablet beside a community club hall stage", pos: "50% 50%" },
  seeWorkLabel: "See our sound work",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Quick Replies for Urgent Requests", copy: "Our WhatsApp is available 24/7. For anything urgent, call us directly and we'll tell you what we can do for your date." },
      { title: "Booked at Short Notice Before", copy: "A conference organiser came to us needing a sound system and crew with two weeks to go. They told us afterwards that we \"more than just delivered\"." },
      { title: "Calm When Plans Change", copy: "Programmes change on the day. Organisers who've worked with us mention last-minute requests handled with calm efficiency, and a crew that adjusts on site whenever it's needed." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Sound setups our team has run", showLines: true, projects: LM_PROJECTS },
  story: {
    title: "Short notice is fine. Missing details slow things down.",
    paragraphs: [
      "The fastest way to a quotation is one message with everything in it: the date, venue, number of guests and what the sound is for. If you're unsure about something, say so and we'll work it out on a call.",
      "Many halls and function rooms already have a sound system. We can connect our microphones and mixer to it and add speakers where it falls short, which often keeps a short-notice setup simple.",
      "Equipment and crew on a close date depend on what's already booked, so call us before you commit to anything else and we'll check your date.",
    ],
  },
  included: {
    title: "Complete Last-Minute Sound & Technical Support",
    subtitle: "From Planning to Post-Event Dismantling",
    intro: "Even at short notice, every event is supported by our experienced crew to ensure professional installation and clear sound.",
    items: [
      "A check of your date, venue and programme",
      "A sound plan for your room or site",
      "Speakers and a digital mixer sized to your audience",
      "Wireless handheld or headset mics, and a rostrum mic for speeches",
      "Microphones for live bands and instruments",
      "Connection to your venue's own sound system, where it helps",
      "A sound engineer on standby throughout your event",
      "Post-event dismantling and equipment removal",
    ],
    more: { title: "More Than Just Sound", body: "Need more for the same date? Ask us about LED walls, projectors, staging and lighting." },
  },
  supportBlock: {
    title: "Reliable Technical Support Throughout Your Event",
    body: "Our technical team conducts thorough equipment checks, system testing and pre-event preparations to minimise the risk of disruptions. Where on-site technical support is included, our crew remains available to monitor the systems, manage live operations and respond promptly to technical issues.",
  },
  buyers: {
    title: "Built around your kind of short notice",
    items: [
      { tab: "Vendor dropped out", who: "When Your Vendor Drops Out", events: "Replacement sound", copy: "If your sound vendor has pulled out, send us their equipment list or quotation along with your programme. We'll work from it and tell you what we can supply for the date.", links: [{ label: "Sound system rental", href: "/services/sound-system-rental/" }] },
      { tab: "Venue system", who: "When the Venue's System Falls Short", events: "Halls and function rooms", copy: "Sometimes the recce shows the venue's sound won't cover the room. We can add speakers and microphones to the house system, or bring a complete setup.", links: [{ label: "AV rental", href: "/services/av-systems/" }] },
      { tab: "Corporate", who: "Corporate Events", events: "Town halls and company events", copy: "A company event that grew, or a speaker who now needs a mic: we set up rostrum and wireless mics, with an engineer on site to run them.", links: [{ label: "Town hall sound system", href: "/events/town-hall-sound-system/" }, { label: "Dinner and dance AV", href: "/events/dinner-and-dance-av/" }] },
      { tab: "Outdoor", who: "Outdoor Events", events: "Community and open-air events", copy: "Outdoors, there's no house system to lean on. We bring the speakers and mics, and generators where there's no power, as we did for a school orientation at Suntec's Fountain of Wealth.", links: [{ label: "Stage rental", href: "/services/stage-rental/" }] },
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to Event Execution",
    items: [
      ["Enquiry & Requirements", "Call or WhatsApp us with your date, venue, number of guests and what the sound is for. For anything urgent, call us directly."],
      ["Consultation & Planning", "We check our availability for your date and recommend the speakers and microphones for your venue."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the equipment and services. Confirm your booking in accordance with the agreed payment terms."],
      ["Installation & Testing", "Our crew delivers, sets up and sound-checks every microphone before your guests arrive."],
      ["Live Operation & Dismantling", "Our engineer stays on standby throughout your event and manages the post-event dismantling."],
    ],
  },
  reviews: ["Ng Sherelle", "f eli", "Reshan Sivasamy"], // not Gwendolyn Anne David: her quote opens with "Seamless", a word Lukas banned
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rental Rates, Tailored to Your Event. At PixelPro Studios, we believe clear, professional sound should be accessible without compromising on quality or service reliability.",
    more: [
      "Our rental packages are customised according to your venue, audience size, microphones, number of rental days and technical support needs.",
      "Whether it's a function room or a full hall, we work with you to recommend a practical and cost-effective solution.",
    ],
    rows: [
      ["Venue", "A room with a working sound system we can connect to", "A large hall or outdoor site with no usable system"],
      ["Audience size", "A small meeting or function", "A full hall or an outdoor crowd"],
      ["Microphones", "A rostrum mic and a couple of handhelds", "Headset and instrument mics for performances"],
      ["Number of rental days", "The event day only", "A rehearsal day as well"],
      ["Add-ons", "Sound only", "An LED wall, projector, stage or lighting"],
      ["Venue access and timing", "Easy loading and an early setup slot", "No loading bay, stairs only, or a tight setup window"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the equipment, installation and technical services required.",
  },
  quote: {
    title: "Request a Last-Minute Sound System Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Date and timing", "Venue", "Number of guests", "Speeches, music or a live band?", "Does the venue have its own sound system?", "Number of microphones", "Indoor or outdoor?", "Need an operator on site?"],
  },
  faqTitle: "Last-minute sound system questions",
  faqs: [
    { q: "How short notice can you take a booking?", a: "It depends on what's already booked for your date, so contact us as early as you can. We've supported a conference organiser who came to us with two weeks to go, and we take urgent requests closer to the date when our equipment and crew are free. Our WhatsApp is available 24/7, or give us a call." },
    { q: "What's the fastest way to get a quotation?", a: "Send everything in one WhatsApp message:", list: ["Date and timing", "Venue", "Number of guests", "What the sound is for: speeches, music or a live band", "Whether the venue has its own sound system"] },
    { q: "Our sound vendor cancelled. Can you take over?", a: "Send us their equipment list or quotation and your programme. We'll check our availability and tell you what we can supply for the date." },
    { q: "Can you work with our venue's existing sound system?", a: "Yes. Many halls and function rooms already have speakers and a mixer. We can connect our microphones and mixer to the house system and add speakers where it falls short, or bring a complete setup if it isn't enough." },
    { q: "Can you add an LED wall or a stage at short notice too?", a: "Ask us. If our equipment and crew are free on your date, we can add an LED wall, projector, stage or lighting to the same booking, with one quotation.", link: { label: "AV rental", href: "/services/av-systems/" } },
    { q: "Will a sound engineer be on site?", a: "Yes. Our engineer tests every microphone before your guests arrive and stays on standby throughout your event, adjusting as your programme changes." },
    { q: "How much does last-minute sound system rental cost?", a: "We quote per event, because the price depends on the venue, the audience size, the number of microphones, the number of rental days and venue access. Send us your details and we'll reply with a setup and a quotation." },
    { q: "What if a mic fails during the event?", a: "Our engineer stays on site throughout. We conduct comprehensive pre-event testing and maintain contingency procedures to minimise disruptions." },
  ],
};
