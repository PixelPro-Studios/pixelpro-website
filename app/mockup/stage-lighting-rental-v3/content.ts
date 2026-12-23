// Stage lighting rental in Design 2 (draft 24 Dec 2026, Rankr). Route: app/services/stage-lighting-rental.
// Lighting is ready to sell (Lukas, 23 Dec 2026): moving heads, moving wash lights, haze, low fog.
// Photos: PixelPro's own lighting jobs only (Lukas, 24 Dec): a Tamil language centre's prize presentation
// (video stills + photos) and a wedding show. The concert folder lighting was NOT theirs: never use it here.
// Client names stay out until PixelPro OKs them in writing.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const SL_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/stage-lighting-rental_purple-uplights-along-a-wedding-show-runway.webp",
    alt: "Purple and pink uplights on tall grasses and flowers along a wedding show runway, with moving heads on a flight case behind",
    tag: "Wedding show · Exhibition hall",
    title: "Uplighting along a wedding show runway",
    spec: ["Uplights", "Moving heads", "Haze"],
    line: "We lit the floral runway of a wedding show with purple and pink uplights, so the flowers and the models stood out against a dark floor.",
    pos: "40% 60%",
  },
  {
    img: "/portfolio-jobs/stage-lighting-rental_moving-head-beam-through-haze.webp",
    alt: "A moving head light sends an amber beam through haze beside a floral display at a wedding show",
    tag: "Wedding show · Moving heads",
    title: "A beam you can see",
    spec: ["Moving head", "Haze machine"],
    line: "Haze makes the beam visible in the air. Here a moving head sweeps amber light across the runway entrance, low to the floor.",
    pos: "30% 70%",
  },
  {
    img: "/portfolio-jobs/school-sound-system-rental_prize-day-stage-led-and-lighting.webp",
    alt: "A school auditorium stage with LED panels and blue and purple stage lighting on the walls during a prize presentation",
    tag: "School · Prize presentation",
    title: "Colour on the walls, light on the speaker",
    spec: ["Wash lights", "LED panels", "Sound"],
    line: "A Tamil language centre's prize presentation. Wash lights coloured the side walls to match the programme, while the stage stayed bright for the speeches and prize winners.",
  },
  {
    img: "/portfolio-jobs/stage-lighting-rental_school-stage-with-led-panels-and-wash.webp",
    alt: "A school hall stage before a prize presentation, with LED panels, a pink and purple wash above the curtain and flowers along the steps",
    tag: "Before the guests arrive",
    title: "Set up and tested before the doors open",
    spec: ["Wash lights", "Four LED panels"],
    line: "The same hall before the guests came in. We set the colours and focus the lights during setup, so nothing changes when the programme starts.",
    pos: "50% 40%",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for stage lighting (from your stage lighting rental page).\nDate: \nVenue: \nEvent name & type: \nNumber of guests: \nSound or LED wall needed too: Yes/No\nIndoor or outdoor: "),
  eyebrow: "Stage lighting rental · Singapore",
  h1: "Stage Lighting Rental in Singapore",
  subhead: "Event Lighting, Set Up and Run by Our Crew",
  intro: "Stage lighting rental in Singapore for school events and dinner and dances. We bring moving heads, wash lights, haze and low fog, set the colours to your programme and test everything before your guests arrive.",
  intro2: "Event lighting rental with our lighting technicians on the day, where on-site technical support is included. Add sound, an LED wall or a stage, and it all comes on one quotation.",
  hero: { img: "/portfolio-jobs/stage-lighting-rental_school-hall-stage-in-coloured-wash-light.webp", alt: "Stage lighting rental in Singapore: a school hall stage with purple and green wash light on the walls, LED panels and flowers along the steps", pos: "50% 50%", video: "/video/stage-lighting-rental_school-hall-wash-lights-changing-colour.mp4" }, // 10 s from UPTLC IMG_7239 (14-24 s), HDR tone-mapped, Abel OK 24 Dec
  seeWorkLabel: "See our work",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Lit for the Programme", copy: "Bright, even light for speeches and prize giving. Colour and movement for performances and the dance floor. We plan both around your running order." },
      { title: "Tested Before Guests Arrive", copy: "Our crew sets the colours, aims the lights and runs through each segment during setup, so the first cue looks right." },
      { title: "One Team With Sound and Screens", copy: "Lighting, sound and LED walls planned together, so the stage looks good on the screen and in your photos." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Stages and rooms we've lit", showLines: true, projects: SL_PROJECTS },
  story: {
    title: "What lighting does your event need?",
    paragraphs: [
      "Most school halls and function rooms already have house lights, but they light the room, not the stage. Wash lights fill the stage evenly and add colour to the walls behind it.",
      "Moving heads add beams and movement for performances, walk-ins and the dance floor. Haze makes those beams visible in the air, and low fog keeps a soft layer of mist on the floor for a first dance or a grand entrance.",
      "Tell us your programme and venue, and we'll suggest what's worth adding and what your venue already covers.",
    ],
  },
  included: {
    title: "Complete Stage Lighting Rental & Technical Support",
    subtitle: "From Delivery to Tear-Down",
    items: [
      "Moving heads and moving wash lights",
      "LED uplights for walls, stages and décor",
      "Haze and low fog machines",
      "Delivery and setup at your venue",
      "Colours and positions set to your programme",
      "A lighting technician during your event, where on-site support is included",
      "Tear-down after your event",
    ],
    more: { title: "More Than Lighting", body: "Add a sound system, an LED wall, a stage or a projector, all on the same quotation." },
  },
  supportBlock: {
    title: "Reliable Technical Support Throughout Your Event",
    body: "Our technical team checks the equipment, tests every light and runs through the cues before the event to minimise the risk of disruptions. Where on-site technical support is included, our crew stays on site to run the lighting and respond promptly to technical issues.",
  },
  buyers: {
    title: "Built around your kind of event",
    items: [
      { tab: "Schools", who: "Schools", events: "Speech days, concerts", copy: "Even light on the stage for speeches and prize winners, and colour for the performances in between. We work around your hall's own lights and sound.", links: [{ label: "Speech day sound system", href: "/events/speech-day-sound-system/" }, { label: "LED wall for graduation", href: "/events/led-wall-rental-for-graduation/" }] },
      { tab: "Corporate", who: "Dinners & Celebrations", events: "Dinner and dances, award nights", copy: "Colour on the walls during dinner, a spotlight-ready stage for the awards and movement on the dance floor after.", links: [{ label: "Dinner and dance AV", href: "/events/dinner-and-dance-av/" }] },
      { tab: "Weddings", who: "Weddings & Shows", events: "Wedding shows, runways", copy: "Uplights on flowers and décor, beams through haze for the walk-in, and low fog for the first dance.", links: [{ label: "Stage rental", href: "/services/stage-rental/" }] },
      { tab: "Community", who: "Community Events", events: "Festivals, concerts", copy: "Stage lighting for performances and evening programmes, planned with the sound and screens. GeBIZ registered and bizSAFE Level 3 certified.", links: [{ label: "Event production", href: "/services/event-production/" }] },
    ],
  },
  compare: {
    title: "Haze or Low Fog?",
    paragraphs: ["Both make the lighting look better, but they do different jobs."],
    points: [
      ["Haze", "A light, even mist in the air that makes beams from moving heads visible. Best for performances and walk-ins."],
      ["Low fog", "A thick layer of mist that stays close to the floor. Best for a first dance or a grand entrance."],
    ],
    link: { label: "Need sound and screens too? See AV rental", href: "/services/av-systems/" },
  },
  steps: {
    title: "Our Process: From Enquiry to Event Execution",
    items: [
      ["Enquiry & Requirements", "Share your event date, venue and programme."],
      ["Consultation & Planning", "We plan the lights, colours and effects for each part of your programme."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the equipment and services. Confirm your booking in accordance with the agreed payment terms."],
      ["Installation & Testing", "Our crew sets up, aims the lights and tests every cue before your guests arrive."],
      ["Live Operation & Tear-Down", "We run the lighting where required, and handle the tear-down after."],
    ],
  },
  reviews: ["Candy Mak", "Chloe Lim", "Reshan Sivasamy"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rental Rates, Tailored to Your Event. At PixelPro Studios, we believe professional event equipment should be accessible without compromising on quality or service reliability.",
    more: [
      "Our rental packages are customised according to the lights and effects you need, the number of rental days and the technical support on site.",
      "If you're also renting sound, an LED wall or a stage from us, ask for everything in one quotation.",
    ],
    rows: [
      ["Size of the room and stage", "A function room or small stage", "A ballroom, hall or outdoor stage"],
      ["Effects", "Wash lights and uplights", "Moving heads, haze and low fog"],
      ["Technical support", "Setup and tear-down only", "A lighting technician running cues during the event"],
      ["Venue access and timing", "Easy loading and setup time", "No loading bay, stairs only, or a tight setup window"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the equipment and technical services required.",
  },
  quote: {
    title: "Request a Stage Lighting Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Event date", "Venue", "Number of guests", "Your programme (speeches, performances, dancing)", "Sound or LED wall needed?", "Indoor or outdoor?"],
  },
  faqTitle: "Stage lighting rental questions",
  faqs: [
    { q: "What lighting can I rent?", a: "Moving heads, moving wash lights, LED uplights, and haze and low fog machines. We suggest a setup after we see your venue and programme." },
    { q: "Do you set up and run the lighting?", a: "Yes. Our crew delivers, sets up and tests the lighting before your guests arrive. Where on-site technical support is included, a lighting technician runs it during your event, then we handle the tear-down." },
    { q: "Can you light a school hall?", a: "Yes. We have lit a Tamil language centre's prize presentation in its own auditorium, working with the hall's lights and sound.", link: { label: "Speech day sound system", href: "/events/speech-day-sound-system/" } },
    { q: "Can I rent lighting with sound and an LED wall?", a: "Yes. Lighting, sound, LED walls and stages all come on one quotation, set up by the same crew.", link: { label: "AV rental", href: "/services/av-systems/" } },
    { q: "How much does stage lighting rental cost?", a: "We quote per event, because the price depends on the size of the room, the effects you want, the number of rental days and the support on site. Send us your event details for a quotation." },
    { q: "How far ahead should I book?", a: "At least two to four weeks for standard events. We also take urgent requests: our WhatsApp is available 24/7, or give us a call." },
    { q: "Are you registered on GeBIZ?", a: "Yes. We are a GeBIZ-registered vendor listed on GeBIZ Mall, and we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing." },
  ],
};
