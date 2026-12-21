// Confidence monitor rental in Design 2, live since 21 Dec 2026. Route: app/services/confidence-monitor-rental.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const CM_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/confidence-monitor_monitor-on-the-floor-facing-the-stage.webp",
    alt: "A confidence monitor on the floor in front of a conference stage, tilted up towards the rostrum",
    tag: "Conference · Ballroom",
    title: "On the floor, facing the speaker",
    spec: ["AV for the performances"],
    line: "The small screen on the carpet shows the same slide as the big one. From the stage, a speaker only has to glance down. We provided the AV for the performances at this conference.",
  },
  {
    img: "/portfolio-jobs/confidence-monitor_four-minute-countdown-beside-the-slides.webp",
    alt: "A four-minute countdown beside the slides on a PixelPro LED wall at a university demo day",
    tag: "Demo day · University",
    title: "Four minutes on the clock",
    spec: ["6 m × 2.5 m LED wall", "Countdown timer", "Sound"],
    line: "Each team at this university demo day had four minutes to pitch. The countdown sat beside the slides on our LED wall, so the presenter, the judges and the audience all saw the same clock.",
  },
  {
    img: "/portfolio-jobs/event-production_control-desk-on-a-pitch-day.webp",
    alt: "PixelPro crew at the control desk during a university pitch day, with a laptop showing a 4:15 countdown",
    tag: "At the desk",
    title: "The clock at the control desk",
    spec: ["Slides", "Countdown timer", "Microphones"],
    line: "Our crew kept the timer next to the slides and the microphones, on one desk facing the stage, and reset it for each presenter.",
  },
  {
    img: "/portfolio-jobs/confidence-monitor_control-desk-at-the-back-of-the-hall.webp",
    alt: "PixelPro's lighting desk and laptops at the back of a school auditorium during a prize presentation",
    tag: "Prize presentation · School auditorium",
    title: "Screens run from the back of the hall",
    spec: ["Four LED panels", "Sound and lighting"],
    line: "A school prize presentation, with our engineers at the back of the auditorium. They could see the stage and every screen from one place.",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for a confidence monitor (from your confidence monitor page).\nDate: \nVenue: \nEvent name & type: \nNumber of rental days: \nNumber of speakers: \nWhat it should show (slides, notes, countdown): \nScreen and sound needed too: Yes/No\nIndoor or outdoor: "),
  eyebrow: "Confidence monitor rental · Singapore",
  h1: "Confidence Monitor Rental in Singapore",
  subhead: "Speakers See Their Slides Without Turning Around",
  intro: "A confidence monitor is a screen at the front of the stage that faces the speaker. It shows the slide, the notes or a countdown, so they can keep looking at the audience.",
  intro2: "Rent one for your conference, town hall or pitch day, set up and tested by our crew alongside the main screen and sound.",
  hero: { img: "/portfolio-jobs/confidence-monitor_countdown-on-a-pitch-stage.webp", alt: "Confidence monitor and countdown timer rental in Singapore: a presenter on stage at a pitch day with 2:18 left on the PixelPro LED wall", pos: "50% 45%" },
  seeWorkLabel: "See our screens and timers",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Eyes on the Audience", copy: "A speaker who can see the slide in front of them doesn't have to look over their shoulder to check the big screen." },
      { title: "Talks That End on Time", copy: "Put a countdown on the monitor, on the main screen or on both. Our crew starts it for each speaker and resets it for the next." },
      { title: "Tested With Your Slides", copy: "We connect the monitor to your presentation and run through the deck before guests arrive, including the videos." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Monitors and timers at our events", showLines: true, projects: CM_PROJECTS },
  story: {
    title: "What should be on it?",
    paragraphs: [
      "Most speakers want the slide the audience is seeing. It tells them the click worked, and they carry on.",
      "Someone giving a long or technical talk may prefer their notes or the next slide. For a panel discussion, a large countdown is often enough.",
      "Ask your speakers a few days before the event. If each one wants something different, tell us the order and our crew will change it between talks.",
    ],
  },
  included: {
    title: "Complete Confidence Monitor Rental & Technical Support",
    subtitle: "From Setup to Post-Event Dismantling",
    items: [
      "A confidence monitor placed where your speakers can see it",
      "Slides, notes or a countdown timer on screen",
      "Connection to your presentation laptop and main screen",
      "A run-through with your slides before guests arrive",
      "An operator to change the content between speakers, where on-site support is included",
      "Post-event dismantling and equipment removal",
    ],
    more: { title: "More Than Confidence Monitors", body: "Add the LED wall or projector for your audience, wireless microphones, a rostrum and a stage, all on the same quotation." },
  },
  supportBlock: {
    title: "Reliable Technical Support Throughout Your Event",
    body: "Our technical team conducts thorough equipment checks, system testing and pre-event preparations to minimise the risk of disruptions. Where on-site technical support is included, our crew remains available to monitor the systems, manage live operations and respond promptly to technical issues.",
  },
  buyers: {
    title: "Built around your kind of event",
    items: [
      { tab: "Conferences", who: "Conferences & Seminars", events: "Keynotes and panels", copy: "Several speakers, several slide decks and a schedule that has to hold. The monitor shows each speaker their slides and how long they have left.", links: [{ label: "AV rental", href: "/services/av-systems/" }] },
      { tab: "Town halls", who: "Town Halls & Leadership Updates", events: "Company briefings", copy: "Leaders can talk to their staff instead of the screen behind them, with notes in view for the numbers that must be right.", links: [{ label: "Town hall sound system", href: "/events/town-hall-sound-system/" }] },
      { tab: "Pitches", who: "Pitch & Demo Days", events: "Startup and student pitches", copy: "One clock for everyone. We've run countdown timers for pitch and demo days at a university, on the LED wall and at the control desk.", links: [{ label: "LED wall rental", href: "/services/led-walls/" }] },
      { tab: "Emcees", who: "Award Nights & Dinners", events: "Emcees and hosts", copy: "The emcee can check the next winner's name on the monitor and look up again before the applause ends.", links: [{ label: "Dinner and dance AV", href: "/events/dinner-and-dance-av/" }] },
    ],
  },
  compare: {
    title: "Confidence Monitor or Stage Monitor?",
    paragraphs: [
      "They sound alike, and both sit at the front of the stage. One is a screen and the other is a speaker.",
      "An awards night with a band often needs both.",
    ],
    points: [
      ["Confidence monitor", "A screen facing the stage, so the speaker can see slides, notes or a countdown."],
      ["Stage monitor", "A speaker facing the stage, so singers and musicians can hear themselves. It's also called a foldback."],
    ],
    link: { label: "Sound system rental", href: "/services/sound-system-rental/" },
  },
  steps: {
    title: "Our Process: From Enquiry to Event Execution",
    items: [
      ["Enquiry & Requirements", "Share your event date, venue, number of speakers and what each one needs to see."],
      ["Consultation & Planning", "We plan where the monitor goes and how it connects to the main screen."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the equipment and services. Confirm your booking in accordance with the agreed payment terms."],
      ["Installation & Testing", "Our crew sets up the monitor and runs through your slides on it."],
      ["Live Operation & Dismantling", "We run the content and timer where required, and manage the post-event dismantling."],
    ],
  },
  reviews: ["Candy Mak", "f eli", "Ng Sherelle"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rental Rates, Tailored to Your Event. At PixelPro Studios, we believe professional event equipment should be accessible without compromising on quality or service reliability.",
    more: [
      "Our rental packages are customised according to the equipment you need, the number of rental days and the technical support on site.",
      "If you're also renting a screen or sound from us, ask for everything in one quotation.",
    ],
    rows: [
      ["Number of rental days", "A one-day event", "An event over several days"],
      ["Content", "The same slides as the main screen", "Notes, a separate feed or a countdown"],
      ["On-site support", "Setup and testing only", "An operator for the whole programme"],
      ["Other equipment", "The monitor on its own", "An LED wall, sound and stage together"],
      ["Venue access and timing", "Easy loading and setup time", "No loading bay, stairs only, or a tight setup window"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the equipment and technical services required.",
  },
  quote: {
    title: "Request a Confidence Monitor Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Event date", "Venue", "Number of rental days", "Number of speakers", "Slides, notes or countdown?", "Main screen: yours or ours?", "Sound needed?", "Indoor or outdoor?"],
  },
  faqTitle: "Confidence monitor questions",
  faqs: [
    { q: "What is a confidence monitor?", a: "It's a screen placed at the front of the stage, facing the speaker. It shows their slides, notes or a countdown, so they don't have to turn around to check the main screen." },
    { q: "Do I need a confidence monitor for my event?", a: "It helps most when speakers use slides, when the schedule is tight or when the main screen is behind the stage. For a short welcome speech without slides, you can leave it out." },
    { q: "Can it show a countdown timer?", a: "Yes. The countdown can go on the monitor, on the main screen or on both. At a university demo day, we put a four-minute countdown beside the slides on the LED wall." },
    { q: "Where does the monitor go?", a: "Usually on the floor at the front of the stage, angled up at the speaker. If the speaker stays at a rostrum, we place it where they can see it from there." },
    { q: "Can we rent it together with an LED wall and sound?", a: "Yes. Our AV team can set up the confidence monitor, the main screen, the microphones and the stage for the same event.", link: { label: "AV rental", href: "/services/av-systems/" } },
    { q: "How much does it cost to rent a confidence monitor?", a: "We quote per event, because the price depends on the equipment, the number of rental days and whether you need an operator. Send us your event details for a quotation." },
    { q: "How far ahead should I book?", a: "At least two to four weeks for standard events. We also take urgent requests: our WhatsApp is available 24/7, or give us a call." },
    { q: "Are you registered on GeBIZ?", a: "Yes. We are a GeBIZ-registered vendor listed on GeBIZ Mall, and we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing." },
  ],
};
