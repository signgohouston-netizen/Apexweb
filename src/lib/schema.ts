import { site } from "@/content/site";
import { onePagePlan, isOnSale, type Plan } from "@/content/pricing";

/**
 * JSON-LD builders.
 *
 * Deliberately NOT LocalBusiness or ProfessionalService: those are
 * LocalBusiness subtypes and imply premises customers can visit. The only
 * address on file is a registered office in a private flat, so the business
 * is described as an Organization with no postal address in markup. Add
 * LocalBusiness only if a genuinely publishable trading location exists.
 */

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export function organizationSchema() {
  const { companyNumber, jurisdiction } = site.registration;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    image: `${site.url}/opengraph-image`,
    description: site.description,
    email: site.contact.email,
    telephone: site.contact.phone,
    areaServed: { "@type": "Country", name: "United Kingdom" },
    ...(companyNumber
      ? {
          identifier: {
            "@type": "PropertyValue",
            name: `Companies House (${jurisdiction}) company number`,
            value: companyNumber,
          },
        }
      : {}),
    sameAs: site.socials.map((s) => s.href),
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: site.url,
    name: site.name,
    inLanguage: "en-GB",
    publisher: { "@id": ORG_ID },
  };
}

/** Offer markup, emitted only for a package that is genuinely on sale. */
export function offerSchema(plan: Plan | undefined, url: string) {
  if (!plan || !isOnSale(plan) || plan.pence === undefined) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: plan.name,
    description: plan.tagline,
    serviceType: "Web design",
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United Kingdom" },
    offers: {
      "@type": "Offer",
      url,
      price: (plan.pence / 100).toFixed(2),
      priceCurrency: "GBP",
      availability: "https://schema.org/InStock",
      category: "One-off website build",
    },
  };
}

/** Only call this where the page actually shows a breadcrumb trail. */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export const onePageOfferSchema = () =>
  offerSchema(onePagePlan(), `${site.url}/one-page-website`);

/** Renders one or more JSON-LD blocks, skipping any that are null. */
export function jsonLd(...blocks: (object | null)[]) {
  return blocks.filter(Boolean).map((b) => JSON.stringify(b));
}
