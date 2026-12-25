import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { jsonLd, onePageOfferSchema, breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/page-hero";
import { PricingCard } from "@/components/pricing-card";
import { VatNote } from "@/components/vat-note";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/faq";
import { Reveal } from "@/components/reveal";
import { Button, Section, SectionHeading, Tick } from "@/components/ui";
import { Icons } from "@/components/icons";
import { onePagePlan, onePageAvailable, priceOf } from "@/content/pricing";
import { EXAMPLE_LABEL } from "@/content/work";

const plan = onePagePlan()!;
const price = priceOf(plan);

export const metadata: Metadata = {
  title: { absolute: `One-Page Website Design for ${price} | Apex` },
  description: `A ${price} one-page website for UK small businesses. See what's included, what you supply, what it excludes and when a five-page site is the better choice.`,
  alternates: { canonical: "/one-page-website" },
};

const suits = [
  "You do one main thing, in one area — a trade, a salon, a café, a single-site service",
  "People already hear about you and just need somewhere to check you out",
  "You want somewhere to send people from Instagram, Facebook or a van sign",
  "You need to look established quickly without a long project",
];

const insteadChooseFive = [
  "You offer several distinct services and want to be found for each separately",
  "You need a blog, case studies or news to build up over time",
  "You serve several towns and want a page that speaks to each",
  "You want us to write the copy rather than supplying your own",
];

const youSupply = [
  {
    icon: Icons.palette,
    title: "Your logo",
    copy: "Any usable format. If you only have a photo of a sign, tell us and we will advise.",
  },
  {
    icon: Icons.sparkle,
    title: "Your wording",
    copy: "A short paragraph about the business and a list of your services. Rough notes are fine — we tidy the grammar, we do not rewrite from scratch.",
  },
  {
    icon: Icons.browser,
    title: "6–12 photos",
    copy: "Finished jobs, your premises, your team. Phone photos are fine if they are well lit.",
  },
  {
    icon: Icons.phoneCall,
    title: "Your details",
    copy: "Phone, email, areas covered, opening hours, and whether you use WhatsApp for enquiries.",
  },
];

const sections = [
  "Header with your logo, phone number and a tap-to-call button",
  "Opening statement: what you do and who for",
  "Services list, written so people can scan it",
  "Gallery of your work",
  "Areas you cover",
  "Short enquiry form that goes straight to your inbox",
  "Footer with hours, contact details and company information",
];

const checklist = [
  "Your business name spelled exactly as you want it to appear",
  "The phone number you actually answer",
  "An email address you check daily",
  "Your service list, in the order that matters most",
  "The areas or postcodes you cover",
  "6–12 photos of real work, saved at full size",
  "Your logo file, or a clear photo of your signage",
  "Opening hours, including whether you work weekends",
  "Whether you want WhatsApp enquiries as well as calls",
  "Any accreditations you are entitled to display",
];

const faqs = [
  {
    q: `What exactly do I get for ${price}?`,
    a: `One responsive page designed for your business, covering an introduction, your services, a small gallery, the areas you cover and your contact details, with tap-to-call, an optional WhatsApp link and a short enquiry form. The page title, description, headings and image descriptions are set up for search. One consolidated round of changes is included.`,
  },
  {
    q: "What is not included?",
    a: "Extra pages, an online shop, payments, bookings, a blog, custom integrations, original copywriting, photography and open-ended changes. Any of those can be quoted in writing — none of them are assumed.",
  },
  {
    q: "What does 'one round of changes' mean?",
    a: "You see the finished page, send us your comments in one go, and we make those changes. It keeps the price where it is. Further rounds are quoted before we do them, so you are never billed by surprise.",
  },
  {
    q: "What will it cost me beyond the build?",
    a: `${plan.caveat ?? ""} Hosting is £14 a month, or £144 a year which works out at £12 a month. A domain is a separate yearly cost. We confirm every figure in writing before you decide.`,
  },
  {
    q: "Can I add more pages later?",
    a: "Yes. If you outgrow one page we can extend it into a multi-page site — the five-page Starter build is £865. We will quote the difference based on what already exists rather than starting again.",
  },
  {
    q: "How long does it take?",
    a: "About a week from the point your text and photos arrive. The wait is almost always content, which is why we send a checklist on day one.",
  },
];

export default function OnePageWebsitePage() {
  if (!onePageAvailable()) {
    return (
      <>
        <PageHero
          eyebrow="One-page websites"
          title="This offer is paused"
          accent="right now"
          lead="We are not taking new one-page bookings at the moment. Our five-page Starter site is £865 and includes copy guidance, a domain for the first year and three months of hosting."
          breadcrumbs={[{ label: "One-Page Website" }]}
        >
          <div className="flex flex-wrap gap-3">
            <Button href="/websites" variant="gold" size="lg" arrow>
              Compare all websites
            </Button>
            <Button href="/quote" variant="light" size="lg">
              Ask what fits
            </Button>
          </div>
        </PageHero>
        <CtaBand />
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={`One-page websites · ${price}`}
        title={`One professional page for your business,`}
        accent={price}
        lead="Give customers a place to see your work, check where you operate and contact you from their phone. You supply your wording, logo and photos. We design the page and connect your enquiry form."
        breadcrumbs={[{ label: "One-Page Website" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/quote?package=one-page" variant="gold" size="lg" arrow>
            Get my {price} quote
          </Button>
          <Button href="/websites" variant="light" size="lg">
            Compare all websites
          </Button>
        </div>
      </PageHero>

      {/* Who it fits */}
      <Section tone="cream">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Is this you?"
              title="When one page is"
              accent="the right call"
              align="left"
            />
            <ul className="mt-8 space-y-3.5">
              {suits.map((item) => (
                <Tick key={item}>{item}</Tick>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Be honest with yourself"
              title="When to choose"
              accent="five pages instead"
              align="left"
            />
            <ul className="mt-8 space-y-3.5">
              {insteadChooseFive.map((item) => (
                <Tick key={item}>{item}</Tick>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border border-forest-800/12 bg-white p-6">
              <p className="text-[14.5px] leading-relaxed text-muted">
                If two or more of those apply, the five-page{" "}
                <Link
                  href="/websites"
                  className="font-semibold text-forest-800 underline underline-offset-2"
                >
                  Starter site at £865
                </Link>{" "}
                will serve you better. We would rather tell you now than sell
                you a page you outgrow in three months.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* What you supply */}
      <Section tone="dark">
        <div className="container-x">
          <SectionHeading
            eyebrow="Your side of it"
            title="Four things we need"
            accent="from you"
            lead="The build is quick. Gathering content is what slows projects down, so here is exactly what to have ready."
            tone="light"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {youSupply.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="glass-dark h-full rounded-3xl p-7">
                  <span className="grid size-11 place-items-center rounded-xl border border-gold-300/25 text-gold-300">
                    <item.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-[19px] leading-tight text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-forest-100/65">
                    {item.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Layout + price */}
      <Section tone="white">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <SectionHeading
              eyebrow="The layout"
              title="How the page is"
              accent="put together"
              lead="One page, ordered so a customer can get from 'who are these people' to 'how do I contact them' without hunting."
              align="left"
            />
            <ol className="mt-8 space-y-3">
              {sections.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-4 rounded-2xl border border-forest-800/10 bg-cream/60 p-4"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-forest-800 font-display text-[13px] text-gold-300">
                    {i + 1}
                  </span>
                  <span className="text-[14.5px] leading-snug text-ink/80">
                    {item}
                  </span>
                </li>
              ))}
            </ol>

            <figure className="mt-10 overflow-hidden rounded-3xl border border-forest-800/10">
              <div className="relative aspect-16/10 bg-forest-900">
                <Image
                  src="/work/northgate-joinery.jpg"
                  alt="An example of a one-page style layout designed by Apex Web Solutions UK"
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="bg-white px-5 py-3.5 text-[12.5px] text-muted">
                {EXAMPLE_LABEL} — designed by Apex to show the layout. Not a
                client project.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={120} className="lg:sticky lg:top-28">
            <PricingCard plan={plan} />
            <VatNote className="mt-5" />
          </Reveal>
        </div>
      </Section>

      {/* Checklist */}
      <Section tone="cream">
        <div className="container-x">
          <SectionHeading
            eyebrow="Before you enquire"
            title="A checklist you can"
            accent="use right now"
            lead="Have these ten things to hand and your page can be live in about a week. You do not need all of them to request a quote."
          />
          <Reveal className="mx-auto mt-14 max-w-3xl">
            <ol className="grid gap-3 sm:grid-cols-2">
              {checklist.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-forest-800/10 bg-white p-4"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-forest-800/20 text-[11px] font-bold text-muted">
                    {i + 1}
                  </span>
                  <span className="text-[14px] leading-snug text-ink/80">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="white">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Questions"
              title={`The ${price} package, answered`}
              lead="What is in, what is out, and what it costs you after launch."
              align="left"
            />
            <Button
              href="/quote?package=one-page"
              variant="forest"
              size="md"
              arrow
              className="mt-8"
            >
              Get my {price} quote
            </Button>
          </Reveal>
          <Reveal delay={120}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        eyebrow="Ready when you are"
        title={`One page, ${price}, live in about a week`}
        lead="Send us what you do and we will tell you honestly whether one page is enough — including when it is not."
        primary={{
          label: `Get my ${price} quote`,
          href: "/quote?package=one-page",
        }}
        secondary={{ label: "Compare all websites", href: "/websites" }}
      />

      {jsonLd(
        onePageOfferSchema(),
        breadcrumbSchema([
          { name: "One-Page Website", path: "/one-page-website" },
        ]),
      ).map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: block }}
        />
      ))}
    </>
  );
}
