// Photo booth for corporate events in Design 2, live since 21 Dec 2026. Route: app/events/photo-booth-for-corporate-events.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const PC_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/roadshow-led-screen-rental_cny-photo-booth-in-a-mall.webp",
    alt: "PixelPro's photo booth at a brand's Chinese New Year event in a mall, with studio lights and guests queuing",
    tag: "Brand event · Mall",
    title: "A brand's CNY event in a mall",
    spec: ["Photo booth", "Studio lights", "Festive backdrop"],
    line: "A pet brand's Chinese New Year event. We ran the booth in front of a festive backdrop, and owners queued with their pets for a photo.",
    pos: "50% 75%",
  },
  {
    img: "/portfolio-jobs/photo-booth-corporate_themed-set-at-a-pet-brand-market.webp",
    alt: "PixelPro's camera and studio lights in front of a market-themed set, with two guests posing with their dogs",
    tag: "Brand event · Themed set",
    title: "A village market photo set",
    spec: ["Photo booth", "Studio lights"],
    line: "Another event for a pet brand, this time with a market theme. We set up our camera and lights in front of the set, and the dogs got their own spot in the photo.",
    pos: "50% 60%",
  },
  {
    img: "/portfolio-jobs/photo-booth-corporate_guests-at-the-booth-with-a-live-preview.webp",
    pos: "40% 22%",
    low: true,
    alt: "Four guests posing at a PixelPro photo booth, with their photo on the laptop beside the camera",
    tag: "Founders' party",
    title: "A party for a university's founders",
    spec: ["Instant prints", "Customised backdrop", "2 hours"],
    line: "Guests at a party for a university's student founders. Their photo came up on the laptop as soon as it was taken, and the print followed.",
  },
  {
    img: "/portfolio-jobs/photo-booth-rental_crew-running-the-booth-at-a-beach-party.webp",
    alt: "PixelPro crew running a photo booth, with the camera, laptop and printer on a flight case beside the backdrop",
    tag: "Run by our crew",
    title: "Someone always at the booth",
    spec: ["Crew on site", "Printer on site"],
    line: "Our crew takes the photos, checks each print and keeps the queue moving, so nobody from your team has to stand there.",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for a photo booth at our company event (from your corporate photo booth page).\nDate: \nVenue: \nEvent name & type: \nNumber of guests: \nHours of photo booth service: \nLogo and event branding on the prints: Yes/No\nBackdrop theme: \nIndoor or outdoor: \nAdd a photographer or LED wall: Yes/No"),
  eyebrow: "Corporate photo booth · Singapore",
  h1: "Photo Booth for Corporate Events in Singapore",
  subhead: "Your Logo on Every Print Your Guests Take Home",
  intro: "A photo booth for corporate events in Singapore, from dinner and dances to product launches. We design the print with your logo and event branding, and our crew runs the booth.",
  intro2: "Our packages start with two hours of service, with more hours if your event needs them.",
  hero: { img: "/portfolio-jobs/photo-booth-corporate_booth-ready-before-guests-arrive.webp", alt: "Photo booth for corporate events in Singapore: PixelPro's booth set up with a backdrop, studio lights, camera and printer before guests arrive", pos: "50% 50%" },
  seeWorkLabel: "See our photo booths",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Branded for Your Company", copy: "Your logo, event name and colours go on the photo layout, and the backdrop can follow your theme." },
      { title: "Fitted Around Your Programme", copy: "Nobody should be at the booth while the CEO is speaking. We plan the opening hours around your speeches, dinner and lucky draw." },
      { title: "Run by Our Crew", copy: "Our crew sets up, tests and runs the booth for the whole session, and helps guests who aren't sure where to stand." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Photo booths we've run", showLines: true, projects: PC_PROJECTS },
  story: {
    title: "A small print that stays on the desk.",
    paragraphs: [
      "Most door gifts are forgotten by Monday. A printed photo with colleagues tends to stay up on the desk, with your event's name along the bottom.",
      "The booth is also useful during the event. It gives early arrivals something to do, and it gets people from different departments standing next to each other.",
      "Tell us how many guests you expect. For a big dinner, we'll suggest more hours so the queue stays short.",
    ],
  },
  included: {
    title: "Corporate Photo Booth & On-Site Support",
    subtitle: "From the Print Design to the Last Photo",
    items: [
      "An instant-print photo booth",
      "A photo layout designed with your logo and event branding",
      "A backdrop to match your event theme",
      "Studio lighting for the booth",
      "Delivery, setup and testing before guests arrive",
      "A crew member running the booth for the whole session",
      "Extra hours, when your event needs them",
      "An AI photo booth, on request",
      "Post-event dismantling and equipment removal",
    ],
    more: { title: "Add a Photographer", body: "The booth covers the posed photos. An event photographer covers the speeches, the awards and everything else in the room." },
  },
  supportBlock: {
    title: "Reliable Support Throughout Your Event",
    body: "Our crew sets up and tests the booth before your guests arrive, and stays with it for the whole session. If your programme changes on the day, let the crew member at the booth know.",
  },
  buyers: {
    title: "Built around your kind of event",
    items: [
      { tab: "D&D", who: "Dinner & Dances", events: "Annual dinners, themed nights", copy: "People dress up for a D&D and want a photo of it. Set the booth near the entrance, with a backdrop that follows your theme.", links: [{ label: "Dinner and dance AV", href: "/events/dinner-and-dance-av/" }] },
      { tab: "Launches", who: "Product Launches & Roadshows", events: "Launches, brand activations", copy: "A photo at your booth gives visitors a reason to stop, and every print leaves with your brand on it.", links: [{ label: "Roadshow LED screen rental", href: "/events/roadshow-led-screen-rental/" }] },
      { tab: "Conferences", who: "Conferences & Seminars", events: "Registration and networking", copy: "Open it during registration, tea breaks and networking, when delegates have time to spare. We close it while sessions are on.", links: [{ label: "Event photography", href: "/services/photography/" }] },
      { tab: "Festive", who: "Festive & Family Events", events: "Chinese New Year, family days", copy: "A festive backdrop for your Chinese New Year lunch, or a booth that staff can bring their children to on family day.", links: [{ label: "CNY event AV", href: "/events/cny-event-av/" }] },
    ],
  },
  compare: {
    title: "When Should the Booth Be Open?",
    paragraphs: ["Two hours is enough for many company events, if they're the right two hours. These are the times when guests are free to walk over."],
    points: [
      ["While guests arrive", "People come in small groups and there's time to fill before the first speech."],
      ["Between courses and segments", "A short break in the programme is enough for a table to go together."],
      ["After the formal programme", "Jackets are off, the lucky draw is over and the group photos get bigger."],
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to the Last Print",
    items: [
      ["Enquiry & Requirements", "Share your date, venue, number of guests and programme."],
      ["Consultation & Planning", "We plan the booth's hours and location, the backdrop and the print design."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the booth, backdrop and hours. Confirm your booking in accordance with the agreed payment terms."],
      ["Setup & Testing", "Our crew sets up the booth and tests it before guests arrive."],
      ["Live Operation & Dismantling", "We run the booth for the whole session and manage the post-event dismantling."],
    ],
  },
  reviews: ["Jasmine Chye", "f eli", "Candy Mak"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rates, Tailored to Your Event. At PixelPro Studios, we believe a branded photo booth should be accessible without compromising on quality or service reliability.",
    more: [
      "Our photo booth packages are customised according to the hours of service, the backdrop, the type of booth and any add-ons.",
    ],
    rows: [
      ["Hours of service", "Two hours", "A full evening, or several days"],
      ["Backdrop", "A standard backdrop", "A backdrop customised to your theme"],
      ["Booth type", "Instant-print photo booth", "An AI photo booth"],
      ["Add-ons", "Photo booth only", "A photographer, videographer or LED wall"],
      ["Venue access and timing", "Easy loading and setup time", "No loading bay, stairs only, or a tight setup window"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the booth, backdrop, hours and on-site support.",
  },
  quote: {
    title: "Request a Corporate Photo Booth Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Date and timing", "Venue", "Number of guests", "Hours of photo booth service", "Logo and event branding", "Backdrop theme", "Draft programme", "Photographer or LED wall?"],
  },
  faqTitle: "Corporate photo booth questions",
  faqs: [
    { q: "Can the prints carry our company logo?", a: "Yes. We design the photo layout with your logo and event branding, so every print guests take home carries your event." },
    { q: "How many hours should we book?", a: "Our packages start with two hours, and you can add more. For a D&D, the arrival hour and the time after dinner are usually the busiest. Tell us your guest count and we'll suggest how long to run it." },
    { q: "Can the backdrop match our theme?", a: "Yes. We can customise the backdrop for your event. Share your theme or key visual when you enquire." },
    { q: "Do you have an AI photo booth?", a: "Yes, on request. Tell us about your event and we'll recommend whether an AI photo booth or our instant-print booth suits it better." },
    { q: "Where should we put the booth?", a: "Near the entrance or the reception area works for most dinners, because guests pass it on their way in. Keep it away from the stage, so the queue doesn't block anyone's view." },
    { q: "Can you provide the photographer, stage and LED wall too?", a: "Yes. We can add an event photographer, an LED wall, a stage and sound to the same quotation.", link: { label: "Dinner and dance AV", href: "/events/dinner-and-dance-av/" } },
    { q: "Do you also do photo booths for graduations and parties?", a: "Yes. Our main photo booth page has more on school events, parties and public celebrations.", link: { label: "Photo booth rental", href: "/services/photo-booth-rental/" } },
    { q: "How much does a corporate photo booth cost?", a: "We quote per event, because the price depends on the hours, the backdrop and the type of booth. Send us your date and programme for a quotation." },
    { q: "How far ahead should I book?", a: "At least two to four weeks for standard events, so there's time to design the print and the backdrop. We also take urgent requests: our WhatsApp is available 24/7, or give us a call." },
  ],
};
