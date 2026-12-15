// Comparison post in the Lullaflex "best HDB layout tools" format (quick answer, method, table,
// one card per tool, checklist, FAQs, tool CTA). Facts checked on each vendor's own site, 15 Dec 2026:
// deepagent clients/pixelpro/research/planner-seo-2026-12-15/. The .mdx file of the same name only
// feeds the blog list (layout: custom).
import type { Metadata } from "next";
import Link from "next/link";
import BlogPostMotion from "@/components/blog/BlogPostMotion";
import { EditorialThumbnail } from "@/components/blog/EditorialThumbnail";
import JsonLd, { blogPostingJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/components/JsonLd";
import { getPostBySlug } from "@/lib/blog";
import { SITE_URL, pageMetadata } from "@/lib/seo";

const SLUG = "best-free-event-layout-tools";
const PATH = `/blog/${SLUG}`;
const OG_IMAGE = `${PATH}/opengraph-image`;
const post = getPostBySlug(SLUG);

type Tool = {
  name: string;
  href: string;
  ours?: boolean;
  paid?: boolean;
  bestFor: string;
  free: string;
  account: string;
  threeD: string;
  seating: string;
  stageAv: string;
  paidFrom: string;
  description: string[];
};

const tools: Tool[] = [
  {
    name: "PixelPro event layout planner",
    href: "/tools/event-layout-planner/",
    ours: true,
    bestFor: "Stage, LED wall and sound, and who hears clearly",
    free: "Free",
    account: "No",
    threeD: "Yes, plus a walk-through on a computer",
    seating: "No",
    stageAv: "Yes, with a sound map",
    paidFrom: "Free",
    description: [
      "This one is ours. You pick a room close to your venue, from a school hall to a hotel ballroom, set your guest count and start from a suggested setup. Then you drag in the stage, LED wall, speakers, subwoofers, microphones and lights. As you place speakers, a sound map colours the floor from strong to quiet, and a score shows how many guests hear clearly.",
      "When you're done, WhatsApp opens with your plan written out, ready to send to us. You can also download it as a text file. There are no tables or chairs, so it won't help with a seating plan. The rooms are typical sizes based on common Singapore venues, not exact copies of them.",
    ],
  },
  {
    name: "Cvent Event Diagramming (formerly Social Tables)",
    href: "https://www.socialtables.com/",
    bestFor: "Seating attendees on a diagram",
    free: "$0 plan for 1 user",
    account: "Yes, no credit card",
    threeD: "Enterprise plan only",
    seating: "Yes",
    stageAv: "Not listed",
    paidFrom: "$49/month or $480/year",
    description: [
      "Social Tables is now sold as Cvent Event Diagramming. The free plan's limits depend on which Cvent page you read: the pricing table lists 3 events, 2 diagrams per event and 150 attendees per list, and another page says 1 event with all Pro features. Check which one you get when you sign up.",
      "You can seat attendees on the diagram, and Cvent says the library has over 700 objects. It doesn't list stage or AV items, and 3D rendering appears only under the Enterprise plan.",
    ],
  },
  {
    name: "MyVenueHQ floor plan maker",
    href: "https://myvenuehq.com/",
    bestFor: "A quick table layout, no sign-up",
    free: "Free",
    account: "Only to save or share",
    threeD: "Walk the plan in 3D",
    seating: "Yes",
    stageAv: "Not listed",
    paidFrom: "Venue plan $49/month",
    description: [
      "MyVenueHQ mainly sells software to venues; its paid Venue plan is $49 a month. The floor plan maker is a free tool on its site, and it's the only seating tool we checked that works without an account. You sign up, free, only to save or share the plan.",
      "It's a drawing tool, not an event planner. You draw the room to scale in 2D, walk it in 3D, and the seat count updates as you add tables. The demo shows round tables, a dance floor and a bar. Stage and AV items aren't listed.",
    ],
  },
  {
    name: "Prismm (formerly AllSeated)",
    href: "https://www.prismm.com/",
    bestFor: "Event design with a large object library",
    free: "$0 plan, same as Cvent",
    account: "Yes",
    threeD: "Enterprise plan only",
    seating: "Not stated on pricing page",
    stageAv: "Not listed",
    paidFrom: "$49/month",
    description: [
      "Prismm's pricing page carries a \"Cvent and Prismm have joined forces\" banner, and it lists the same free plan and the same $49-a-month Standard plan as Cvent.",
      "The homepage promises \"Design in 2D, 3D, or both\" and 10,000 furniture and design objects. In the pricing table, though, 3D rendering sits under Enterprise, as it does at Cvent. For a free account, the limits are the same as Cvent's.",
    ],
  },
  {
    name: "Floorplanner",
    href: "https://floorplanner.com/",
    bestFor: "A room drawn to scale, viewed in 3D",
    free: "5 free projects",
    account: "Yes, to keep projects",
    threeD: "Yes",
    seating: "Not stated",
    stageAv: "Not listed",
    paidFrom: "Credits: 5 for $8.15",
    description: [
      "Floorplanner is a general room planner, not an event tool. The free account keeps 5 projects, each with up to 3 floors and 3 designs, in 2D and 3D. Free exports are standard-definition images with a watermark.",
      "It works if you want the room drawn to scale and don't mind adding the event items yourself.",
    ],
  },
  {
    name: "Canva",
    href: "https://www.canva.com/create/floor-plans/",
    bestFor: "A floor plan map for the welcome sign",
    free: "Free",
    account: "Yes",
    threeD: "No, 2D only",
    seating: "Draw it yourself",
    stageAv: "No",
    paidFrom: "Pro US$18/month",
    description: [
      "Canva's floor plans are 2D drawings on Canva Whiteboards, with a furniture and decor library. It's free for one person with an account.",
      "We'd use it for the map on the welcome sign. It won't tell you whether a stage fits.",
    ],
  },
  {
    name: "EventDraw",
    href: "https://www.eventdraw.com/event-floor-plan-software/",
    paid: true,
    bestFor: "Layouts that include AV equipment",
    free: "No free plan found",
    account: "Not checked",
    threeD: "2D and 3D",
    seating: "Yes, incl. dinner-dance and theatre",
    stageAv: "AV items in the library",
    paidFrom: "By quote",
    description: [
      "The one paid tool on this list. We couldn't find a free plan, and prices are by quote.",
      "We include it because it's one of the few that lists AV equipment in its library, next to tables, chairs and props. It does 2D and 3D layouts, including dinner-dance and theatre-style seating.",
    ],
  },
];

// Questions from Google's "People also ask" for these searches (15 Dec 2026).
const faqs = [
  {
    question: "What is the best free event layout software?",
    answer:
      "It depends on which layout you are drawing. For the stage, LED wall and sound, our free event layout planner shows in 3D where your guests will hear clearly. For a seating plan, Cvent Event Diagramming (formerly Social Tables) has a small free plan, and MyVenueHQ's free floor plan maker needs no account. None of the free tools we checked does both.",
  },
  {
    question: "Is there a free version of Social Tables?",
    answer:
      "Yes. Social Tables is now sold as Cvent Event Diagramming, and it has a $0 plan for one user. Cvent's own pages list different limits for it (3 events on one page, 1 event on another), so check the current pricing page before you rely on it. Paid plans start at $49 a month.",
  },
  {
    question: "Who owns Social Tables and AllSeated now?",
    answer:
      "Cvent. Social Tables is now called Cvent Event Diagramming, and Prismm (formerly AllSeated) carries a \"Cvent and Prismm have joined forces\" banner on its pricing page. Both list the same free plan and the same $49-a-month Standard plan.",
  },
  {
    question: "How do I make an event floor plan?",
    answer:
      "Start from the venue's own floor plan, with the room size, pillars, doors and ceiling height. Place the stage first, then the screen and speakers, then the tables. Check the walkways and the view from the back row. Then send the plan to your AV team and the venue, so they can check power, loading and rigging.",
  },
];

const checks = [
  ["Start from the venue's own floor plan", "Ask the venue for it. The room size, doors and ceiling height decide more than any tool's default room."],
  ["Mark the pillars and the ceiling", "A pillar in front of the screen or a low ceiling over the stage changes the layout. Free tools won't show either unless you draw them in."],
  ["Place the stage first", "Then the screen and speakers, then the tables, so the stage doesn't end up in whatever space is left."],
  ["Check the back row", "Can the guests at the last table see the screen and hear the speeches? A seating plan won't tell you. A sound map or a walk-through will."],
];

const shared = {
  title: post.metaTitle ?? post.title,
  description: post.metaDescription ?? post.description,
  path: PATH,
  type: "article" as const,
  ogImage: OG_IMAGE,
};

export const metadata: Metadata = {
  ...pageMetadata(shared),
  openGraph: {
    ...pageMetadata(shared).openGraph,
    type: "article",
    publishedTime: post.date,
    authors: [post.author],
  },
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Event layout tools compared",
  itemListElement: tools.map((tool, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: tool.name,
    url: tool.href.startsWith("/") ? `${SITE_URL}${tool.href}` : tool.href,
  })),
};

