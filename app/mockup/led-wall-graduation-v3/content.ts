// MOCKUP by Rankr (14 Dec 2026). LED wall rental for graduation in Design 2, laid out like the approved event pages (speech day, roadshow).
// Plan row (Free-otion, M2): /events/led-wall-rental-for-graduation/, target "led wall rental for graduation".
// Facts: PixelPro's own write-ups (Drive): "SUTD DARE Community" (7 m x 2.5 m LED wall, 2 speakers, 4 mics, photography; the client's
// review mentions the stage), "49th Annual Speech & Prize Presentation Ceremony" (four 1 m x 2 m LED panels, lighting, sound) and
// "MLEP Graduation Ceremony" (one photographer, an instant-print photo booth, NO LED wall). Track record: National School Games Opening
// Ceremony (LED wall and sound). PixelPro has no LED-wall-at-a-graduation job yet, so the page never claims one.
// LED type and sizes as on the approved roadshow page (indoor P2.5, common sizes line). Stage height as on the live stage page.
// Photos: PixelPro's own. Left out: IMG_7183/7184 (a student's name is on the screen). No client names, gear brands or prices.
// At go-live: link this page and the school hall page to each other, and the speech day page's "Graduation" tab to this one.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const GR_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/led-wall-graduation_students-on-stage-in-front-of-the-led-wall.webp",
    alt: "Students and mentors lined up on stage in front of a 7 m × 2.5 m PixelPro LED wall while our photographer takes the group photo",
    tag: "Featured project · University showcase",
    title: "A student showcase day",
    spec: ["7 m × 2.5 m LED wall", "Stage", "Sound", "Photography"],
    line: "We set up the LED wall, stage and sound for students presenting months of work, and our photographer took the group photo.",
  },
  {
    img: "/portfolio-jobs/led-wall-graduation_award-stage-with-led-panels.webp",
    alt: "Four upright PixelPro LED panels on a school auditorium stage, ready for a prize presentation",
    tag: "Prize presentation · School auditorium",
    title: "An award stage with four LED panels",
    spec: ["Four 1 m × 2 m LED panels", "Stage lighting", "Sound"],
    line: "Upright LED panels on both sides of the stage for a language centre's 49th prize presentation. The artwork on them changed with each part of the ceremony.",
  },
  {
    img: "/portfolio-jobs/led-wall-graduation_led-wall-at-a-school-sports-ceremony.webp",
    alt: "A PixelPro LED wall on the floor of a sports arena during a national school sports opening ceremony",
    tag: "Opening ceremony · Sports arena",
    title: "A ceremony the whole arena could follow",
    spec: ["LED wall", "Sound"],
    line: "The opening ceremony of a national school sports meet. Our LED wall on the arena floor told the stands which part of the programme they were watching.",
    pos: "30% 60%",
  },
  {
    img: "/portfolio-jobs/led-wall-graduation_photographer-at-a-jc-graduation.webp",
    alt: "A PixelPro photographer kneeling beside the audience at a junior college programme's graduation ceremony",
    tag: "Graduation · Junior college students",
    title: "Photographing a JC graduation",
    spec: ["Event photographer", "Photo booth with instant prints"],
    line: "For a junior college language programme's graduation, our photographer covered the ceremony and our photo booth printed photos for graduates to take home.",
    pos: "50% 20%",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for an LED wall for a graduation (from your graduation page).\nDate: \nVenue: \nSchool or organisation: \nNumber of graduates: \nNumber of guests: \nNumber of rental days: \nScreen size: \nStage or sound needed: Yes/No\nPhotographer or photo booth needed: Yes/No\nNeed operator on site: Yes/No"),
  eyebrow: "LED wall for graduation · Singapore",
  h1: "LED Wall Rental for Graduation Ceremonies in Singapore",
  subhead: "Every Graduate's Name, Seen From the Back Row",
  intro: "LED wall rental for graduation ceremonies, in your school hall or a venue you've booked: each graduate's name on screen as they walk up, your montage video bright and clear, and a technician on site to run it.",
  intro2: "We regularly work with MOE schools and understand their procurement processes. As a GeBIZ-registered vendor listed on GeBIZ Mall, we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing.",
  hero: { img: "/portfolio-jobs/led-wall-graduation_stage-led-wall-and-seated-guests.webp", alt: "LED wall rental for graduation in Singapore: a PixelPro LED wall, stage and speakers facing seated guests at a university event", pos: "74% 70%" },
  seeWorkLabel: "See our school event work",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Clear With the Lights On", copy: "Families want photos, so the hall lights usually stay on. That washes out a projected image. An LED wall stays bright." },
      { title: "Names in Step With the Walk", copy: "Send us one slide per graduate, in walking order. Our technician changes them as each name is read, and skips ahead if someone is absent." },
      { title: "Screen, Stage and Sound Together", copy: "The LED wall, the stage and the microphones come from the same team, so there's one team to liaise with, one quotation and one payment to settle." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "School and student events we've supported", showLines: true, projects: GR_PROJECTS },
  story: {
    title: "A few seconds on stage, seen from every seat.",
    paragraphs: [
      "Each graduate is on stage for only a few seconds, and their family may be sitting right at the back. An LED wall puts the name, and a photo if you have one, where everyone can see it.",
      "We can also set up a stage with steps, microphones for the speeches and the name reading, and a photographer for the handshakes. Outside the hall, a photo booth gives graduates a print to take home.",
      "Tell us the hall, the number of graduates and your programme, and we'll plan the screen around them.",
    ],
  },
  included: {
    title: "Complete Graduation LED Wall & Technical Support",
    subtitle: "From Planning to Post-Event Dismantling",
    intro: "Every graduation is supported by our experienced crew to ensure professional installation, a clear picture and a smooth ceremony.",
    items: [
      "A screen size and position planned for your hall and stage",
      "Delivery, setup and testing before families arrive",
      "An indoor P2.5 LED wall",
      "Graduates' names, photos and your montage video on screen",
      "A run-through of every slide before the ceremony",
      "Microphones for the speeches and the name reading, where required",
      "LED wall technicians on standby throughout the ceremony",
      "Post-event dismantling and equipment removal",
    ],
    more: { title: "More Than Just a Screen", body: "Complete your graduation with our additional services, including staging, sound, photography, videography and photo booths." },
  },
  supportBlock: {
    title: "Reliable Technical Support Throughout Your Ceremony",
    body: "Our technical team conducts thorough equipment checks, system testing and pre-event preparations to minimise the risk of disruptions. Where on-site technical support is included, our crew remains available to monitor the systems, manage live operations and respond promptly to technical issues.",
  },
  buyers: {
    title: "Built around your kind of graduation",
    items: [
      { tab: "School hall", who: "Primary & Secondary Schools", events: "Graduations in your own hall", copy: "We plan the LED wall around the stage, rostrum and screen your hall already has. If the hall's own sound system works well for speeches, we can leave it as it is.", links: [{ label: "Speech day sound system", href: "/events/speech-day-sound-system/" }] },
      { tab: "JC & tertiary", who: "JCs, Polytechnics & Universities", events: "Longer name lists", copy: "With more graduates and more speeches, the slides and the reader have to stay together. Our technician follows the name list from the desk, with a mic for the reader and another at the rostrum.", links: [{ label: "Photo booth rental", href: "/services/photo-booth-rental/" }] },
      { tab: "Preschool", who: "Preschools & Kindergartens", events: "Graduation concerts", copy: "A preschool graduation is often a concert too. The LED wall can show a different backdrop for each class, then switch to the names when it's time for the certificates.", links: [{ label: "Sound system rental", href: "/services/sound-system-rental/" }] },
      { tab: "Booked venue", who: "Auditoriums & Ballrooms", events: "Ceremonies outside school", copy: "A booked venue often comes with a short setup window. Tell us when you can get in and when you have to be out, and we'll plan the build and tear-down around it.", links: [{ label: "LED wall rental", href: "/services/led-walls/" }] },
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to Event Execution",
    items: [
      ["Enquiry & Requirements", "Share your date, venue, number of graduates and programme."],
      ["Consultation & Planning", "We recommend the screen size and position for your hall, with a stage and sound if you need them."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the equipment and services. Confirm your booking in accordance with the agreed payment terms."],
      ["Installation & Testing", "Our crew sets up the LED wall and runs through your slides and videos before families arrive."],
      ["Live Operation & Dismantling", "Our technicians run the screen throughout the ceremony and manage the post-event dismantling."],
    ],
  },
  reviews: ["Candy Mak", "Tan Hee Pheng", "Chloe Lim"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rental Rates, Tailored to Your Event. At PixelPro Studios, we believe a professional LED setup should be accessible without compromising on quality or service reliability.",
    more: [
      "Our rental packages are customised according to your screen size, venue, staging, sound, number of rental days and technical support needs.",
      "Whether it's one class in a school hall or a full cohort in a booked auditorium, we work with you to recommend a practical and cost-effective solution.",
    ],
    rows: [
      ["Screen size", "LED panels beside the stage", "An LED wall across the back of the stage"],
      ["Stage", "Your hall's own stage", "A stage with steps, set up for the day"],
      ["Sound", "Your hall's own system", "Microphones and speakers for the whole venue"],
      ["Photos and video", "LED wall only", "A photographer, videographer or photo booth"],
      ["Number of rental days", "The ceremony day only", "A rehearsal day as well"],
      ["Venue access and timing", "Easy loading and an early setup slot", "No loading bay, stairs only, or a tight setup window"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the equipment, installation and technical services required.",
  },
  quote: {
    title: "Request a Graduation LED Wall Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Date and timing", "School hall or venue", "Number of graduates", "Number of guests", "Number of rental days", "Screen size you have in mind", "Stage or sound needed?", "Photographer or photo booth?"],
  },
  faqTitle: "Graduation LED wall questions",
  faqs: [
    { q: "Why not just use our hall's projector?", a: "If your hall can go dark, a projector can do the job on a smaller budget. With the lights on for photos, the projected image fades, and anyone walking in front of the beam casts a shadow on it. An LED wall has neither problem.", link: { label: "Projector and screen rental", href: "/services/projector-rental/" } },
    { q: "What size LED wall do we need for a school hall?", a: "Whatever size you have in mind, we can build it. Common sizes include 6 m × 4 m and 8 m × 3 m; for a university showcase, we set up a 7 m × 2.5 m LED wall behind the stage. Book a free consultation with our team and we'll suggest a size for your hall." },
    { q: "What can we show on the LED wall?", a: "Anything you can put on a slide or in a video. A typical ceremony uses it for:", list: ["Arrival: your school crest, the title slide or class photos", "Speeches: the speaker's name and title", "Certificates: each graduate's name, with a photo if you have one", "Montage: your video of the school years", "Performances: a backdrop for each item", "Group photos: the class name and the year behind everyone"] },
    { q: "How do you keep the names in step with the graduates?", a: "Send us one slide per graduate, in the order they walk up. We run through all of them on the LED wall before the ceremony, so there's still time to fix a wrong spelling or a missing photo. During the ceremony, our technician changes the slide as each name is read." },
    { q: "Can the LED wall go on our hall's stage?", a: "In most halls, yes. The panels stand on their own frame, so nothing is fixed to your walls. We check the stage width, the way in and the power supply before we confirm." },
    { q: "Can you provide the stage and steps too?", a: "Yes. Our stage height is adjustable from 60 cm to 100 cm and comes with steps, so graduates can walk up and down safely.", link: { label: "Stage rental", href: "/services/stage-rental/" } },
    { q: "Can you photograph the graduation as well?", a: "Yes. We photographed a junior college language programme's graduation and ran a photo booth with instant prints alongside it. A videographer can film the ceremony too.", link: { label: "Photo booth rental", href: "/services/photo-booth-rental/" } },
    { q: "How much does an LED wall for a graduation cost?", a: "We quote per event, because the price depends on the screen size, the venue, staging, sound, the number of rental days and venue access. Send us your date and hall, and we'll reply with a setup and a quotation." },
    { q: "What if the screen has a problem during the ceremony?", a: "Our LED wall technicians are on standby throughout the ceremony. We conduct comprehensive pre-event testing and maintain contingency procedures to minimise disruptions." },
    { q: "How far ahead should we book?", a: "At least two to four weeks for standard events. We also take urgent requests: our WhatsApp is available 24/7, or give us a call." },
    { q: "Are you registered on GeBIZ?", a: "Yes. We are a GeBIZ-registered vendor listed on GeBIZ Mall, and we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing." },
  ],
};
