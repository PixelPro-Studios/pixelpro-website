// Entertainment and talent in Design 2, live since 21 Dec 2026. Route: app/services/talent.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const TL_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/talent_band-on-a-mall-stage.webp",
    alt: "A band performing on a PixelPro stage in front of an LED wall in a mall atrium, with a seated audience",
    tag: "Live band · Mall atrium",
    title: "A lunchtime band in a mall",
    spec: ["Stage", "Sound system", "5.5 m × 3 m LED wall"],
    line: "A band played the lunchtime slot at a community festival in a mall. We supplied the stage, the sound and the LED wall behind them.",
  },
  {
    img: "/portfolio-jobs/talent_two-guitarists-on-a-small-stage.webp",
    alt: "Two guitarists on a low stage at a record show, with PixelPro speakers, stage monitors and flight cases around them",
    tag: "Live music · Convention centre",
    title: "Live sets at a record show",
    spec: ["Speakers and stage monitors", "Wireless mics", "Sound engineer"],
    line: "Live sets at a vinyl record show. We provided the speakers, three stage monitors, the microphones and the mixer, and our sound engineer mixed each act.",
  },
  {
    img: "/portfolio-av-stage/pixelpro-studios-stage-productions-singapore-6.jpg",
    alt: "A Chinese orchestra performing on a low stage at a conference evening, with stage monitors at the front",
    tag: "Chinese orchestra · Conference",
    title: "A Chinese orchestra at a conference",
    spec: ["Stage monitors", "Low stage"],
    line: "Guzheng, pipa and yangqin at a conference evening. Quiet instruments like these need their own microphones, or guests at the back won't hear them.",
  },
  {
    img: "/portfolio-av-audio/pixelpro-studios-sound-system-rental-singapore-6.jpg",
    pos: "50% 0%",
    low: true,
    alt: "A host with a handheld mic and a clipboard opening an event at a medical school",
    tag: "Host · University",
    title: "A host opening a medical school event",
    spec: ["Handheld mic", "Slides on screen"],
    line: "The host opens a fireside chat at a medical school. Our team ran the microphones, the slides and the sound.",
  },
  {
    img: "/portfolio-jobs/roadshow-led-screen-rental_live-band-outside-a-mall.webp",
    pos: "40% 40%",
    low: true,
    alt: "A live band on a low stage outside a mall, with PixelPro speakers, a subwoofer and a sound engineer at the side",
    tag: "Live band · Outdoors",
    title: "An outdoor set beside a mall",
    spec: ["Low stage", "Speakers and subwoofer", "Sound engineer"],
    line: "A live band at a two-day pet event in the open air. Our sound engineer mixed from the side of the stage.",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for entertainment (from your emcee and live band page).\nDate: \nVenue: \nEvent name & type: \nNumber of guests: \nWhat you need (emcee, DJ, live band, cultural performers): \nLanguage(s): \nLength of the performance: \nSound and stage needed: Yes/No\nIndoor or outdoor: "),
  eyebrow: "Emcees, DJs & live bands · Singapore",
  h1: "Event Emcees, DJs & Live Bands in Singapore",
  subhead: "Elevating Events with Confidence and Professionalism",
  intro: "We arrange emcees, DJs, live bands and cultural performers for dinner and dances and other events in Singapore, matched to your programme, your guests and the languages they speak.",
  intro2: "Our AV team plans the sound, stage and cues around each act, so your performers can focus on the show.",
  hero: { img: "/portfolio-jobs/talent_dj-and-the-national-day-crowd.webp", alt: "Emcees, DJs and live bands for events in Singapore: a DJ playing to the National Day 2026 crowd at Marina Barrage on PixelPro's sound system", pos: "55% 60%" },
  seeWorkLabel: "See performances we've supported",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Matched to Your Crowd", copy: "A town hall needs a different host from a mall roadshow. Tell us the mood, the guests and the language, and we'll suggest performers who suit them." },
      { title: "Sound Planned for Each Act", copy: "One emcee needs a microphone. A five-piece band needs instrument mics, stage monitors and time to sound-check. We plan for the act you've booked." },
      { title: "Everyone on the Same Cues", copy: "The emcee, the music and the screen follow one run sheet, so the walk-up song starts when the winner's name is called." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Performances we've supported", showLines: true, projects: TL_PROJECTS },
  story: {
    title: "The right act, at the right point in the night.",
    paragraphs: [
      "A good emcee keeps the programme on time and still makes room for the laughs. For corporate events, that means a clear and professional host. For activations and community events, you'll want someone who can pull a crowd in.",
      "Music does a different job at each stage of an event. An acoustic duo or a guzheng player suits the hour when guests are arriving and talking. A DJ or a full band works better once dinner is cleared and people are ready to move.",
      "Tell us how you'd like the evening to feel, and we'll suggest where the entertainment should go in your run sheet.",
    ],
  },
  included: {
    title: "Entertainment We Arrange",
    subtitle: "From the Shortlist to the Sound Check",
    items: [
      "Emcees for corporate events and dinner and dances",
      "Bilingual and multilingual hosts",
      "DJs for parties, activations and mall events",
      "Live bands and acoustic groups",
      "Chinese orchestra ensembles",
      "Cultural performers for festive or themed events",
      "Speciality performers for launches and crowd engagement",
      "Vocalists and solo instrumentalists",
      "Sound checks, stage requirements and cue planning",
    ],
    more: { title: "More Than the Performers", body: "The stage, sound system, lighting and LED wall can go on the same quotation, set up and run by our crew." },
  },
  supportBlock: {
    title: "Reliable Technical Support Throughout the Show",
    body: "Our sound engineer runs the sound check with your performers before guests arrive and mixes the show live. Where on-site technical support is included, our crew remains available to monitor the systems, manage live operations and respond promptly to technical issues.",
  },
  buyers: {
    title: "Built around your kind of event",
    items: [
      { tab: "Corporate", who: "Dinner & Dances and Company Events", events: "D&Ds, award nights, town halls", copy: "An emcee to carry the awards, the games and the lucky draw, with a band or DJ once the formal part is over.", links: [{ label: "Dinner and dance AV", href: "/events/dinner-and-dance-av/" }] },
      { tab: "Festive", who: "Festive Celebrations", events: "Chinese New Year and themed events", copy: "A Chinese orchestra ensemble, cultural performers and a bilingual host for your festive lunch or dinner.", links: [{ label: "CNY event AV", href: "/events/cny-event-av/" }] },
      { tab: "Roadshows", who: "Roadshows & Mall Activations", events: "Mall atriums and launches", copy: "A host who can stop passers-by and a DJ to keep the space lively, with speakers sized for the atrium.", links: [{ label: "Roadshow LED screen rental", href: "/events/roadshow-led-screen-rental/" }] },
      { tab: "Community", who: "Public & Community Events", events: "National Day, festivals", copy: "DJs, bands and hosts for festivals and public celebrations. At the National Day 2026 celebrations at Marina Barrage, a DJ played before and after the parade livestream.", links: [{ label: "NDP 2026 at Marina Barrage", href: "/blog/ndp-2026-marina-barrage-live-screening/" }] },
    ],
  },
  compare: {
    title: "Emcee, DJ or Live Band?",
    paragraphs: ["Many events need an emcee plus one kind of music. If your budget covers only one, start with the emcee: a programme without a host is harder to hold together than one without a band."],
    points: [
      ["An emcee", "For a programme with speeches, awards, games or a lucky draw. Needs one or two wireless mics."],
      ["A DJ", "For arrival music, walk-up songs and a dance floor. Takes little stage space and can play for longer stretches."],
      ["A live band", "For a set guests will stop and watch. Needs a stage, instrument mics, stage monitors and a sound check."],
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to Showtime",
    items: [
      ["Enquiry & Requirements", "Share your date, venue, guest count, languages and the mood you're after."],
      ["Consultation & Planning", "We suggest performers who suit your event, and where they fit in your programme."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the performers, sound and stage. Confirm your booking in accordance with the agreed payment terms."],
      ["Setup & Sound Check", "Our crew sets up the sound and stage, and each act does a sound check before guests arrive."],
      ["Showtime & Dismantling", "We run the sound and cues through the show, and manage the post-event dismantling."],
    ],
  },
  reviews: ["Candy Mak", "Jasmine Chye", "Reshan Sivasamy"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rates, Tailored to Your Event. At PixelPro Studios, we believe good entertainment should be accessible without compromising on quality or service reliability.",
    more: [
      "Our quotations are customised according to the performers you choose, how long they perform, and the sound and stage they need.",
      "Tell us your budget and we'll suggest an act that fits it.",
    ],
    rows: [
      ["Type of act", "One emcee or a solo musician", "A full band or a larger ensemble"],
      ["Length of performance", "One short set", "Several sets, or a full evening"],
      ["Languages", "One language", "A bilingual or multilingual host"],
      ["Sound and stage", "A venue with its own stage and sound", "A stage, sound system and engineer from us"],
      ["Date", "A quieter week", "Festive periods and year-end weekends"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the performers, equipment and on-site support.",
  },
  quote: {
    title: "Request an Entertainment Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Date and timing", "Venue", "Type of event", "Number of guests", "Emcee, DJ, band or performers?", "Language(s)", "Length of the performance", "Sound and stage needed?"],
  },
  faqTitle: "Emcee, DJ and live band questions",
  faqs: [
    { q: "Can you arrange an emcee for our event?", a: "Yes. We arrange emcees for corporate events, dinners, roadshows and community programmes. Send us your run sheet and the languages your guests speak, and we'll suggest hosts who suit it." },
    { q: "What does an emcee do at a dinner and dance?", a: "The emcee opens the night, introduces the speakers and runs the awards, the games and the lucky draw. They also watch the time, so the programme fits around the courses, and hand over to the band or DJ once the formal part is over." },
    { q: "Do you have bilingual emcees?", a: "We arrange bilingual and multilingual hosts. Tell us which languages you need, and which parts of the programme need both." },
    { q: "Can you arrange a live band?", a: "Yes, from solo musicians and acoustic groups to full bands. We also plan the stage, instrument mics and stage monitors the band needs, and run a sound check before guests arrive.", link: { label: "Sound system rental", href: "/services/sound-system-rental/" } },
    { q: "Do you supply the sound system for the DJ or band?", a: "Yes. We can set up the speakers, mixer, microphones and stage monitors, with a sound engineer mixing the show." },
    { q: "We've already booked our own performers. Can you do the sound?", a: "Yes. Send us the band's equipment and input list, and we'll plan the microphones, monitors and sound check around it.", link: { label: "Sound system rental", href: "/services/sound-system-rental/" } },
    { q: "How much does it cost to hire an emcee or live band?", a: "We quote per event, because the price depends on the performers, how long they perform, and the sound and stage they need. Send us your date and programme for a quotation." },
    { q: "How far ahead should I book?", a: "At least two to four weeks for standard events. Popular dates around Chinese New Year and year-end fill up earlier, so let us know once your date is set." },
    { q: "Are you registered on GeBIZ?", a: "Yes. We are a GeBIZ-registered vendor listed on GeBIZ Mall, and we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing." },
  ],
};
