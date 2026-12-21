// Live since 8 Dec 2026 (Jovin approved all three pages, 7 Dec 11:30 PM).
// MOCKUP by Rankr (7 Dec 2026). Speech day sound system in Design 2, laid out like the approved event pages (CNY, D&D, town hall).
// Plan row (Free-otion, M2): /events/speech-day-sound-system/, target "speech day sound system".
// Facts: PixelPro's own write-up "49th Annual Speech & Prize Presentation Ceremony 2026 & Tamil Fest 2026 Website Copy" (Drive):
// rostrum, wireless headset and handheld and instrument mics, mixer tied into the hall's own system, four upright LED panels,
// lighting, a separate outdoor system with its own team. Track record: National School Games Opening Ceremony (LED wall and sound),
// VJC Orientation (outdoor sound with generators at Suntec Fountain of Wealth). Photos: PixelPro's own (Drive folders "UPTLC Tamil
// Fest 2026" and "National School Games Opening Ceremony"); a slide naming an MOE official was left out. No client names: the centre is
// described, not named (Lukas wants UPTLC shown; ask Jovin before naming). Left out: gear brands, pixel pitch, counts of stock.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const SD_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/school-sound-system-rental_speech-at-the-rostrum.webp",
    alt: "A speaker at the rostrum of a school speech and prize presentation, with PixelPro LED panels and a rostrum mic",
    tag: "Featured project · Speech and prize presentation",
    title: "A 49th speech and prize presentation",
    spec: ["Rostrum mic", "Wireless headset and handheld mics", "Four LED panels", "Lighting"],
    line: "A Tamil language centre's speech and prize presentation, in its own auditorium. We connected our mics and mixer to the hall's sound system, stood four upright LED panels on the stage and lit the performances between the speeches.",
  },
  {
    img: "/portfolio-jobs/speech-day-sound-system_outdoor-festival-under-a-tent.webp",
    alt: "Students seated under a tent for an outdoor Tamil festival on the same day, with a separate PixelPro sound system",
    tag: "Same day · Outdoors",
    title: "An outdoor festival at the same time",
    spec: ["Separate sound system", "Wireless headset and handheld mics", "Its own technician"],
    line: "While the ceremony ran indoors, the centre's Tamil Fest ran under a tent outside. It had its own speakers, wireless mics and technician, so neither programme waited on the other.",
  },
  {
    img: "/portfolio-jobs/speech-day-sound-system_sound-and-lighting-desk.webp",
    alt: "PixelPro's sound and lighting desk at the back of a school auditorium during a prize presentation",
    tag: "At the back of the hall",
    title: "Mixing the ceremony live",
    spec: ["Digital mixer", "Lighting desk"],
    line: "Our engineers ran the sound and lighting from the back of the auditorium, hearing the hall the way the audience did, with a clear view of the stage.",
  },
  {
    img: "/portfolio-jobs/speech-day-sound-system_school-games-led-wall-control-desk.webp",
    alt: "An LED wall and PixelPro's control desk in a sports arena for a national school sports opening ceremony",
    tag: "Opening ceremony · Sports arena",
    title: "A school games opening ceremony",
    spec: ["LED wall", "Sound", "Control desk"],
    line: "The opening ceremony of a national school sports meet, in an indoor arena. Our team set up the LED wall and sound and ran both from a control desk on the arena floor.",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for a speech day sound system (from your speech day page).\nDate: \nVenue: \nEvent name & type: \nNumber of rental days: \nNumber of guests: \nIndoor or outdoor: \nPerformances on the programme: Yes/No\nUse the hall's own sound system: Yes/No/Not sure\nNeed operator on site: Yes/No"),
  eyebrow: "Speech day sound system · Singapore",
  h1: "Speech Day Sound System Rental in Singapore",
  subhead: "Clear Sound for Every Speech, Prize and Performance",
  intro: "Speech day sound system rental with a sound engineer on site: a rostrum mic for the speeches, wireless mics for your emcees and the right mics for the performances in between, so every speech and every winner's name carries to the back row.",
  intro2: "We regularly work with MOE schools and understand their procurement processes. As a GeBIZ-registered vendor listed on GeBIZ Mall, we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing.",
  hero: { img: "/portfolio-jobs/speech-day-sound-system_prize-presentation-school-hall.webp", alt: "Speech day sound system in Singapore: a prize presentation on a school hall stage with PixelPro LED panels, lighting and sound", pos: "50% 55%" },
  seeWorkLabel: "See our school event work",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Every Speech Heard", copy: "From the principal's address to the last prize winner's name, we plan the microphones and speakers for your hall and your programme, so every seat hears clearly." },
      { title: "We Work With Your Hall", copy: "Most school halls already have a sound system. We can connect our microphones and mixer to it and add speakers where it falls short, or bring a complete setup when it isn't enough." },
      { title: "Experienced Sound Engineers", copy: "Our engineer tests every microphone before your guests arrive, then runs the levels for the whole ceremony, from the first speech to the last performance." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Speech days and school ceremonies we've supported", showLines: true, projects: SD_PROJECTS },
  story: {
    title: "Clear speeches first, then everything around them.",
    paragraphs: [
      "A speech day is mostly people talking: the principal, the guest of honour, the emcees, then a long list of names. If the back rows can't hear, the ceremony drags. Our sound engineer sets up the mics, tests each one and runs the levels from start to end.",
      "Around the sound, we can add LED panels or a projector for your slides, lighting for the performances, and a stage with steps for the winners to walk up.",
      "Send us your programme and the hall you're using, and we'll match the setup to it.",
    ],
  },
  included: {
    title: "Complete Speech Day Sound & Technical Support",
    subtitle: "From Planning to Post-Event Dismantling",
    intro: "Every speech day is supported by our experienced crew to ensure professional installation, clear sound and a smooth ceremony.",
    items: [
      "A sound plan for your hall and programme",
      "Delivery, setup and a sound check before guests arrive",
      "A rostrum mic for the speeches",
      "Wireless handheld or headset mics for your emcees and performers",
      "Microphones for choirs, bands and instruments",
      "Connection to your hall's own sound system, where it helps",
      "A sound engineer running the levels for the whole ceremony",
      "Post-event dismantling and equipment removal",
    ],
    more: { title: "More Than Just Sound", body: "Complete your speech day with our additional services, including LED walls, projectors, staging, lighting, photography and videography." },
  },
  supportBlock: {
    title: "Reliable Technical Support Throughout Your Ceremony",
    body: "Our technical team conducts thorough equipment checks, system testing and pre-event preparations to minimise the risk of disruptions. Where on-site technical support is included, our crew remains available to monitor the systems, manage live operations and respond promptly to technical issues.",
  },
  buyers: {
    title: "Built around your kind of ceremony",
    items: [
      { tab: "Speech day", who: "Speech Days & Prize Presentations", events: "Speech and prize-giving days", copy: "Speeches from the stage, a long list of prize winners and a performance or two in between. We set up a rostrum mic, wireless mics for the emcees and the right mics for the performers.", links: [{ label: "Stage rental", href: "/services/stage-rental/" }, { label: "Rostrum rental", href: "/services/rostrum-rental/" }] },
      { tab: "Graduation", who: "Graduations", events: "School and JC graduations", copy: "A graduation needs the same things: clear speeches, every graduate's name heard as they cross the stage, and photos and video of the moment.", links: [{ label: "LED wall for graduation", href: "/events/led-wall-rental-for-graduation/" }, { label: "Event videography", href: "/services/videography/" }] },
      { tab: "Concert", who: "School Concerts & Performances", events: "Concerts and CCA showcases", copy: "Performances need more than speech mics: microphones for singers and instruments, and speakers that carry music as well as voices.", links: [{ label: "School hall sound system", href: "/events/school-hall-sound-system/" }] },
      { tab: "Outdoor", who: "Outdoor School Events", events: "Festivals and orientations", copy: "Outdoors, there's no hall system to lean on. We bring the speakers, wireless mics and generators where there's no power, as we did for a school orientation at Suntec's Fountain of Wealth.", links: [{ label: "AV rental", href: "/services/av-systems/" }] },
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to Event Execution",
    items: [
      ["Enquiry & Requirements", "Share your date, hall, number of guests and programme."],
      ["Consultation & Planning", "We recommend the microphones, speakers and screens for your hall, and check what its own system can do."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the equipment and services. Confirm your booking in accordance with the agreed payment terms."],
      ["Installation & Testing", "Our crew delivers, sets up and sound-checks every microphone before guests arrive, with a rehearsal where your programme allows."],
      ["Live Operation & Dismantling", "Our engineer runs the ceremony and manages the post-event dismantling."],
    ],
  },
  reviews: ["Chloe Lim", "Tan Hee Pheng", "Reshan Sivasamy"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rental Rates, Tailored to Your Event. At PixelPro Studios, we believe clear, professional sound should be accessible without compromising on quality or service reliability.",
    more: [
      "Our rental packages are customised according to your hall, number of microphones, performances, screens, number of rental days and technical support needs.",
      "Whether it's a speech day in your own school hall or a ceremony in a rented auditorium, we work with you to recommend a practical and cost-effective solution.",
    ],
    rows: [
      ["Hall and audience", "A school hall with a working sound system", "A large auditorium, or a hall with no usable system"],
      ["Microphones", "A rostrum mic and a couple of handhelds", "Headset and instrument mics for performances"],
      ["Screens", "Your hall's own screen or a projector", "LED panels or an LED wall"],
      ["Lighting", "Hall lighting only", "Stage lighting for the performances"],
      ["Number of rental days", "The ceremony day only", "A rehearsal day as well"],
      ["Venue access and timing", "Easy loading and an early setup slot", "No loading bay, stairs only, or a tight setup window"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the equipment, installation and technical services required.",
  },
  quote: {
    title: "Request a Speech Day Sound System Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Date and timing", "Venue or hall", "Number of rental days", "Number of guests", "Number of speeches and performances", "Does the hall have its own sound system?", "Slides on an LED wall or projector?", "Indoor or outdoor?"],
  },
  faqTitle: "Speech day sound system questions",
  faqs: [
    { q: "What do you set up for each part of the ceremony?", a: "Send us your programme and we'll match the microphones and screens to it:", list: ["Arrival: background music and your title slide on screen", "Speeches: a rostrum mic, tested on setup day", "Emcees: wireless handheld or headset mics", "Prize presentation: a mic for whoever reads the names, and the winners' names on screen if you'd like", "Performances: microphones for singers, choirs and instruments", "After the ceremony: we manage the dismantling"] },
    { q: "Can you use our school hall's own sound system?", a: "Yes. Many school halls already have speakers and a mixer. We can connect our microphones and mixer to the hall's system and add speakers where it falls short, as we did for a 49th speech and prize presentation in a language centre's auditorium. If the hall's system isn't enough for the room or the performances, we bring a complete setup." },
    { q: "How much does a speech day sound system cost?", a: "We quote per event, because the price depends on the hall, the number of microphones, the performances, screens, lighting, the number of rental days and venue access. Send us your programme and we'll reply with a setup and a quotation." },
    { q: "Can you handle the performances as well as the speeches?", a: "Yes. Performances need different microphones from speeches: headset mics for performers who move, and instrument mics for a band or orchestra. Our engineer switches between them as the programme moves on.", link: { label: "Sound system rental", href: "/services/sound-system-rental/" } },
    { q: "Can you run an indoor and an outdoor programme on the same day?", a: "Yes. For a speech and prize presentation held alongside an outdoor festival, we set up two separate systems, each with its own technician, so each programme could run to its own schedule." },
    { q: "Can you photograph or film the ceremony too?", a: "Yes. We can add a photographer or a videographer, so you have photos of every prize winner and a video of the speeches and performances.", link: { label: "Event videography", href: "/services/videography/" } },
    { q: "What if a mic fails during the ceremony?", a: "Our engineer stays on site throughout. We conduct comprehensive pre-event testing and maintain contingency procedures to minimise disruptions." },
    { q: "How far ahead should I book?", a: "At least two to four weeks for standard events. We also take urgent requests: our WhatsApp is available 24/7, or give us a call." },
    { q: "Are you registered on GeBIZ?", a: "Yes. We are a GeBIZ-registered vendor listed on GeBIZ Mall, and we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing." },
  ],
};
