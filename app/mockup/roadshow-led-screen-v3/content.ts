// MOCKUP by Rankr (8 Dec 2026). Roadshow LED screen rental in Design 2, laid out like the approved event pages (speech day, town hall).
// Plan row (Free-otion, M2): /events/roadshow-led-screen-rental/, target "roadshow led screen rental singapore".
// Facts: PixelPro's write-up "CWA Caregiving Week Website Copy" (Drive): 5.5 m x 3 m LED wall, 7 m x 4 m portable stage, rostrum,
// 4 speakers, a stage monitor, 5 wireless and 2 headset mics, most of the build overnight in a mall. Track record: Toastmasters roadshow
// in a CBD mall ("well-tuned to handle the noisy mall environment"), Clubpets pet events. Photos: PixelPro's own (Drive folders
// "CWA Caregiving Week" and "Clubpets"), none already used on a live page. No client names in the copy, as on the other event pages.
// LED types as on the live LED page: indoor P2.5 (Jovin, 16 Nov), outdoor P3.9. Sizes line from WRITING-RULES section 4.
// Left out from Abel's 9 Nov draft: partners for signage, the 13A socket rule, the live camera, IP65, drone and same-day edits.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const RS_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/roadshow-led-screen-rental_band-under-the-led-wall-in-the-atrium.webp",
    alt: "A band performing on a PixelPro stage under a 5.5 m × 3 m LED wall in a mall atrium, with the audience in front",
    tag: "Featured project · Mall atrium",
    pos: "50% 100%",
    title: "A festival in a mall atrium",
    spec: ["5.5 m × 3 m LED wall", "7 m × 4 m stage", "Sound and wireless mics"],
    line: "A community festival with performances, booths and a guest-of-honour segment. Working in a mall meant building most of the LED wall and stage overnight, so everything was tested before the event began.",
  },
  {
    img: "/portfolio-jobs/roadshow-led-screen-rental_led-wall-frame-behind-the-screen.webp",
    alt: "The back of a PixelPro LED wall in a mall atrium: panels on a free-standing frame, with flight cases behind barriers",
    tag: "Behind the screen",
    title: "The same wall, from behind",
    spec: ["Free-standing frame", "Cases kept behind barriers"],
    line: "The LED panels stand on their own frame on the atrium floor. We keep the cases they arrive in behind barriers, away from shoppers.",
    pos: "50% 70%",
  },
  {
    img: "/portfolio-jobs/event-av-planning_control-desk-beside-the-stage.webp",
    alt: "PixelPro's control desk beside the stage in a mall atrium, with the crowd seated in front of it",
    tag: "On the floor",
    title: "Running the screen from beside the stage",
    spec: ["LED wall operation", "Sound engineering"],
    line: "Our technicians ran the LED wall and the sound from a desk beside the stage and stayed on standby throughout the festival.",
  },
  {
    img: "/portfolio-jobs/roadshow-led-screen-rental_cny-photo-booth-in-a-mall.webp",
    alt: "PixelPro's photo booth at a Chinese New Year pet event in a mall, with studio lights and owners queuing with their pets",
    tag: "Chinese New Year · Photo booth",
    title: "A CNY photo booth at a mall pet event",
    spec: ["Photo booth", "Studio lights", "Festive backdrop"],
    line: "For a pet brand's Chinese New Year event in a mall, we ran a photo booth with studio lights in front of a festive backdrop. Owners queued with their pets for a photo.",
    pos: "50% 75%",
  },
  {
    img: "/portfolio-jobs/roadshow-led-screen-rental_weekend-market-in-a-mall-atrium.webp",
    alt: "A busy weekend market in a mall atrium with PixelPro speakers on stands and a photo booth among the stalls",
    tag: "Weekend market · Mall atrium",
    title: "A two-day market in a mall atrium",
    spec: ["Speakers", "Photo booth"],
    line: "A cat-themed weekend market for a pet brand. Our speakers carried the emcee across the stalls, with a photo booth set up among them.",
    pos: "50% 80%",
  },
  {
    img: "/portfolio-jobs/roadshow-led-screen-rental_live-band-outside-a-mall.webp",
    alt: "A live band on a low stage outside a mall, with PixelPro speakers, a subwoofer and a sound engineer at the side",
    tag: "Outdoors",
    title: "A live band outside a mall",
    spec: ["Low stage", "Speakers and subwoofer", "Sound engineer"],
    line: "A two-day pet event in the open air beside a mall, with a live band on the programme. Our sound engineer mixed the band from the side of the stage.",
    pos: "50% 80%",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for a roadshow LED screen (from your roadshow LED screen page).\nDate: \nVenue: \nEvent name & type: \nNumber of rental days: \nScreen size: \nIndoor or outdoor: \nStage or sound needed: Yes/No\nNeed operator on site: Yes/No"),
  eyebrow: "Roadshow LED screen · Singapore",
  h1: "Roadshow LED Screen Rental in Singapore",
  subhead: "A Screen Shoppers Stop For, Built Around Mall Hours",
  intro: "Roadshow LED screen rental for mall atriums and outdoor sites: a bright LED wall that catches people walking past, sound for your emcee, and a team that sets up and tears down within the venue's hours.",
  intro2: "Our LED wall technicians test the screen before your first visitors arrive and stay on standby throughout your roadshow, then we handle the tear-down.",
  hero: { img: "/portfolio-jobs/roadshow-led-screen-rental_mall-atrium-festival-from-above.webp", alt: "Roadshow LED screen rental in Singapore: a PixelPro LED wall and stage in a mall atrium, with a seated crowd and booths seen from the level above", pos: "50% 40%" },
  seeWorkLabel: "See our roadshow work",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Bright Enough for an Atrium", copy: "Mall atriums are full of daylight and shopfront lighting. An LED wall stays clear where a projected image washes out, and nobody casts a shadow on it walking past." },
      { title: "Built Around the Mall's Hours", copy: "Malls often only let you set up after closing. We plan the build for the window you're given, and the screen is tested before the doors open." },
      { title: "Screen, Stage and Sound Together", copy: "LED walls, staging and sound from the same team, so there's one team to liaise with, one quotation and one payment to settle." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Roadshows and mall events we've supported", showLines: true, projects: RS_PROJECTS },
  story: {
    title: "A roadshow screen has a few seconds to work.",
    paragraphs: [
      "Shoppers walk past a roadshow; they don't sit down for it. A bright screen playing your brand video catches their eye, and clear sound for your emcee or product demo gives them a reason to stop.",
      "Around the screen, we can add a stage for your emcee and games, a photo booth to draw a queue, and a photographer to capture the crowd.",
      "Send us the venue, the dates and the setup window you've been given, and we'll plan the screen around them.",
    ],
  },
  included: {
    title: "Complete Roadshow LED Screen & Technical Support",
    subtitle: "From Planning to Post-Event Dismantling",
    intro: "Every roadshow is supported by our experienced crew to ensure professional installation, a clear picture and reliable sound.",
    items: [
      "A screen size and position planned for your atrium or site",
      "Delivery and setup within the venue's access window",
      "Indoor P2.5 LED walls, or outdoor P3.9 LED walls for open-air sites",
      "Your brand videos and slides running on the screen",
      "Speakers and wireless mics for your emcee and product demos",
      "Testing before your first visitors arrive",
      "LED wall technicians on standby throughout your roadshow",
      "Post-event dismantling and equipment removal",
    ],
    more: { title: "More Than Just a Screen", body: "Complete your roadshow with our additional services, including staging, sound, photo booths, photography and videography." },
  },
  supportBlock: {
    title: "Reliable Technical Support Throughout Your Roadshow",
    body: "Our technical team conducts thorough equipment checks, system testing and pre-event preparations to minimise the risk of disruptions. Where on-site technical support is included, our crew remains available to monitor the systems, manage live operations and respond promptly to technical issues.",
  },
  buyers: {
    title: "Built around your kind of roadshow",
    items: [
      { tab: "Mall atrium", who: "Mall Roadshows", events: "Atrium roadshows and pop-ups", copy: "An atrium gives you the crowd but a tight setup window. We build the screen and stage when the mall lets us in, often overnight, and have it tested before the doors open.", links: [{ label: "LED wall rental", href: "/services/led-walls/" }] },
      { tab: "Chinese New Year", who: "CNY Roadshows", events: "Festive mall events", copy: "Planning a roadshow for Chinese New Year? Pair the screen with a stage for performances and a photo booth with a festive backdrop, as we ran for a pet brand's CNY event in a mall.", links: [{ label: "CNY event AV", href: "/events/cny-event-av/" }, { label: "Festive AV packages", href: "/promotions/festive-av-packages-singapore/" }, { label: "Planning a CNY mall roadshow", href: "/blog/cny-roadshow-led-screen/" }] },
      { tab: "Outdoor", who: "Outdoor Roadshows", events: "Plazas and open-air sites", copy: "Outside, the screen has to compete with daylight and the weather. We use outdoor P3.9 LED walls built for bright conditions, and check the site, power and weather plan before we confirm.", links: [{ label: "Sound system rental", href: "/services/sound-system-rental/" }] },
      { tab: "Brand activation", who: "Brand Activations", events: "Product demos and sampling", copy: "When the booth is about your product, the screen carries your brand video and the sound carries the demo. A photo booth with your logo on the photo layout gives visitors something to take home.", links: [{ label: "Photo booth rental", href: "/services/photo-booth-rental/" }] },
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to Event Execution",
    items: [
      ["Enquiry & Requirements", "Share your venue, dates, booth size and what happens at your roadshow."],
      ["Consultation & Planning", "We recommend the screen size, sound and stage for your space, and plan around the venue's setup window."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the equipment and services. Confirm your booking in accordance with the agreed payment terms."],
      ["Installation & Testing", "Our crew sets up within the access window and tests the screen and sound before your first visitors arrive."],
      ["Live Operation & Dismantling", "Our technicians stay on standby throughout your roadshow and manage the post-event dismantling."],
    ],
  },
  reviews: ["Candy Mak", "f eli", "Reshan Sivasamy"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rental Rates, Tailored to Your Roadshow. At PixelPro Studios, we believe a professional LED setup should be accessible without compromising on quality or service reliability.",
    more: [
      "Our rental packages are customised according to your screen size, indoor or outdoor setup, sound, staging, number of rental days and technical support needs.",
      "Whether it's a one-day pop-up or a week-long atrium roadshow, we work with you to recommend a practical and cost-effective solution.",
    ],
    rows: [
      ["Screen size", "A single screen beside your booth", "A large LED wall above a stage"],
      ["Indoor or outdoor", "An indoor mall atrium", "An outdoor site, with weather cover and power to plan"],
      ["Number of rental days", "A one-day pop-up", "A multi-day roadshow"],
      ["Sound and stage", "Background music and one mic", "An emcee, games and performances on a stage"],
      ["Add-ons", "Screen and sound only", "A photo booth, photographer or videographer"],
      ["Venue access and timing", "Easy loading and a daytime setup", "An overnight setup window, or no loading bay"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the equipment, installation and technical services required.",
  },
  quote: {
    title: "Request a Roadshow LED Screen Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Dates and opening hours", "Mall or site", "Number of rental days", "Indoor or outdoor?", "Screen size you have in mind", "Emcee, games or performances?", "Stage, photo booth or photographer?", "The setup window the venue allows"],
  },
  faqTitle: "Roadshow LED screen questions",
  faqs: [
    { q: "Is an LED screen better than a projector for a mall roadshow?", a: "In most atriums, yes. Daylight and shop lighting wash out a projected image, while an LED wall stays bright and clear, and nobody casts a shadow on it walking past. A projector can still suit a dim indoor space on a smaller budget.", link: { label: "Projector and screen rental", href: "/services/projector-rental/" } },
    { q: "What size LED screen do I need for a roadshow?", a: "Whatever size you have in mind, we can build it. Common sizes include 6 m × 4 m and 8 m × 3 m; for a festival stage in a mall atrium, we built a 5.5 m × 3 m LED wall. Book a free consultation with our team and we'll suggest a size for your space." },
    { q: "Can you set up overnight, before the mall opens?", a: "Yes. Many malls only allow setup after closing. For a festival in a mall atrium, our team completed most of the LED wall and stage installation overnight, so everything was tested before the event began." },
    { q: "Will people hear the emcee over the noise of the mall?", a: "Yes. We place and tune the speakers for the atrium, so your emcee stays clear without drowning out the shops around you. After a speaking roadshow in a CBD mall, the organisers told us their speakers had clear speech throughout." },
    { q: "Do you have LED screens for outdoor roadshows?", a: "Yes. We use outdoor P3.9 LED walls, built for bright conditions and the weather. We check the site, power and weather plan before we confirm, with LEW and PE endorsements where required, and all necessary permits handled by us, tailored to your venue." },
    { q: "How much does roadshow LED screen rental cost?", a: "We quote per roadshow, because the price depends on the screen size, indoor or outdoor, the number of rental days, sound and staging, and the setup window. Send us your dates and venue, and we'll reply with a setup and a quotation." },
    { q: "Can you add a photo booth or a photographer?", a: "Yes. A photo booth with your logo on the photo layout gives visitors a reason to stop, and a photographer or videographer gives you content for your social channels.", link: { label: "Photo booth rental", href: "/services/photo-booth-rental/" } },
    { q: "What if something goes wrong with the screen during the roadshow?", a: "Our LED wall technicians stay on standby throughout your roadshow. We conduct comprehensive pre-event testing and maintain contingency procedures to minimise disruptions." },
    { q: "How far ahead should I book?", a: "At least two to four weeks for standard events. We also take urgent requests: our WhatsApp is available 24/7, or give us a call." },
  ],
};