function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
      <span className="h-px w-8 bg-brand-blue" />
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-silver">{children}</span>
    </p>
  );
}

function ToolLink({ tool, className, children }: { tool: Tool; className: string; children: React.ReactNode }) {
  if (tool.href.startsWith("/")) {
    return <Link href={tool.href} className={className}>{children}</Link>;
  }
  return <a href={tool.href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}

const GLOWS = ["rgba(41,78,255,0.18)", "rgba(0,170,210,0.14)", "rgba(214,140,40,0.14)", "rgba(130,70,230,0.16)"];

export default function BestFreeEventLayoutToolsPage() {
  return (
    <>
      <JsonLd data={blogPostingJsonLd({ title: post.title, description: post.description, slug: SLUG, date: post.date, author: post.author, image: OG_IMAGE })} />
      <JsonLd data={itemListJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: PATH }])} />
      <JsonLd data={faqPageJsonLd(faqs)} />

      <main className="min-h-screen bg-brand-black pt-32 text-brand-off-white">
        <BlogPostMotion>
          <div className="px-4 md:px-8">
            <Link href="/blog/" className="mb-10 inline-block text-sm uppercase tracking-wide text-brand-silver transition-colors hover:text-brand-off-white">
              ← Back to Blog
            </Link>

            <EditorialThumbnail title={post.title} slug={SLUG} className="rounded-2xl border border-white/5" />

            <header className="mt-12 space-y-6">
              <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">{post.title}</h1>
              <p className="text-lg font-light leading-relaxed text-brand-off-white/80 md:text-xl">
                Event layout tools help with two different jobs, and most free ones only do the first. One is the seating plan: how many tables fit and where the walkways go. The other is the stage and AV plan: where the stage, LED wall and speakers go, and whether the guests at the back can see and hear. We plan stages, screens and sound for events in Singapore, so we checked both.
              </p>
              <p className="flex flex-wrap gap-x-3 text-sm uppercase tracking-wide text-brand-silver/80">
                <span>By {post.author}</span>
                <span aria-hidden>·</span>
                <time dateTime={post.date}>15 December 2026</time>
              </p>
            </header>

            <aside className="mt-12 rounded-2xl border-l-2 border-brand-blue bg-brand-charcoal/60 px-6 py-6 md:px-8">
              <Eyebrow>Quick answer</Eyebrow>
              <p className="mt-4 text-lg leading-relaxed text-brand-off-white/85">
                For the stage, LED wall and sound, our <Link href="/tools/event-layout-planner/" className="font-semibold text-brand-off-white underline decoration-brand-blue underline-offset-4">event layout planner</Link> is free with no sign-up and shows where your guests will hear clearly. For the seating plan, use <strong className="font-semibold text-brand-off-white">Cvent Event Diagramming</strong> (formerly Social Tables), which has a small free plan, or <strong className="font-semibold text-brand-off-white">MyVenueHQ</strong>'s free floor plan maker, which needs no account. None of the free tools we checked does both.
              </p>
            </aside>
          </div>
        </BlogPostMotion>

        <section className="mt-20 border-t border-white/5 py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 md:px-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>How we checked</Eyebrow>
              <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">We read each tool's own website on 15 December 2026.</h2>
            </div>
            <div className="space-y-5 text-lg font-light leading-relaxed text-brand-off-white/75 lg:col-span-7 lg:col-start-6">
              <p>For each tool we noted what you get without paying, whether you need an account, whether it shows the room in 3D, and whether it handles seating, the stage and AV, or both. Prices and free limits come from the companies' own pages. They change, so check again before you commit.</p>
              <p>SmartDraw and Lucid appear on other lists too. On 15 December SmartDraw's site sent us to a maintenance page and Lucid's pricing page wouldn't load, so we left them out rather than guess.</p>
              <p><strong className="font-semibold text-brand-off-white">Disclosure:</strong> we make one of the tools on this list, the PixelPro event layout planner. Its entry says what it can't do, the same as the others.</p>
            </div>
          </div>
        </section>

        <section className="border-y border-white/5 bg-brand-charcoal/30 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <Eyebrow>Side by side</Eyebrow>
            <h2 className="mt-4 max-w-3xl font-display text-3xl leading-tight md:text-4xl">Seven event layout tools compared</h2>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[960px] border-collapse text-left">
                <thead className="bg-brand-charcoal">
                  <tr>
                    {["Tool", "Best for", "Free plan", "Account", "3D", "Seating plan", "Stage and AV", "Paid from"].map((h) => (
                      <th key={h} className="px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-silver">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tools.map((tool) => (
                    <tr key={tool.name} className={`border-t border-white/10 align-top ${tool.ours ? "bg-brand-blue/10" : ""}`}>
                      <th className="px-4 py-5 text-sm font-semibold">
                        <ToolLink tool={tool} className="text-brand-off-white underline decoration-brand-blue underline-offset-4 hover:text-white">{tool.name}</ToolLink>
                      </th>
                      {[tool.bestFor, tool.free, tool.account, tool.threeD, tool.seating, tool.stageAv, tool.paidFrom].map((cell, i) => (
                        <td key={i} className="px-4 py-5 text-sm leading-relaxed text-brand-off-white/75">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-16 space-y-6">
              {tools.map((tool, i) => (
                <article key={tool.name} className={`grid overflow-hidden rounded-2xl border lg:grid-cols-12 ${tool.ours ? "border-brand-blue/50" : "border-white/10"}`}>
                  <div
                    className="p-7 md:p-9 lg:col-span-4"
                    style={{ backgroundImage: `radial-gradient(circle at 20% 100%, ${GLOWS[i % GLOWS.length]}, transparent 70%)`, backgroundColor: "#141414" }}
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-silver">
                      0{i + 1}{tool.ours ? " · Ours" : ""}{tool.paid ? " · Paid" : ""}
                    </span>
                    <h3 className="mt-6 font-display text-2xl leading-tight md:text-3xl">{tool.name}</h3>
                    <p className="mt-5 text-sm leading-relaxed text-brand-off-white/70">Best for: {tool.bestFor}</p>
                  </div>
                  <div className="flex flex-col justify-between bg-brand-black p-7 md:p-9 lg:col-span-8">
                    <div className="space-y-4 text-base font-light leading-relaxed text-brand-off-white/80 md:text-lg">
                      {tool.description.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
                    </div>
                    <div className="mt-8">
                      <ToolLink
                        tool={tool}
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${tool.ours ? "bg-brand-blue text-white hover:bg-brand-blue/85" : "border border-white/20 text-brand-off-white hover:border-white/50"}`}
                      >
                        {tool.ours ? "Open our planner" : `Visit ${tool.name.split(" (")[0]}`}
                        <span aria-hidden>→</span>
                      </ToolLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-3xl space-y-5 px-4 text-lg font-light leading-relaxed text-brand-off-white/80 md:px-8">
            <Eyebrow>One event, two tools</Eyebrow>
            <h2 className="font-display text-3xl leading-tight text-brand-off-white md:text-4xl">A company dinner usually needs both plans</h2>
            <p>We'd draw the seating in Cvent or MyVenueHQ, using the venue's floor plan for the room size. Then we'd plan the stage, LED wall and speakers in our <Link href="/tools/event-layout-planner/" className="text-brand-off-white underline decoration-brand-blue underline-offset-4">event layout planner</Link> with the same guest count, and check the sound map over the back tables.</p>
            <p>The step that matters more than either tool comes last: send both plans to your AV team and the venue, with the venue name. Pillars, a low ceiling, loading access and where the power points are all change what's possible on the day, and none of the free tools shows them.</p>
          </div>
        </section>

        <section className="bg-brand-charcoal py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 md:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>Before you start</Eyebrow>
              <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">Before you trust what the screen shows</h2>
            </div>
            <ol className="space-y-7 lg:col-span-6 lg:col-start-7">
              {checks.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[42px_1fr] gap-4 border-t border-white/15 pt-5">
                  <span className="text-xs font-semibold text-brand-blue">0{i + 1}</span>
                  <div>
                    <h3 className="font-semibold text-brand-off-white">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-off-white/65">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-4 md:px-8">
            <Eyebrow>Frequently asked questions</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">Event layout tool questions</h2>
            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {faqs.map((faq) => (
                <div key={faq.question} className="py-8">
                  <h3 className="font-display text-xl md:text-2xl">{faq.question}</h3>
                  <p className="mt-4 text-base font-light leading-relaxed text-brand-off-white/75">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/5 bg-gradient-to-b from-brand-black to-brand-blue/10 py-20 md:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
            <Eyebrow center>Planning the stage and sound?</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">Place your stage, screen and speakers in 3D.</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-brand-off-white/80">
              Pick a room like your venue, set your guest count and see where the sound reaches. It's free, with no sign-up. When the plan looks right, send it to us for a quotation.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-brand-silver">
              Already know what you need? See our <Link href="/services/sound-system-rental/" className="underline underline-offset-4 hover:text-brand-off-white">sound system rental</Link> and <Link href="/services/led-walls/" className="underline underline-offset-4 hover:text-brand-off-white">LED wall rental</Link> pages.
            </p>
            <Link href="/tools/event-layout-planner/" className="mt-9 inline-flex rounded-full bg-brand-blue px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-blue/85">
              Open the event layout planner
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
