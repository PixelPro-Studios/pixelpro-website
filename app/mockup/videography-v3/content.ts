// Live since 8 Dec 2026 (Jovin approved all three pages, 7 Dec 11:30 PM).
// MOCKUP by Rankr (7 Dec 2026). Event videography rewrite in Design 2, laid out like the approved service pages.
// Plan row (Free-otion, M2): rewrite /services/videography/, target "event video production singapore"; GSC already shows the
// live page for "video production packages", "seminars event videography" and "event video production".
// PixelPro's own words kept from the live page: the H2 (now the subhead), the opening line, the offerings list, the editing list,
// the storytelling and social-cut paragraphs and the five FAQs ("high quality" and "seamless" dropped, per the voice guide).
// Project: the Sino Elite dragon boat festival at The Kallang (track record: "videography, including drone videography and video
// editing, for an MNC event"), photos from the Drive folder Jovin sent on 7 Dec (behind the scenes by PixelPro's crew). Client not
// named. Livestreaming: the track record lists videography and livestream for corporate client events. The live page's camera photo
// looks like stock, so it is not used. Friends in Concert 2026 added at Jovin's request (7 Dec, 11:29 PM): track record "videography
// for the filming of Friends in Concert 2026", 15 August 2026; photo from his Drive folder, Esplanade signage in shot. Event named
// because Jovin named it; the organiser is not.
import type { ServiceV2Content } from "../_v2/ServiceV2";
import { type Project, waLink } from "../_v2/data";

const VID_PROJECTS: Project[] = [
  {
    img: "/portfolio-jobs/videography_filming-dragon-boats-from-the-water.webp",
    alt: "PixelPro videographers on a camera boat beside a dragon boat crew during a race at The Kallang",
    tag: "Featured project · Dragon boat festival",
    title: "A dragon boat festival, filmed from the water",
    spec: ["Camera boat", "Gimbal cameras", "Drone", "Editing"],
    line: "A corporate dragon boat festival at The Kallang, with company crews racing and a prize-giving on stage. We filmed the races from a camera boat on the course, then edited the day into the final video.",
  },
  {
    img: "/portfolio-jobs/videography_friends-in-concert-cast-at-the-esplanade.webp",
    alt: "The Friends in Concert 2026 performers gathered for a group photo at the Esplanade",
    tag: "Concert filming",
    title: "Friends in Concert 2026 at the Esplanade",
    spec: ["Videography", "Live performances"],
    line: "Friends in Concert 2026, a live concert at the Esplanade in August 2026. We filmed the performances on the day.",
  },
  {
    img: "/portfolio-jobs/videography_drone-pilot-launching-at-the-course.webp",
    alt: "A PixelPro drone pilot launching a drone from the promenade beside the dragon boat course",
    tag: "Drone videography",
    title: "Drone footage over the course",
    spec: ["Drone"],
    line: "Our drone pilot launched from the promenade to film the races from above, a view no camera on the water or the shore can give.",
  },
  {
    img: "/portfolio-jobs/videography_action-cameras-and-mounts.webp",
    alt: "A row of action cameras and mounts prepared before the dragon boat races",
    tag: "Close-up angles",
    title: "Small cameras for the close-ups",
    spec: ["Action cameras"],
    line: "A set of action cameras with mounts, prepared before the first race for close-up angles the main cameras can't reach.",
  },
];

