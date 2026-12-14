// MOCKUP by Rankr (14 Dec 2026). School hall sound system in Design 2, laid out like the approved event pages (speech day, roadshow).
// Plan row (Free-otion, M2): /events/school-hall-sound-system/, target "school hall sound system rental". Performances, not speeches:
// speeches stay on /events/speech-day-sound-system/, so the two pages don't chase the same searcher.
// Facts: PixelPro's own write-ups (Drive): "Changi Simei Ukulele Night" (6 instrument mics, 1 wireless mic, 2 stage monitors, DI box,
// 2 projection screens; "minimising unwanted feedback") and "49th Annual Speech & Prize Presentation Ceremony" (4 headset, 4 handheld,
// 6 instrument and 1 rostrum mic = 15, tied into the house system). Track record: a junior college's concert and performances
// (Nov 2026, sound) and the filming of a concert for an arts teachers' academy (15 Aug 2026).
// Photos: PixelPro's own. Left out: IMG_7183/7184 (a student's name is on the screen). No client names, gear brands or prices.
// At go-live: link this page and the graduation page to each other, and the speech day page's "Concert" tab to this one.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const SH_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/school-hall-sound-system_band-on-a-hall-stage.webp",
    alt: "A ukulele group playing on a hall stage with PixelPro stage monitors in front of them and a speaker on each side",
    tag: "Featured project · Live music in a hall",
    title: "A stage full of ukuleles",
    spec: ["Six instrument mics", "Two stage monitors", "Two projection screens"],
    line: "A ukulele night at a community club hall, with a whole group on stage and the audience playing along. Our engineer balanced the instruments and voices and kept feedback out, and two screens put the song sheets up for everyone.",
  },
  {
    img: "/portfolio-jobs/school-hall-sound-system_mixing-from-the-seats.webp",
    alt: "PixelPro's sound engineer mixing on a tablet from the audience seats of a full hall",
    tag: "From the seats",
    title: "Mixing where the audience sits",
    spec: ["Digital mixer", "Sound engineer"],
    line: "A hall sounds different from the side of the stage. Our engineer sat among the audience with the mixer on a tablet and set the levels from there.",
    pos: "50% 60%",
  },
  {
    img: "/portfolio-jobs/school-hall-sound-system_moving-in-the-day-before.webp",
    alt: "PixelPro's crew and flight cases at the front of an empty school auditorium, the day before the event",
    tag: "School auditorium",
    title: "Moving in the day before",
    spec: ["Sound", "Stage lighting", "LED panels"],
    line: "For a language centre's prize presentation with performances, our crew moved in the day before, with time to set up and test before the rows filled up.",
  },
  {
    img: "/portfolio-jobs/school-hall-sound-system_performance-mics-before-the-guests-arrive.webp",
    alt: "PixelPro microphones on stands across a school auditorium stage, beside two upright LED panels and the rostrum",
    tag: "Same auditorium · The next morning",
    title: "Mics out before the guests",
    spec: ["Instrument mics", "Rostrum mic", "LED panels"],
    line: "The next morning, the microphones for the performances were on stage and ready while the seats were still empty.",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for a school hall sound system (from your school hall page).\nShow date: \nRehearsal date: \nSchool or venue: \nEvent name & type: \nNumber of rental days: \nNumber of guests: \nWho is performing (band, choir, dance, drama): \nUse the hall's own sound system: Yes/No/Not sure\nNeed operator on site: Yes/No"),
  eyebrow: "School hall sound system · Singapore",
  h1: "School Hall Sound System Rental in Singapore",
  subhead: "For Concerts and CCA Shows in Your Own Hall",
  intro: "School hall sound system rental with a sound engineer on site: microphones for your singers and instruments, monitors so performers can hear themselves, and speakers that carry the music to the back row.",
  intro2: "We regularly work with MOE schools and understand their procurement processes. As a GeBIZ-registered vendor listed on GeBIZ Mall, we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing.",
  hero: { img: "/portfolio-jobs/school-hall-sound-system_mics-across-a-school-auditorium-stage.webp", alt: "School hall sound system rental in Singapore: PixelPro microphones set across a school auditorium stage before the audience arrives", pos: "50% 60%" },
  seeWorkLabel: "See our hall and stage work",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Set Up for Music", copy: "One mic at the rostrum is enough for assembly. A band or choir needs more microphones, a mixer that can take them all and speakers that can handle music. We plan these from your performance list." },
      { title: "We Work With Your Hall", copy: "If your hall's own speakers are up to it, we connect our mixer and microphones to them. If they aren't, we bring a complete setup." },
      { title: "Ready for the Next Item", copy: "Send us the running order and we'll plan which microphones each item uses, so the choir isn't left waiting while the band clears the stage." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Halls and stages we've worked in", showLines: true, projects: SH_PROJECTS },
  story: {
    title: "Most school halls were built for assembly.",
    paragraphs: [
      "Hard floors and bare walls throw sound around. A band that was fine in the music room can turn muddy a few rows from the stage, and a solo singer can disappear behind the backing track.",
      "Our engineer places the speakers and microphones for your hall, then sets the levels with your performers on stage before the audience comes in. In November 2026 we supplied the sound system for a junior college's concert and performances.",
      "Send us your running order and a photo of the hall, and we'll suggest a setup.",
    ],
  },
  included: {
    title: "Complete School Hall Sound & Technical Support",
    subtitle: "From Planning to Post-Event Dismantling",
    intro: "Every show is supported by our experienced crew, from the first plan to the tear-down.",
    items: [
      "A sound plan for your hall and running order",
      "Delivery, setup and a sound check with your performers",
      "Microphones for singers, choirs and instruments",
      "Wireless handheld or headset mics for emcees and actors",
      "Stage monitors, so performers can hear themselves",
      "Backing tracks and videos played on cue",
      "A sound engineer mixing the whole show",
      "Post-event dismantling and equipment removal",
    ],
    more: { title: "More Than Just Sound", body: "Complete your show with our additional services, including stage lighting, LED walls, projectors, staging, photography and videography." },
  },
  supportBlock: {
    title: "Reliable Technical Support Throughout Your Show",
    body: "Our technical team conducts thorough equipment checks, system testing and pre-event preparations to minimise the risk of disruptions. Where on-site technical support is included, our crew remains available to monitor the systems, manage live operations and respond promptly to technical issues.",
  },
  buyers: {
    title: "Built around your kind of show",
    items: [
      { tab: "Concert", who: "School Concerts", events: "Annual and year-end concerts", copy: "A concert with many items needs different microphones for each one. We work through your running order beforehand, so every change on stage is already planned.", links: [{ label: "Stage rental", href: "/services/stage-rental/" }] },
      { tab: "CCA show", who: "CCA Performances", events: "Band, choir and dance", copy: "Bands need instrument mics, choirs need mics placed to pick up the whole group, and dancers need the music clear on stage as well as in the seats.", links: [{ label: "Sound system rental", href: "/services/sound-system-rental/" }] },
      { tab: "Drama", who: "Musicals & Drama", events: "Plays and musicals", copy: "Headset mics leave your actors' hands free. Our engineer opens each mic as its character speaks and closes it when they walk off, so nobody hears what happens backstage.", links: [{ label: "Event videography", href: "/services/videography/" }] },
      { tab: "Speech day", who: "Speech Days & Prize Presentations", events: "Mostly speeches and names", copy: "If your programme is mainly speeches and prizes with an item or two in between, our speech day page covers that setup.", links: [{ label: "Speech day sound system", href: "/events/speech-day-sound-system/" }] },
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to Event Execution",
    items: [
      ["Enquiry & Requirements", "Share your show date, hall, number of guests and running order."],
      ["Consultation & Planning", "We recommend the microphones, monitors and speakers, and check what your hall's own system can do."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the equipment and services. Confirm your booking in accordance with the agreed payment terms."],
      ["Installation & Testing", "Our crew delivers, sets up and sound-checks with your performers, with a rehearsal where your schedule allows."],
      ["Live Operation & Dismantling", "Our engineer mixes the show and manages the post-event dismantling."],
    ],
  },
  reviews: ["Chloe Lim", "Tan Hee Pheng", "Ng Sherelle"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rental Rates, Tailored to Your Event. At PixelPro Studios, we believe clear, professional sound should be accessible without compromising on quality or service reliability.",
    more: [
      "Our rental packages are customised according to your hall, performers, number of microphones, number of rental days and technical support needs.",
      "Whether it's one CCA's showcase or a concert for the whole school, we work with you to recommend a practical and cost-effective solution.",
    ],
    rows: [
      ["Hall and audience", "A hall with a working sound system", "A large auditorium, or a hall with no usable system"],
      ["Performers", "A choir or a few singers", "A full band, or a cast on headset mics"],
      ["Number of items", "One or two performances", "Many items back to back"],
      ["Lighting and screens", "Hall lighting and the hall's own screen", "Stage lighting, or LED panels beside the stage"],
      ["Number of rental days", "The show day only", "A full rehearsal day as well"],
      ["Venue access and timing", "Easy loading and an early setup slot", "No loading bay, stairs only, or a tight setup window"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the equipment, installation and technical services required.",
  },
  quote: {
    title: "Request a School Hall Sound System Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Show date and timing", "Rehearsal date", "School hall or venue", "Number of rental days", "Number of guests", "Running order, or number of items", "Singers and instruments", "Does the hall have its own sound system?"],
  },
  faqTitle: "School hall sound system questions",
  faqs: [
    { q: "What do you need from us to plan the sound?", a: "Send us what you have on WhatsApp, even if it isn't final:", list: ["The running order, with the number of performers in each item", "Which instruments will be played", "Any backing tracks or videos", "A photo of the hall, and of its sound system if it has one", "Your rehearsal and show timings"] },
    { q: "Can we use our school hall's own sound system?", a: "For assemblies and talks, often yes. Music is harder, because a band or a musical needs more microphones than many hall systems can take. We can add our mixer and microphones to your hall's speakers, as we did in a language centre's auditorium, or bring a complete setup if the hall's speakers aren't enough." },
    { q: "How many microphones will we need?", a: "It depends on who is performing. For a ukulele group in a community club hall, we used six instrument mics and one wireless mic. For a prize presentation with performances, we set up fifteen, including headset, handheld and instrument mics. Send us the running order and we'll recommend a number." },
    { q: "How do performers hear themselves on stage?", a: "Through stage monitors, which are speakers on the stage facing the performers. Our engineer sets their level during the sound check, so your singers can hear the music they're singing to." },
    { q: "How do you stop the mics from squealing?", a: "That squeal is feedback, when a microphone picks up its own speaker. We keep the speakers clear of the open mics, test every mic in the hall and set the levels before the audience comes in. Our engineer then controls them throughout the show." },
    { q: "Can you come for our rehearsal?", a: "Yes. Tell us the rehearsal date when you ask for a quotation, because an extra rental day affects the price." },
    { q: "Can you film the concert?", a: "Yes. Our videographers can film the show while our engineer runs the sound. In August 2026 we filmed a concert for an arts teachers' academy.", link: { label: "Event videography", href: "/services/videography/" } },
    { q: "How much does a school hall sound system cost?", a: "We quote per event, because the price depends on the hall, the performers, the number of microphones, lighting, the number of rental days and venue access. Send us your running order and we'll reply with a setup and a quotation." },
    { q: "What if something fails during the show?", a: "Our engineer stays on site throughout. We conduct comprehensive pre-event testing and maintain contingency procedures to minimise disruptions." },
    { q: "How far ahead should we book?", a: "At least two to four weeks for standard events. We also take urgent requests: our WhatsApp is available 24/7, or give us a call." },
    { q: "Are you registered on GeBIZ?", a: "Yes. We are a GeBIZ-registered vendor listed on GeBIZ Mall, and we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing." },
  ],
};
