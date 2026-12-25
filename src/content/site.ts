/* ============================================================
   SITE-WIDE SETTINGS
   Edit company details, contact info and navigation here.
   ============================================================ */

export const site = {
  name: "Apex Web Solutions UK",
  legalName: "Apex Web Solutions UK Ltd",
  short: "Apex",
  tagline: "Design. Innovate. Dominate.",
  description:
    "We build, host and grow websites for UK businesses — custom web design, ready-made website packages, managed hosting and social media management, all under one roof.",
  // MUST be the host the site is actually served from. The apex domain
  // 308-redirects here, so canonicals, og:url, the sitemap, robots.txt and
  // every schema @id derive from this one value — get it wrong and every
  // page tells Google to index a URL that redirects away.
  url: "https://www.apexwebsolutionsuk.com",
  locale: "en_GB",

  /* ----------------------------------------------------------
     COMPANY REGISTRATION — fill these in when you have them.
     Leave a value as an empty string and the site quietly omits
     it; nothing breaks and no placeholder is shown to visitors.
     Used by the footer and the privacy / terms pages.
     ---------------------------------------------------------- */
  registration: {
    // Verified against Companies House record 16693584 on 24 December 2026.
    // This is a REGISTERED OFFICE, not a public premises. It must never be
    // used for LocalBusiness markup, maps or "visit us" copy.
    registeredAddress:
      "Flat 6 Braemar Court, Cumberland Place, London, England, SE6 1LD",
    companyNumber: "16693584",
    vatNumber: "", // not VAT registered
    /** Confirmed by the owner, December 2026. Drives the pricing footnote. */
    vatRegistered: false,
    jurisdiction: "England & Wales",
  },

  contact: {
    phone: "+44 7377 349883",
    phoneHref: "tel:+447377349883",
    whatsappHref: "https://wa.me/447377349883",
    email: "apexwebsolutionsuk@gmail.com",
    emailHref: "mailto:apexwebsolutionsuk@gmail.com",
    hours: "Mon–Fri, 9am – 6pm GMT",
    location: "United Kingdom",
    responseTime: "We reply to every enquiry within one working day.",
  },

  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/apex.web99/",
      handle: "@apex.web99",
    },
    {
      name: "Facebook",
      href: "https://web.facebook.com/",
      handle: "Apex Web Solutions UK",
    },
    {
      name: "TikTok",
      href: "https://www.tiktok.com/@apexwebsolutionsukltd",
      handle: "@apexwebsolutionsukltd",
    },
  ],

  /* Reseller storefront links (GoDaddy / Secureserver — plid 595502) */
  reseller: {
    domains:
      "https://www.secureserver.net/products/domain-registration?plid=595502",
    security:
      "https://www.secureserver.net/products/website-security?plid=595502",
  },
} as const;

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Websites", href: "/websites" },
  { label: "Social Media", href: "/social-media" },
  { label: "Hosting", href: "/hosting" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
] as const;

export const footerNav = [
  {
    title: "Services",
    links: [
      { label: "One-Page Website £399", href: "/one-page-website" },
      { label: "Websites for Trades", href: "/web-design-for-trades" },
      { label: "Custom Web Design", href: "/services/web-design" },
      { label: "Social Media Management", href: "/social-media" },
      { label: "SEO & Content", href: "/services/seo-content" },
      { label: "Graphic Design & Print", href: "/services/graphic-design" },
      { label: "App Development", href: "/services/app-development" },
      { label: "UI/UX Design", href: "/services/ui-ux" },
    ],
  },
  {
    title: "Buy Online",
    links: [
      { label: "Website Packages", href: "/websites" },
      { label: "Social Media Plans", href: "/social-media#plans" },
      { label: "Hosting Plans", href: "/hosting" },
      { label: "Domain Names", href: "/domains" },
      { label: "Care Plans", href: "/hosting#care" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Work", href: "/work" },
      { label: "Process", href: "/about#process" },
      { label: "Contact", href: "/contact" },
      { label: "Get a Free Quote", href: "/quote" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
      { label: "Cookie Policy", href: "/legal/cookies" },
    ],
  },
] as const;

/* Only facts we can stand behind. A project count, an average build time
   and a ranking position were removed because nothing evidences them.
   Do not add a figure here without a source the owner can produce. */
export const trustStats = [
  { value: "From £399", label: "One-page website" },
  { value: "Fixed", label: "Price agreed in writing" },
  { value: "99.9%", label: "Hosting uptime guarantee" },
  { value: "1 day", label: "We reply to enquiries" },
] as const;