export const c: ServiceV2Content = {
  wa: waLink("Hi PixelPro, I'd like a quote for event videography (from your videography page).\nDate: \nVenue: \nEvent name & type: \nNumber of filming days: \nHours of coverage: \nVideo needed (highlights / full recording / both): \nIndoor or outdoor: \nDrone footage: Yes/No\nSame-day edit: Yes/No"),
  eyebrow: "Event videography · Singapore",
  h1: "Event Videography & Video Production in Singapore",
  subhead: "Capturing Events with Clarity, Emotion and Visual Impact",
  intro: "Event videography in Singapore, from full event coverage and highlight reels to drone footage and same-day edits. We create videos that not only document your programme but also elevate your brand, strengthen engagement and showcase the essence of the experience.",
  hero: { img: "/portfolio-jobs/videography_camera-crew-boarding-the-camera-boat.webp", alt: "Event videography in Singapore: PixelPro camera operators with gimbal cameras boarding a camera boat at The Kallang", pos: "40% 50%" },
  seeWorkLabel: "See our video work",
  why: {
    title: "Why choose PixelPro Studios?",
    items: [
      { title: "Storytelling First", copy: "We plan the shots around your programme, so the speeches, reactions and highlights you care about all make it into the final video." },
      { title: "Every Angle Covered", copy: "Multi-camera coverage, stabilisers for smooth movement and drone footage for outdoor events, depending on what your day needs." },
      { title: "Video and AV From One Team", copy: "We plan mic placement and recording paths carefully, and our videographers work alongside our AV team when you need sound and video at the same event." },
      { title: "Reliable & Professional Service", copy: "Trusted by corporate organisations, educational institutions, government agencies and event organisers, PixelPro Studios is committed to reliable equipment, responsive communication and professional event execution." },
    ],
  },
  work: { title: "Events we've filmed", showLines: true, projects: VID_PROJECTS },
  story: {
    title: "From the first shot to the final cut.",
    paragraphs: [
      "We use professional mirrorless systems, stabilisers, dedicated audio capture and multiple lenses to ensure clean visuals, smooth motion and crisp sound. Whether your event is corporate, outdoor, fast paced or highly produced, our team adapts to the environment.",
      "Our videographers understand the importance of storytelling. We focus on capturing key moments such as speeches, reactions, energy shots, branding placements, audience interactions and programme highlights. Every clip is selected with purpose and edited into a polished and engaging narrative.",
      "We can also create social media optimised cuts such as vertical reels, promotional clips and teaser videos to help you maximise impact online.",
    ],
  },
  included: {
    title: "Our Videography Services",
    subtitle: "From Pre-Event Planning to the Final Video",
    intro: "Our videography offerings include:",
    items: [
      "Full event coverage",
      "Highlight reels and recap videos",
      "Corporate interview segments",
      "Product and brand activation videos",
      "Conference and seminar documentation",
      "Roadshow and exhibition reels",
      "Community and grassroots events",
      "Same day edits upon request",
      "Multi camera coverage",
      "Drone videography for outdoor events",
      "Social media short form content",
      "Livestreaming for guests who join online",
    ],
    more: { title: "More Than Just Video", body: "Complete your event with our photography, LED walls, sound systems and staging, all from the same team." },
  },
  supportBlock: {
    title: "Reliable Coverage From Start to Finish",
    body: "Our team conducts thorough equipment checks and pre-event preparations to minimise the risk of disruptions, and stays in touch with your organisers throughout the programme, so no key moment is missed.",
  },
  buyers: {
    title: "Built around your kind of event",
    items: [
      { tab: "Corporate", who: "Corporate Events & Conferences", events: "Conferences and company celebrations", copy: "Full coverage of the talks and panels for your records, and a short highlight reel for your channels. Staff who can't attend can watch a livestream or the recording.", links: [{ label: "Town hall sound system", href: "/events/town-hall-sound-system/" }] },
      { tab: "Schools", who: "Schools & Graduations", events: "Graduations and concerts", copy: "Speeches, performances and every graduate crossing the stage, filmed for families and for the school's own channels.", links: [{ label: "Event photography", href: "/services/photography/" }] },
      { tab: "Outdoor", who: "Outdoor & Community Events", events: "Festivals and races", copy: "Drone footage and cameras that move with the action, as when we filmed a corporate dragon boat festival at The Kallang from the water and the air.", links: [] },
      { tab: "Brands", who: "Roadshows & Brand Activations", events: "Roadshows and exhibitions", copy: "Roadshow and exhibition reels, product videos and short vertical clips for social media, with same-day edits on request.", links: [{ label: "LED wall rental", href: "/services/led-walls/" }] },
    ],
  },
  steps: {
    title: "Our Process: From Enquiry to Final Video",
    items: [
      ["Enquiry & Requirements", "Share your date, venue, programme and the videos you need."],
      ["Consultation & Planning", "We plan the camera positions, key moments and any drone footage around your programme."],
      ["Quotation & Confirmation", "Receive a customised quotation detailing the filming and editing. Confirm your booking in accordance with the agreed payment terms."],
      ["Filming on the Day", "Our videographers arrive early, check positions and audio, and cover the programme from start to finish."],
      ["Editing & Delivery", "We edit, colour grade and deliver your videos, with same-day edits on request."],
    ],
  },
  reviews: ["Candy Mak", "f eli", "Ng Sherelle"],
  pricing: {
    title: "Pricing Factor | What Affects the Quotation",
    intro: "Competitive Rates, Tailored to Your Event. At PixelPro Studios, we believe professional event video should be accessible without compromising on quality or service reliability.",
    more: [
      "Our videography packages are customised according to your hours of coverage, number of cameras, drone footage, the videos you need and how fast you need them.",
      "Whether you need a short highlight reel or a full multi-camera recording, we work with you to recommend a practical and cost-effective solution.",
    ],
    rows: [
      ["Hours of coverage", "A short ceremony or talk", "A full day, or several days"],
      ["Cameras", "One videographer", "Multi-camera coverage"],
      ["Drone", "Not needed", "Drone footage for an outdoor event"],
      ["Videos delivered", "A highlight reel", "Highlights, a full recording and social media cuts"],
      ["Turnaround", "Standard editing time", "A same-day edit"],
      ["Livestream", "Recording only", "A livestream for guests online"],
    ],
    footer: "Share your event details with our team for a customised quotation with a clear breakdown of the filming, editing and videos you'll receive.",
  },
  quote: {
    title: "Request an Event Videography Quotation",
    intro: "Give us a call or drop us a WhatsApp message! Our WhatsApp is available 24/7, and we'll get back to you as soon as we can. For urgent enquiries, feel free to give us a call directly.",
    checklist: ["Date and timing", "Venue", "Number of filming days", "Hours of coverage", "Highlights, full recording or both?", "Indoor or outdoor?", "Drone footage?", "Same-day edit?"],
  },
  faqTitle: "Event videography questions",
  faqs: [
    { q: "Why hire a professional event videographer?", a: "A dedicated videographer captures speeches, reactions and key moments with proper audio, framing and storytelling, so you have content for stakeholders, marketing and internal communications after the event.", link: { label: "Why hire a professional event videographer", href: "/blog/why-hire-event-videographer/" } },
    { q: "What videography packages do you offer?", a: "We produce event coverage, highlight reels, full recordings, multi-camera setups and branded content. Packages are scoped to your programme length, venue and delivery format." },
    { q: "What does the editing include?", a: "The editing process includes:", list: ["Professional colour grading", "Clean transitions", "Music licensing options", "Subtitle support", "Motion graphics and title cards", "Brand aligned styling", "Fast turnaround timelines"] },
    { q: "Do you offer drone videography?", a: "Yes, for outdoor events. At a corporate dragon boat festival at The Kallang, our drone pilot filmed the races from above while our crew filmed from a camera boat on the course." },
    { q: "Can you deliver a video on the same day?", a: "Yes. Same-day edits are available on request, for example a short recap to share the same evening." },
    { q: "Do you handle audio for speeches and presentations?", a: "Yes. We plan mic placement and recording paths carefully, and we can work alongside our AV team when sound reinforcement and video capture are both required." },
    { q: "Can you livestream our event?", a: "Yes. We livestream corporate events for guests and staff who join online, and record the session as well.", link: { label: "Town hall sound system", href: "/events/town-hall-sound-system/" } },
    { q: "How long does video editing take?", a: "Editing timelines vary by deliverable. A short highlight film is typically faster than a full multi-camera edit. We set clear deadlines in the proposal before shoot day." },
    { q: "Can you film corporate and school events across Singapore?", a: "Yes. We film island-wide for corporates, schools, government agencies and community organisations, with crew sized to your venue and run-of-show." },
  ],
};
