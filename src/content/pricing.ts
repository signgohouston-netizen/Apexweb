/* ============================================================
   PRICE CATALOGUE — SINGLE SOURCE OF TRUTH
   ------------------------------------------------------------
   Every visible price, card, comparison table, quote summary,
   enquiry email and offer markup is derived from this file.
   Change a price here and the whole site follows.

   RULES
   · `pence` is authoritative. Display strings are derived from
     it so a figure can never drift between two pages.
   · `available: false` removes a package from sale everywhere:
     cards, comparison, offer schema and the starting price all
     recalculate, and its /quote link stays useful with an
     honest message instead of 404ing.
   · Never state a cost here that has not been confirmed with
     the owner. Use `caveat` for anything still to be agreed.
   ============================================================ */

export type Plan = {
  id: string;
  name: string;
  tagline: string;
  /** Authoritative amount in integer pence. Display is derived from this. */
  pence?: number;
  /** Shown instead of a derived figure for open-ended pricing ("From £5,495"). */
  priceLabel?: string;
  period: string;
  setup?: string;
  note?: string;
  /** Shown beside the price when a cost is still to be confirmed in writing. */
  caveat?: string;
  /** Split payment terms, only where the owner has approved them. */
  deposit?: { label: string; note: string };
  /** false removes the package from sale everywhere. */
  available?: boolean;
  featured?: boolean;
  bestFor: string;
  features: string[];
  excludes?: string[];
  cta: { label: string; href: string };
};

