// Live since 8 Dec 2026 (Jovin approved all three pages, 7 Dec 11:30 PM).
// MOCKUP by Rankr (7 Dec 2026). Photo booth rental, a new service page in Design 2, laid out like the approved service pages.
// Plan row (Free-otion, M2 "Photo booth rental"): instant prints guests take home, custom layouts with the logo and event branding,
// AI photo booth on request, MOE school events, add a photographer and an LED wall. Don't say: 360 photo booths.
// Facts from PixelPro's own write-ups in the Drive: MLEP-JC graduation at The Pod, National Library (instant-print booth, 3 hours,
// unlimited prints, on-site setup and operation, plus an event photographer and edited photos), SUTD DIVE beach party (instant booth,
// customised event backdrop, 2 hours, with the LED wall and sound) and PUB's National Day at Marina Barrage (complimentary booth for
// the public). Photos: the MLEP folder Jovin sent on 7 Dec, 6:11 PM, and the SUTD Dive Party folder (Jovin, 7 Dec 11:49 PM). Its
// backdrop is a silver glitter print, so the copy says "customised event backdrop" (the write-up's words), not "made to the theme".
// Clients not named, as on the other pages.
// Left out until PixelPro confirms (Month 1 report, ask 2): props, digital copies or QR sharing, print sizes.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const PB_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/photo-booth-rental_graduation-group-at-the-gold-backdrop.webp",
    alt: "A class of junior college graduates and their teachers posing at PixelPro's gold photo booth backdrop between two studio lights",
    tag: "Featured project · Graduation ceremony",
    title: "A junior college graduation, with a print for everyone",
    spec: ["Instant-print photo booth", "Backdrop", "Studio lights", "Unlimited prints"],
    line: "A junior college graduation ceremony at The Pod in the National Library Building. We ran an instant-print photo booth for three hours with unlimited prints, so graduates, teachers and guests each took a keepsake home.",
  },
  {
    img: "/portfolio-jobs/photo-booth-rental_founders-posing-at-a-beach-party.webp",
    alt: "Student founders in party glasses posing with an inflatable shark at PixelPro's photo booth, the booth camera in front of them",
    tag: "Beach party",
    title: "A university beach party for student founders",
    spec: ["Instant photo booth", "Customised backdrop", "2 hours"],
    line: "A beach-themed party for a university's student founders. We ran an instant photo booth with a customised backdrop for two hours, next to our LED wall and sound.",
    pos: "50% 100%",
  },
  {
    img: "/portfolio-jobs/photo-booth-rental_four-graduates-at-the-backdrop.webp",
    alt: "Four graduates in red blazers posing together at the gold photo booth backdrop",
    tag: "Group photos",
    title: "From best friends to the whole class",
    spec: ["Group shots"],
    line: "Small groups or a whole class with their teachers: the backdrop took everyone in one shot, lit from both sides.",
  },
  {
    img: "/portfolio-jobs/photo-booth-rental_graduates-at-the-booth-screen.webp",
    alt: "Two graduates laughing beside the photo booth's camera and screen",
    tag: "On the day",
    title: "Graduates at the booth",
    spec: ["Camera and screen", "Instant prints"],
    line: "Between takes at the graduation. The booth's camera and screen sat beside the backdrop, and each print came out on the spot.",
  },
  {
    img: "/portfolio-jobs/photo-booth-rental_photographer-covering-the-ceremony.webp",
    alt: "A PixelPro photographer kneeling in the aisle to photograph a speaker at a graduation ceremony",
    tag: "Add a photographer",
    title: "A photographer for the ceremony",
    spec: ["Event photographer", "Edited photos"],
    line: "At the same graduation, our photographer covered the speeches and the ceremony while the booth ran, and the edited photos went to the organisers after the event.",
  },
  {
    img: "/portfolio-jobs/photo-booth-rental_crew-running-the-booth-at-a-beach-party.webp",
    alt: "PixelPro crew running the photo booth at a university party, with the printer and laptop on a flight case beside the backdrop and two studio lights",
    tag: "Run by our crew",
    title: "Our crew on the booth",
    spec: ["Crew on site", "Printer on site"],
    line: "At the beach party, our crew ran the booth from start to finish, with the camera, laptop and printer beside the backdrop so each print came out on the spot.",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for photo booth rental (from your photo booth page).\nDate: \nVenue: \nEvent name & type: \nNumber of guests: \nHours of photo booth service: \nLogo or event branding on the prints: Yes/No\nBackdrop theme: \nIndoor or outdoor: \nAdd a photographer or LED wall: Yes/No"),
  eyebrow: "Photo booth rental · Singapore",
  h1: "Photo Booth Rental in Singapore",
  subhead: "Instant Prints Your Guests Take Home",
  intro: "Photo booth rental in Singapore with instant prints your guests take home, a photo layout with your logo and event branding, and our crew running the booth from setup to the last print.",
  intro2: "For graduations, company dinners, parties and public events, with a photographer, videographer or LED wall from the same team if you need them.",
  hero: { img: "/portfolio-jobs/photo-booth-rental_instant-print-booth-at-a-graduation.webp", alt: "Photo booth rental in Singapore: PixelPro's photo booth with a gold backdrop and studio lights at a junior college graduation", pos: "60% 55%" },
  seeWorkLabel: "See our photo booth work",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Prints Guests Take Home", copy: "Every guest leaves with a printed photo from your event, printed on the spot while the celebration is still going." },
      { title: "Your Branding on Every Print", copy: "We design the photo layout with your logo and event branding, so every print guests take home carries your event." },
      { title: "Run by Our Crew", copy: "Our crew sets up the booth, tests it before guests arrive and runs it for the whole session, so your team can enjoy the event." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Photo booths we've run", showLines: true, projects: PB_PROJECTS },
  story: {
    title: "Fun for your guests, and a photo they keep.",
    paragraphs: [
      "A photo booth gives guests something to do between the formal parts of your event, and a print to take home when it ends. At a graduation, it's where friends line up for one last photo in uniform.",
      "We bring the booth, the lights and a backdrop to match your theme, design the print layout with your logo and event branding, and run it for the hours you book. For a university beach party, we set up a customised event backdrop.",
      "Tell us the date, the venue and how many guests you expect, and we'll suggest how long to run the booth.",
    ],
  },
  included: {
    title: "Photo Booth Rental & On-Site Support",
    subtitle: "From Setup to the Last Print",
    items: [
      "An instant-print photo booth",
      "Prints your guests take home",
      "A photo layout with your logo and event branding",
      "A backdrop to match your event theme",
      "Lighting for the booth",
      "Delivery, setup and testing before guests arrive",
      "A crew member running the booth for the whole session",
      "An AI photo booth, on request",
      "Post-event dismantling and equipment removal",
    ],
    more: { title: "More Than a Photo Booth", body: "Complete your event with our photography, videography, LED walls and sound systems, all from the same team." },
  },
  supportBlock: {
    title: "Reliable Support Throughout Your Event",
    body: "Our crew sets up and tests the booth before your guests arrive, and stays with it for the whole session to guide guests and keep the prints coming.",
  },
  buyers: {
    title: "Built around your kind of event",
    items: [
      { tab: "Schools", who: "Graduations & School Events", events: "Graduations and school celebrations", copy: "A print for every graduate, and a photographer for the ceremony if you'd like both. We regularly work with MOE schools and understand their procurement processes.", links: [{ label: "Event photography", href: "/services/photography/" }] },
      { tab: "Corporate", who: "Company Events & Dinners", events: "D&Ds, annual dinners and launches", copy: "Your logo and event branding on every print, so guests take your event home. Pair it with the stage, LED wall and sound for the night.", links: [{ label: "Dinner and dance AV", href: "/events/dinner-and-dance-av/" }] },
      { tab: "Parties", who: "Parties & Celebrations", events: "Themed parties and alumni nights", copy: "A customised backdrop for your event, as at a university beach party where we also ran the LED wall and the sound.", links: [{ label: "LED wall rental", href: "/services/led-walls/" }] },
      { tab: "Public", who: "Public & Community Events", events: "National Day and festivals", copy: "A photo booth for the public, as at the National Day celebrations at Marina Barrage, where we also ran the LED wall and sound for the parade screening.", links: [{ label: "NDP 2026 at Marina Barrage", href: "/blog/ndp-2026-marina-barrage-live-screening/" }] },
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to the Last Print",
    items: [
      ["Enquiry & Requirements", "Share your date, venue, number of guests and the hours you'd like the booth."],
      ["Consultation & Planning", "We plan the booth's spot, the backdrop and the print layout with your logo and event branding."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the booth, backdrop and hours. Confirm your booking in accordance with the agreed payment terms."],
      ["Setup & Testing", "Our crew delivers and sets up the booth, then tests it before your guests arrive."],
      ["Live Operation & Dismantling", "We run the booth for the whole session and manage the post-event dismantling."],
    ],
  },
  reviews: ["Tan Hee Pheng", "Jasmine Chye", "f eli"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rates, Tailored to Your Event. At PixelPro Studios, we believe a photo booth should be accessible without compromising on quality or service reliability.",
    more: [
      "Our photo booth packages are customised according to the hours of service, the backdrop, the type of booth and any add-ons such as a photographer or an LED wall.",
      "Whether it's a two-hour party or a full graduation ceremony, we work with you to recommend a practical and cost-effective solution.",
    ],
    rows: [
      ["Hours of service", "Two hours", "A longer session, or several days"],
      ["Backdrop", "A standard backdrop", "A backdrop customised to your theme"],
      ["Booth type", "Instant-print photo booth", "An AI photo booth"],
      ["Add-ons", "Photo booth only", "Adding a photographer, videographer or an LED wall"],
      ["Venue access and timing", "Easy loading and setup time", "No loading bay, stairs only, or a tight setup window"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the booth, backdrop, hours and on-site support.",
  },
  quote: {
    title: "Request a Photo Booth Rental Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Date and timing", "Venue", "Number of guests", "Hours of photo booth service", "Logo or event branding for the prints?", "Backdrop theme?", "Indoor or outdoor?", "Add a photographer or LED wall?"],
  },
  faqTitle: "Photo booth rental questions",
  faqs: [
    { q: "What comes with your photo booth rental?", a: "Our photo booth rental includes:", list: ["An instant-print photo booth", "Prints your guests take home", "A photo layout with your logo and event branding", "A backdrop to match your theme", "Setup, testing and a crew member running the booth", "Dismantling after the event"] },
    { q: "Can the prints carry our logo and event branding?", a: "Yes. We design the photo layout with your logo and event branding, so every print guests take home carries your event." },
    { q: "Do you have an AI photo booth?", a: "Yes, on request. Tell us about your event and we'll recommend whether an AI photo booth or our instant-print booth suits it better." },
    { q: "How long can we have the photo booth?", a: "As long as your event needs. We've run it for two hours at a university party and three hours at a graduation ceremony. The hours of service are part of your quotation." },
    { q: "Can you set up a photo booth for a school graduation?", a: "Yes. At a junior college graduation at the National Library, we ran an instant-print photo booth with unlimited prints alongside our event photographer. We regularly work with MOE schools and understand their procurement processes. As a GeBIZ-registered vendor listed on GeBIZ Mall, we support purchases through GeBIZ and SAP Ariba, as well as e-invoicing." },
    { q: "Can you add a photographer, an LED wall or sound?", a: "Yes, from the same team. At a graduation, our photographer covered the ceremony while the booth ran. At a university beach party, we ran the photo booth with an LED wall and the sound system.", link: { label: "Event photography", href: "/services/photography/" } },
    { q: "Can you customise the backdrop for our event?", a: "Yes. For a university beach party, we set up the photo booth with a customised event backdrop." },
    { q: "Do you handle setup and dismantling?", a: "Yes. Our crew delivers and sets up the booth, tests it before your guests arrive, runs it during your event and manages the dismantling after." },
  ],
};
