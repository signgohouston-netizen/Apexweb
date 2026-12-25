/* ============================================================
   DESIGN EXAMPLES, PROCESS AND FAQS
   ------------------------------------------------------------
   ⚠️  THESE ARE DEMONSTRATION DESIGNS, NOT CLIENT PROJECTS.

   Apex Web Solutions UK Ltd was incorporated on 4 September 2025.
   Everything below was designed by Apex to show the standard of
   work and the layouts on offer. No client commissioned it, and
   no performance figures are claimed for it.

   Every card, page and image caption says so in plain English.
   Do not add a client name, a result, a date or a testimonial
   here unless the owner has the evidence and written permission
   to publish it. When real work is ready, add it as a separate
   `caseStudies` list so the two can never be confused.
   ============================================================ */

export type DesignExample = {
  slug: string;
  /** The fictional business the layout was designed for. */
  name: string;
  sector: string;
  title: string;
  summary: string;
  /** Concrete things a visitor can see in the design. */
  demonstrates: string[];
  services: string[];
  palette: [string, string];
  image?: string;
  featured?: boolean;
};

/** Shown wherever an example appears, so it is never mistaken for client work. */
export const EXAMPLE_LABEL = "Example design";
export const EXAMPLE_NOTE =
  "Designed by Apex to show what this type of site looks like. Not a client project, and no results are claimed.";

export const designExamples: DesignExample[] = [
  {
    slug: "northgate-joinery",
    name: "Northgate Joinery",
    sector: "Trades & construction",
    title: "A trade site built around the quote request",
    summary:
      "How a joinery firm's site can work: show finished jobs, make the areas covered obvious, and put a quote request one tap away on a phone.",
    demonstrates: [
      "Gallery of finished work above the fold",
      "Areas covered stated plainly",
      "Tap-to-call in the header on mobile",
      "Short quote form that asks for very little",
    ],
    services: ["Web design", "On-page search setup"],
    palette: ["#0B3B2D", "#B08540"],
    image: "/work/northgate-joinery.jpg",
    featured: true,
  },
  {
    slug: "saffron-lane",
    name: "Saffron Lane",
    sector: "Hospitality",
    title: "A restaurant site that takes its own bookings",
    summary:
      "A layout for an independent restaurant: menu, atmosphere and a direct booking route, so the business is not paying commission on every cover.",
    demonstrates: [
      "Menu and opening hours without a download",
      "Direct booking call-to-action, no third-party platform",
      "Photography-led layout that still loads quickly",
      "Private dining and vouchers given their own space",
    ],
    services: ["Web design", "Social media design"],
    palette: ["#10513D", "#C9A24D"],
    image: "/work/saffron-lane.jpg",
    featured: true,
  },
  {
    slug: "meridian-legal",
    name: "Meridian Legal",
    sector: "Professional services",
    title: "A professional practice site that reads as credible",
    summary:
      "How a law firm or accountancy practice can present services clearly, make people findable, and give a nervous client an obvious next step.",
    demonstrates: [
      "Service areas separated and scannable",
      "Serif typography and restrained colour for credibility",
      "Consultation request as the single primary action",
      "Accessible contrast and clear focus states throughout",
    ],
    services: ["Web design", "Copy structure"],
    palette: ["#06251C", "#DDBE79"],
    image: "/work/meridian-legal.jpg",
    featured: true,
  },
  {
    slug: "vellum-supply",
    name: "Vellum Supply Co.",
    sector: "E-commerce & retail",
    title: "A small shop that does not look small",
    summary:
      "A product-led layout showing how a modest catalogue can be presented well, with the delivery and returns answers people actually look for.",
    demonstrates: [
      "Product grid that works down to 320px",
      "Delivery and returns answered before the basket",
      "Subscription offer given its own clear slot",
      "Trust signals placed near the buying decision",
    ],
    services: ["E-commerce design", "Product page structure"],
    palette: ["#17694F", "#EBD6A6"],
    image: "/work/vellum-supply.jpg",
  },
  {
    slug: "halcyon-fitness",
    name: "Halcyon Fitness",
    sector: "Health & fitness",
    title: "A membership site built for the timetable",
    summary:
      "A gym layout where the two things members want — the timetable and booking — are reachable immediately, with joining kept separate.",
    demonstrates: [
      "Timetable and class booking as the primary actions",
      "High-contrast dark interface tested for legibility",
      "Membership options compared without a wall of text",
      "App download placed where it makes sense, not the hero",
    ],
    services: ["Web design", "UI design"],
    palette: ["#228766", "#B08540"],
    image: "/work/halcyon-fitness.jpg",
  },
  {
    slug: "brookfield-care",
    name: "Brookfield Care Group",
    sector: "Healthcare",
    title: "A care site written for families under pressure",
    summary:
      "An accessibility-led layout for care services, organised around the questions families ask first rather than the organisation's structure.",
    demonstrates: [
      "Information ordered by what families ask, not by department",
      "Larger base text and generous spacing throughout",
      "Fees and visiting addressed openly",
      "Designed against WCAG 2.2 AA contrast targets",
    ],
    services: ["Web design", "Accessibility"],
    palette: ["#0B3B2D", "#A7DFCE"],
    image: "/work/brookfield-care.jpg",
  },
];