/** "£1,725" from pence, or the open-ended label where there is no fixed price. */
export function priceOf(plan: Plan) {
  if (plan.pence === undefined) return plan.priceLabel ?? "";
  return `£${(plan.pence / 100).toLocaleString("en-GB", {
    minimumFractionDigits: plan.pence % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

/** Half of a price, for 50/50 terms. */
export function halfOf(pence: number) {
  return `£${(pence / 200).toLocaleString("en-GB", {
    minimumFractionDigits: (pence / 2) % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export const isOnSale = (plan: Plan) => plan.available !== false;

/* ---------- Headline "from" prices used across the site ----------
   `website` is computed from the catalogue after it is defined, so
   withdrawing the £399 pilot automatically promotes the next
   cheapest package everywhere it appears.                          */

export const startingPrices = {
  social: "£265/mo",
  seo: "£385/mo",
  graphics: "£129",
  app: "£4,250",
  uiux: "£995",
  hosting: "£12/mo",
  care: "£39/mo",
  domain: "£8.49/yr",
} as const;

/* ---------- WEBSITE PACKAGES (one-off builds) ---------- */

export const websitePlans: Plan[] = [
  {
    id: "one-page",
    name: "One-Page Website",
    tagline: "One professional page for your business.",
    pence: 39900,
    period: "one-off",
    // Pilot offer. Set available: false to withdraw it everywhere at once.
    available: true,
    // Domain and hosting inclusion is NOT yet confirmed with the owner, so the
    // page must not imply it. Remove this line only once it is agreed.
    caveat:
      "£399 covers the build. We'll confirm any domain and hosting costs in writing before you decide.",
    bestFor:
      "Sole traders and tradespeople who need one solid page customers can call from.",
    features: [
      "One responsive page, designed for your business",
      "Introduction, services and areas you cover",
      "Small project or photo gallery",
      "Tap-to-call and WhatsApp link",
      "Short enquiry form sent to your inbox",
      "Page title, description and headings set up for search",
      "Image descriptions and indexable markup",
      "One consolidated round of changes",
    ],
    excludes: [
      "Extra pages",
      "Online shop, payments or bookings",
      "Blog",
      "Copywriting, photography or logo design",
    ],
    cta: { label: "Get my £399 quote", href: "/quote?package=one-page" },
  },
  {
    id: "starter",
    name: "Starter Site",
    tagline: "A sharp, credible presence — live in two weeks.",
    pence: 86500,
    period: "one-off",
    deposit: {
      label: "£865 total · £432.50 to start · £432.50 at launch",
      note: "The £432.50 you pay up front is a deposit against the total, not an extra charge.",
    },
    bestFor:
      "Sole traders and new businesses that need to look established fast.",
    features: [
      "Up to 5 pages, custom designed",
      "Mobile, tablet and desktop responsive",
      "Contact form to your inbox",
      "Basic on-page SEO and sitemap",
      "Google Analytics installed",
      "Social media links and icons",
      "Free domain for the first year",
      "3 months managed hosting included",
      "30 days post-launch support",
    ],
    excludes: ["Online payments", "Booking system", "Blog"],
    cta: { label: "Start a Starter Site", href: "/quote?package=starter" },
  },
  {
    id: "business",
    name: "Business Site",
    tagline: "The complete package for a growing company.",
    pence: 172500,
    period: "one-off",
    featured: true,
    bestFor:
      "Established businesses that want the site to actively bring in work.",
    features: [
      "Up to 12 pages, custom designed",
      "Everything in Starter, plus:",
      "Blog or news section you control",
      "Advanced enquiry forms and lead capture",
      "Full technical SEO setup and schema markup",
      "Google Business Profile optimisation",
      "Speed optimisation to 90+ PageSpeed",
      "Copywriting for every page",
      "Free domain and 12 months hosting",
      "90 days post-launch support",
    ],
    cta: { label: "Start a Business Site", href: "/quote?package=business" },
  },
  {
    id: "ecommerce",
    name: "E-commerce Store",
    tagline: "Sell online, properly, from day one.",
    pence: 274500,
    period: "one-off",
    bestFor: "Retailers and product businesses ready to take orders online.",
    features: [
      "Unlimited products and categories",
      "Everything in Business, plus:",
      "Secure card payments (Stripe or PayPal)",
      "Stock control and order management",
      "Discount codes and gift vouchers",
      "Abandoned-basket recovery emails",
      "Shipping rules and courier integration",
      "Staff training session on managing orders",
      "Free domain and 12 months hosting",
      "6 months post-launch support",
    ],
    cta: { label: "Start an Online Store", href: "/quote?package=ecommerce" },
  },
  {
    id: "bespoke",
    name: "Bespoke Build",
    tagline: "Custom platforms, portals and web applications.",
    priceLabel: "From £5,495",
    period: "project",
    bestFor: "Organisations with a workflow no off-the-shelf product handles.",
    features: [
      "Fully bespoke design and functionality",
      "Customer or member portals with logins",
      "Booking, quoting or CRM systems",
      "Third-party API and software integrations",
      "Multi-language and multi-region support",
      "Dedicated project manager",
      "Staged delivery with sprint demos",
      "12 months support and maintenance",
    ],
    cta: { label: "Discuss a Bespoke Build", href: "/quote?package=bespoke" },
  },
];

/* ---------- BUNDLE RULES ----------
   The £125 Spark onboarding fee can be waived when a social plan is
   bought alongside an eligible website package. Eligibility — and
   whether One-Page qualifies — is NOT yet approved, so the waiver is
   off and no discount wording appears anywhere on the site.
   Set enabled: true only once the owner has confirmed.             */

export const sparkSetupWaiver = {
  enabled: false,
  /** Website package ids that would earn the waiver. One per bundle. */
  eligiblePackageIds: ["starter", "business", "ecommerce"] as string[],
  feePence: 12500,
};

/** Three-month Spark total, shown only in states the owner has approved. */
export function sparkInitialTermPence(waived = false) {
  const spark = socialPlans.find((plan) => plan.id === "social-spark");
  const monthly = spark?.pence ?? 0;
  return monthly * 3 + (waived ? 0 : sparkSetupWaiver.feePence);
}

/* ---------- DERIVED FROM THE CATALOGUE ---------- */

/** Website packages currently on sale, in catalogue order. */
export const websitePlansOnSale = () => websitePlans.filter(isOnSale);

/** The cheapest website package actually available right now. */
export function entryWebsitePlan() {
  return websitePlansOnSale()
    .filter((plan) => plan.pence !== undefined)
    .sort((a, b) => (a.pence ?? 0) - (b.pence ?? 0))[0];
}

/** "£399" — the lowest website price on sale, for headlines and metadata. */
export function entryWebsitePrice() {
  const plan = entryWebsitePlan();
  return plan ? priceOf(plan) : "";
}

/** Entry price for custom MULTI-PAGE work (Starter) — distinct from One-Page. */
export function customWebsitePrice() {
  const starter = websitePlans.find((plan) => plan.id === "starter");
  return starter ? priceOf(starter) : "";
}

/** The One-Page pilot, whether or not it is currently on sale. */
export const onePagePlan = () =>
  websitePlans.find((plan) => plan.id === "one-page");

export const onePageAvailable = () => {
  const plan = onePagePlan();
  return plan ? isOnSale(plan) : false;
};

/* ---------- SOCIAL MEDIA PLANS (monthly) ---------- */

export const socialPlans: Plan[] = [
  {
    id: "social-spark",
    name: "Spark",
    tagline: "Consistent presence without the daily effort.",
    pence: 26500,
    period: "per month",
    setup: "£125 one-off onboarding",
    bestFor: "Businesses that keep going quiet on social and want that fixed.",
    features: [
      "2 platforms of your choice",
      "12 designed posts per month",
      "Caption writing and hashtag research",
      "Content calendar approved by you monthly",
      "Scheduling and publishing handled",
      "Monthly performance report",
    ],
    excludes: ["Video production", "Paid ad management"],
    cta: { label: "Choose Spark", href: "/quote?package=social-spark" },
  },
  {
    id: "social-growth",
    name: "Growth",
    tagline: "Real momentum — content, video and engagement.",
    pence: 59500,
    period: "per month",
    setup: "£125 one-off onboarding",
    featured: true,
    bestFor: "Brands that want followers turning into actual enquiries.",
    features: [
      "3 platforms of your choice",
      "20 designed posts per month",
      "4 short-form videos or Reels per month",
      "Stories and community management",
      "We reply to comments and DMs",
      "Competitor and hashtag monitoring",
      "Monthly strategy call",
      "Detailed reporting with next-month actions",
    ],
    cta: { label: "Choose Growth", href: "/quote?package=social-growth" },
  },
  {
    id: "social-dominate",
    name: "Dominate",
    tagline: "Full-service social, including paid.",
    pence: 129500,
    period: "per month",
    setup: "Onboarding included",
    bestFor: "Businesses treating social as a primary sales channel.",
    features: [
      "Up to 5 platforms",
      "30 designed posts per month",
      "10 short-form videos or Reels per month",
      "Paid ad campaign management included",
      "Ad spend managed up to £1,500/mo",
      "Influencer outreach and partnerships",
      "Monthly on-site or remote content shoot",
      "Fortnightly strategy calls",
      "Dedicated account manager",
    ],
    cta: { label: "Choose Dominate", href: "/quote?package=social-dominate" },
  },
];

/* ---------- HOSTING PLANS (monthly, billed annually) ---------- */

export const hostingPlans: Plan[] = [
  {
    id: "host-starter",
    name: "Essential",
    tagline: "Everything a brochure site needs.",
    pence: 1200,
    period: "per month",
    note: "Billed annually · £14/mo monthly",
    bestFor: "Single small business websites.",
    features: [
      "1 website",
      "20GB NVMe SSD storage",
      "Unmetered bandwidth (fair use)",
      "Free SSL certificate",
      "Daily backups, 30-day retention",
      "Free migration from your current host",
      "99.9% uptime guarantee",
      "Email support, 1 working day",
    ],
    cta: { label: "Get Essential", href: "/quote?package=host-starter" },
  },
  {
    id: "host-business",
    name: "Business",
    tagline: "Faster servers, more headroom, priority help.",
    pence: 2600,
    period: "per month",
    note: "Billed annually · £31/mo monthly",
    featured: true,
    bestFor: "Busy sites, online stores and multi-site owners.",
    features: [
      "Up to 5 websites",
      "80GB NVMe SSD storage",
      "Global CDN included",
      "Free SSL on every domain",
      "Twice-daily backups, 60-day retention",
      "Staging environment for safe testing",
      "Malware scanning and removal",
      "Monthly updates and security patching",
      "Priority support, 4-hour response",
    ],
    cta: { label: "Get Business", href: "/quote?package=host-business" },
  },
  {
    id: "host-enterprise",
    name: "Enterprise",
    tagline: "Dedicated resources and a direct line to us.",
    pence: 6900,
    period: "per month",
    note: "Billed annually · £79/mo monthly",
    bestFor: "High-traffic platforms where downtime costs real money.",
    features: [
      "Unlimited websites",
      "250GB NVMe SSD storage",
      "Dedicated CPU and RAM allocation",
      "Hourly backups, 90-day retention",
      "Load balancing and auto-scaling",
      "Advanced WAF and DDoS protection",
      "Quarterly performance audit",
      "24/7 emergency phone line",
      "Named account manager",
    ],
    cta: { label: "Get Enterprise", href: "/quote?package=host-enterprise" },
  },
];

/* ---------- WEBSITE CARE PLANS (add-on) ---------- */

export const carePlans: Plan[] = [
  {
    id: "care-basic",
    name: "Care Basic",
    tagline: "Keep it safe and up to date.",
    pence: 3900,
    period: "per month",
    bestFor: "Sites that need looking after but change rarely.",
    features: [
      "Monthly software and plugin updates",
      "Security monitoring and patching",
      "Uptime monitoring every 60 seconds",
      "Monthly backup verification",
      "30 minutes of content edits per month",
      "Monthly health report",
    ],
    cta: { label: "Add Care Basic", href: "/quote?package=care-basic" },
  },
  {
    id: "care-plus",
    name: "Care Plus",
    tagline: "An ongoing pair of hands on your website.",
    pence: 11500,
    period: "per month",
    featured: true,
    bestFor: "Businesses that update their site regularly.",
    features: [
      "Everything in Care Basic",
      "Weekly updates and checks",
      "2 hours of content or design edits per month",
      "Monthly speed optimisation pass",
      "Broken link and form testing",
      "SEO health check each month",
      "Priority 4-hour response",
    ],
    cta: { label: "Add Care Plus", href: "/quote?package=care-plus" },
  },
];

/* ---------- DOMAIN PRICING ----------
   Benchmarked against .co.uk renewals at the major UK registrars
   (£12.99 GoDaddy / £14.39 123-Reg) and priced ~13% below.       */

export const domainPricing = [
  {
    tld: ".co.uk",
    register: "£8.49",
    renew: "£11.29",
    popular: true,
    note: "The default for UK businesses",
  },
  {
    tld: ".com",
    register: "£10.99",
    renew: "£14.49",
    popular: true,
    note: "Recognised worldwide",
  },
  {
    tld: ".uk",
    register: "£8.49",
    renew: "£11.29",
    popular: false,
    note: "Short and modern",
  },
  {
    tld: ".org.uk",
    register: "£8.49",
    renew: "£11.29",
    popular: false,
    note: "Charities and non-profits",
  },
  {
    tld: ".net",
    register: "£12.99",
    renew: "£16.49",
    popular: false,
    note: "Tech and infrastructure",
  },
  {
    tld: ".shop",
    register: "£3.99",
    renew: "£25.99",
    popular: false,
    note: "Retail and e-commerce",
  },
  {
    tld: ".io",
    register: "£34.99",
    renew: "£43.99",
    popular: false,
    note: "Startups and software",
  },
  {
    tld: ".agency",
    register: "£16.99",
    renew: "£21.99",
    popular: false,
    note: "Studios and consultancies",
  },
] as const;

export const domainIncludes = [
  "Free WHOIS privacy protection",
  "Full DNS management",
  "Registrar transfer lock",
  "Email forwarding included",
  "Auto-renewal reminders",
  "Free transfer in from any registrar",
] as const;

/* ---------- PRICING PAGE COMPARISON ---------- */

export const comparisonRows = [
  { feature: "Pages included", onePage: "1", starter: "5", business: "12", ecommerce: "Unlimited", bespoke: "Unlimited" },
  { feature: "Custom design (no templates)", onePage: true, starter: true, business: true, ecommerce: true, bespoke: true },
  { feature: "Mobile, tablet and desktop", onePage: true, starter: true, business: true, ecommerce: true, bespoke: true },
  { feature: "Enquiry form to your inbox", onePage: true, starter: true, business: true, ecommerce: true, bespoke: true },
  { feature: "Tap-to-call and WhatsApp link", onePage: true, starter: true, business: true, ecommerce: true, bespoke: true },
  { feature: "Photo or project gallery", onePage: "Small", starter: true, business: true, ecommerce: true, bespoke: true },
  { feature: "Rounds of changes included", onePage: "1", starter: "2", business: "3", ecommerce: "3", bespoke: "Per sprint" },
  { feature: "You supply text and photos", onePage: "Yes", starter: "Yes", business: "We write it", ecommerce: "We write it", bespoke: "Agreed in scope" },
  { feature: "Blog / news section", onePage: false, starter: false, business: true, ecommerce: true, bespoke: true },
  { feature: "Online payments", onePage: false, starter: false, business: false, ecommerce: true, bespoke: true },
  { feature: "Stock & order management", onePage: false, starter: false, business: false, ecommerce: true, bespoke: true },
  { feature: "Customer logins / portal", onePage: false, starter: false, business: false, ecommerce: false, bespoke: true },
  { feature: "On-page search setup", onePage: "This page", starter: "Basic", business: true, ecommerce: true, bespoke: true },
  { feature: "Domain and hosting included", onePage: "To be confirmed", starter: "Domain yr 1 + 3 months", business: "Domain yr 1 + 12 months", ecommerce: "Domain yr 1 + 12 months", bespoke: "12 months" },
  { feature: "Post-launch support", onePage: "—", starter: "30 days", business: "90 days", ecommerce: "6 months", bespoke: "12 months" },
  { feature: "Typical build time", onePage: "About 1 week", starter: "2–3 weeks", business: "3–5 weeks", ecommerce: "5–8 weeks", bespoke: "Agreed in scope" },
] as const;

/* ============================================================
   PACKAGE RESOLUTION
   ------------------------------------------------------------
   Maps any ?package= or ?service= value to a catalogue entry so
   the quote page, the enquiry email and analytics all describe
   the same thing. The price always comes from the catalogue —
   never from the query string, which a visitor can edit.
   ============================================================ */

export const allPlans = (): Plan[] => [
  ...websitePlans,
  ...socialPlans,
  ...hostingPlans,
  ...carePlans,
];

export type ResolvedPackage = {
  id: string;
  name: string;
  /** "£399 one-off", "£265 per month" — derived, never from the URL. */
  priceLine: string;
  scope: string;
  terms?: string;
  caveat?: string;
  available: boolean;
  /** Pre-ticks the matching checkbox on the quote form. */
  serviceCategory: string;
};

/** Non-catalogue entry points that still need a sensible summary. */
const serviceAliases: Record<string, { name: string; scope: string; category: string }> = {
  "web-design": { name: "Custom web design", scope: "A multi-page site designed around your business.", category: "New website" },
  "seo-content": { name: "SEO & content", scope: "Monthly search visibility work from £385 a month.", category: "SEO & content" },
  "graphic-design": { name: "Graphic design & print", scope: "Logos, brand identity and print artwork.", category: "Graphic design & print" },
  "app-development": { name: "App development", scope: "Android and iOS apps, quoted on scope.", category: "App development" },
  "ui-ux": { name: "UI/UX design", scope: "Research, wireframes and interface design.", category: "New website" },
  "social-media": { name: "Social media management", scope: "Content planned, produced and posted for you.", category: "Social media management" },
  hosting: { name: "Managed hosting", scope: "Fast UK hosting with backups and monitoring.", category: "Hosting & maintenance" },
  domains: { name: "Domain registration", scope: "Registered in your name and configured for you.", category: "Hosting & maintenance" },
  bundle: { name: "Website + social bundle", scope: "A website package alongside a monthly social plan.", category: "New website" },
};

const categoryFor = (id: string): string => {
  if (id.startsWith("social-")) return "Social media management";
  if (id.startsWith("host-") || id.startsWith("care-")) return "Hosting & maintenance";
  if (id === "ecommerce") return "E-commerce store";
  return "New website";
};

export function resolvePackage(raw: string | null | undefined): ResolvedPackage | null {
  if (!raw) return null;
  const id = raw.trim().toLowerCase();
  if (!id) return null;

  const plan = allPlans().find((candidate) => candidate.id === id);
  if (plan) {
    const price = priceOf(plan);
    const periodWord =
      plan.period === "one-off" ? "one-off" : plan.period === "project" ? "project" : plan.period;
    return {
      id: plan.id,
      name: plan.name,
      priceLine: price ? `${price} ${periodWord}` : periodWord,
      scope: plan.tagline,
      terms: plan.deposit?.label,
      caveat: plan.caveat,
      available: isOnSale(plan),
      serviceCategory: categoryFor(plan.id),
    };
  }

  const alias = serviceAliases[id];
  if (alias) {
    return {
      id,
      name: alias.name,
      priceLine: "Quoted on your requirements",
      scope: alias.scope,
      available: true,
      serviceCategory: alias.category,
    };
  }

  return null;
}

/* ---------- HELPERS ---------- */

/** "£1,725" for numeric prices, or the string as written. */
export function displayPrice(price: number | string) {
  return typeof price === "number"
    ? `£${price.toLocaleString("en-GB")}`
    : price;
}
