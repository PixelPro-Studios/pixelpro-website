// Rostrum rental in Design 2, live since 21 Dec 2026. Route: app/services/rostrum-rental.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const RR_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/rostrum-rental_rostrum-beside-the-stage-during-a-talk.webp",
    alt: "A black rostrum beside the steps of a red-carpeted PixelPro stage while a speaker addresses a seated crowd in a mall",
    tag: "Community · Mall",
    title: "A community festival in a mall",
    spec: ["Rostrum", "7 m × 4 m stage", "Wireless and headset mics"],
    line: "We supplied the rostrum, stage and sound for a community festival in a shopping mall. During the talks and performances it stood beside the steps, which left the whole stage free.",
    pos: "60% 100%",
  },
  {
    img: "/portfolio-jobs/school-sound-system-rental_speech-at-the-rostrum.webp",
    pos: "70% 45%",
    low: true,
    alt: "A speaker at the rostrum during a school speech and prize presentation, with a PixelPro LED panel behind",
    tag: "School · Prize presentation",
    title: "A speech at a prize presentation",
    spec: ["Rostrum mic", "LED panels", "Lighting"],
    line: "A Tamil language centre's prize presentation in its own auditorium. We set up the rostrum mic, connected it to the hall's sound system and stood LED panels on either side of the stage.",
  },
  {
    img: "/portfolio-jobs/led-wall-graduation_award-stage-with-led-panels.webp",
    alt: "A school auditorium stage before a prize presentation, with four LED panels, a projection screen and a rostrum at the right",
    tag: "Before the guests arrive",
    title: "Off to one side, on purpose",
    spec: ["Four LED panels", "Rostrum mic", "Stage lighting"],
    line: "The same auditorium before the doors opened. With the rostrum at the side, the screen stays in full view and the prize winners get the middle of the stage.",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for a rostrum (from your rostrum rental page).\nDate: \nVenue: \nEvent name & type: \nNumber of rental days: \nMicrophone and sound needed: Yes/No\nStage needed: Yes/No\nIndoor or outdoor: "),
  eyebrow: "Rostrum rental · Singapore",
  h1: "Rostrum Rental in Singapore",
  subhead: "Set Up, Sound-Checked and Ready for the First Speech",
  intro: "Rostrum rental in Singapore for award ceremonies, conferences, official openings and school events. Our crew delivers it, sets it up with your microphone and sound, and collects it after your event.",
  intro2: "You may know it as a lectern or a podium. Add a stage, sound system or LED wall, and we'll set everything up together.",
  hero: { img: "/portfolio-jobs/rostrum-rental_rostrum-with-a-mic-on-a-mall-stage.webp", alt: "Rostrum rental in Singapore: a black rostrum with a microphone on a red-carpeted PixelPro stage before an event in a mall", pos: "4% 50%" },
  seeWorkLabel: "See our work",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Placed for the Room", copy: "We position the rostrum so the speaker doesn't block the screen, and photographers get a clear view of the handshake." },
      { title: "A Mic That's Ready", copy: "Some speakers lean in and others stand back. Our sound engineer checks the rostrum mic before the event and adjusts it for each speaker." },
      { title: "Matched With Your Stage", copy: "If you're renting a stage as well, we plan the rostrum, the steps and the award table together, so nobody has to squeeze past." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Speeches and stages we've set up", showLines: true, projects: RR_PROJECTS },
  story: {
    title: "Where should the rostrum go?",
    paragraphs: [
      "For most events, the side of the stage works best. The audience can see the speaker and the screen together, and the middle stays free for awards, performances and group photos.",
      "Put it in the centre when the speech is the event, such as an official opening or a keynote without slides.",
      "If your programme has both, tell us which segments need the full stage. Our crew can move the rostrum between them.",
    ],
  },
  included: {
    title: "Complete Rostrum Rental & Technical Support",
    subtitle: "From Delivery to Post-Event Dismantling",
    items: [
      "A rostrum for your speakers and emcee",
      "Delivery and placement at your venue",
      "A rostrum mic, if you're renting sound from us",
      "A sound check before your guests arrive",
      "A sound engineer for the speeches, where on-site support is included",
      "Collection after your event",
    ],
    more: { title: "More Than the Rostrum", body: "Add a stage with steps, a sound system, an LED wall or a confidence monitor for your speakers, all on the same quotation." },
  },
  supportBlock: {
    title: "Reliable Technical Support Throughout Your Event",
    body: "Our technical team conducts thorough equipment checks, system testing and pre-event preparations to minimise the risk of disruptions. Where on-site technical support is included, our crew remains available to monitor the systems, manage live operations and respond promptly to technical issues.",
  },
  buyers: {
    title: "Built around your kind of event",
    items: [
      { tab: "Corporate", who: "Conferences & Award Nights", events: "Keynotes, awards, dinners", copy: "For the welcome address, the guest of honour and the emcee reading out the winners, with the big screen in clear view beside it.", links: [{ label: "Dinner and dance AV", href: "/events/dinner-and-dance-av/" }, { label: "Confidence monitor rental", href: "/services/confidence-monitor-rental/" }] },
      { tab: "Schools", who: "Schools", events: "Speech days, graduations", copy: "For the principal's address and the student emcees. If your hall already has a rostrum, we can set up only the microphone and sound.", links: [{ label: "Speech day sound system", href: "/events/speech-day-sound-system/" }] },
      { tab: "Government", who: "Official & Community Events", events: "Openings, launches, festivals", copy: "For the guest of honour's speech at openings and community events. GeBIZ registered and bizSAFE Level 3 certified.", links: [{ label: "Event production", href: "/services/event-production/" }] },
      { tab: "Outdoor", who: "Outdoor & Mall Events", events: "Roadshows, atriums", copy: "With a stage under it and speakers around it, so people who stop halfway through can still follow the speech.", links: [{ label: "Stage rental", href: "/services/stage-rental/" }] },
    ],
  },
  compare: {
    title: "Rostrum, Lectern or Podium?",
    paragraphs: [
      "In Singapore, most people say rostrum and mean the stand a speaker talks from. Strictly speaking, that stand is a lectern.",
      "Use whichever word you like when you message us. If you'd also like something to stand on, mention that too.",
    ],
    points: [
      ["Rostrum or lectern", "The upright stand that holds the speaker's notes and microphone."],
      ["Podium or stage", "The raised platform the speaker stands on. We rent modular stages for this."],
    ],
    link: { label: "Stage rental", href: "/services/stage-rental/" },
  },
  steps: {
    title: "Our Process: From Enquiry to Event Execution",
    items: [
      ["Enquiry & Requirements", "Share your event date, venue and who is speaking."],
      ["Consultation & Planning", "We plan where the rostrum goes, and the microphone and sound that go with it."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the equipment and services. Confirm your booking in accordance with the agreed payment terms."],
      ["Installation & Testing", "Our crew delivers the rostrum, puts it in place and tests the microphone."],
      ["Live Operation & Dismantling", "We run the sound where required, and manage the post-event dismantling."],
    ],
  },
  reviews: ["Candy Mak", "Chloe Lim", "Reshan Sivasamy"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rental Rates, Tailored to Your Event. At PixelPro Studios, we believe professional event equipment should be accessible without compromising on quality or service reliability.",
    more: [
      "Our rental packages are customised according to the equipment you need, the number of rental days and the technical support on site.",
      "If you're also renting a stage or sound from us, ask for everything in one quotation.",
    ],
    rows: [
      ["Number of rental days", "A one-day event", "An event over several days"],
      ["Microphone and sound", "Your venue's own system", "A rostrum mic, speakers and a sound engineer"],
      ["Stage", "A rostrum at floor level", "A stage with steps and skirting"],
      ["Venue access and timing", "Easy loading and setup time", "No loading bay, stairs only, or a tight setup window"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the equipment and technical services required.",
  },
  quote: {
    title: "Request a Rostrum Rental Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Event date", "Venue", "Number of rental days", "Number of speakers", "Microphone and sound needed?", "Stage needed?", "Indoor or outdoor?"],
  },
  faqTitle: "Rostrum rental questions",
  faqs: [
    { q: "Does the rostrum come with a microphone?", a: "We can set it up with a rostrum mic connected to our sound system, or to your venue's system if it's suitable. Let us know what your venue already has." },
    { q: "Is a rostrum the same as a lectern or podium?", a: "In Singapore, people use all three for the stand a speaker talks from. Strictly, the stand is a lectern and the platform underneath is a podium." },
    { q: "Can you provide a stage for the rostrum as well?", a: "Yes. Our modular stages come with skirting and access steps, and we plan the size around your programme.", link: { label: "Stage rental", href: "/services/stage-rental/" } },
    { q: "Can you help with only the microphone and sound?", a: "Yes. If your venue has its own rostrum, we can set up the mic, speakers and mixer around it. We did this for a school's speech and prize presentation.", link: { label: "Speech day sound system", href: "/events/speech-day-sound-system/" } },
    { q: "How much does rostrum rental cost?", a: "We quote per event, because the price depends on the number of rental days, the sound and stage you need, and your venue's access. Send us your event details for a quotation." },
    { q: "How far ahead should I book?", a: "At least two to four weeks for standard events. We also take urgent requests: our WhatsApp is available 24/7, or give us a call." },
    { q: "Are you registered on GeBIZ?", a: "Yes. We are a GeBIZ-registered vendor listed on GeBIZ Mall, and we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing." },
  ],
};