export const featuredExamples = designExamples.filter((e) => e.featured);
export const getExample = (slug: string) =>
  designExamples.find((e) => e.slug === slug);

/* ============================================================
   HOW WE WORK
   ============================================================ */

export const processSteps = [
  {
    number: "01",
    title: "Discovery",
    duration: "Day 1",
    detail:
      "A proper conversation about your business, your customers and what you need the site to do. You leave with a fixed scope and a fixed price in writing — no surprises later.",
  },
  {
    number: "02",
    title: "Design",
    duration: "Week 1",
    detail:
      "You see your real pages with your real content in them, not a stock template. You react, we refine, and nothing gets built until you are happy with how it looks.",
  },
  {
    number: "03",
    title: "Build",
    duration: "Weeks 1–3",
    detail:
      "Hand-built for speed, accessibility and search. You get a private preview link from the start, so you watch it come together rather than waiting in the dark.",
  },
  {
    number: "04",
    title: "Launch",
    duration: "Launch week",
    detail:
      "We handle the domain, SSL, redirects and analytics, and check it on real phones before it goes live. You own every account we set up in your name.",
  },
  {
    number: "05",
    title: "Support",
    duration: "Ongoing",
    detail:
      "Hosting and care plans keep the site fast, patched and backed up. One team, one invoice, and a person who answers when something needs doing.",
  },
] as const;

/* ============================================================
   FAQS — keep every answer checkable against the catalogue
   ============================================================ */

export const generalFaqs = [
  {
    q: "How much does a website actually cost?",
    a: "A One-Page Website is £399 as a one-off. A five-page Starter site is £865, a twelve-page Business site is £1,725, and an online shop starts at £2,745. Every price is fixed and agreed in writing before we begin — if the scope does not change, neither does the price.",
  },
  {
    q: "Should I choose one page or five?",
    a: "One page suits you if you do one main thing in one area and mostly need somewhere to send people who already found you — a trade, a salon, a single-site café. Five pages make sense when you offer several distinct services, want to be found for each of them separately, or need room for a blog or case studies. If you are unsure, tell us what you do and we will say which one we would pick.",
  },
  {
    q: "How long does a website take to build?",
    a: "Roughly a week for a One-Page site once your text and photos arrive, two to three weeks for Starter, three to five for Business and five to eight for a shop. The biggest factor is how quickly you get us your content, so we send a simple checklist on day one.",
  },
  {
    q: "What do I need to supply?",
    a: "For the £399 One-Page site you supply your wording, logo and photos, and we design the page around them. On Business and E-commerce builds we write the copy for you. Either way we tell you exactly what is needed before you commit.",
  },
  {
    q: "Do I own my website and domain?",
    a: "Yes, completely. The domain is registered in your name, and once the final invoice is settled the design, code and content are yours outright. There is no lock-in — if you ever want to move host, we will help you do it.",
  },
  {
    q: "What are the ongoing costs?",
    a: "Hosting is the only thing you need: Essential is £14 a month, or £144 for the year, which works out at £12 a month. Care plans for updates and edits start at £39 a month and are optional. We will confirm in writing what applies to your build before you decide.",
  },
  {
    q: "Can you take over a website someone else built?",
    a: "Usually, yes. We will look at what you have and tell you honestly whether it is worth maintaining or whether rebuilding will cost you less over time.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Starter, Business and E-commerce builds are split 50% to start and 50% on launch — for Starter that is £432.50 and £432.50. Larger projects can be spread across monthly instalments. Just mention it when you request your quote.",
  },
] as const;
