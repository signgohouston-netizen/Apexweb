import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { jsonLd, breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/faq";
import { Reveal } from "@/components/reveal";
import { Button, Section, SectionHeading, Tick } from "@/components/ui";
import { Icons } from "@/components/icons";
import { entryWebsitePrice, onePageAvailable } from "@/content/pricing";
import { EXAMPLE_LABEL, getExample } from "@/content/work";

const price = entryWebsitePrice();
const example = getExample("northgate-joinery")!;

export const metadata: Metadata = {
  title: { absolute: `Website Design for Tradespeople from ${price} | Apex` },
  description: `Websites for builders, plumbers, electricians, joiners, glaziers and sign makers. From ${price} for one page. Show your work, list your areas and take quote requests from a phone.`,
  alternates: { canonical: "/web-design-for-trades" },
};

const trades = [
  "Builders",
  "Plumbers",
  "Electricians",
  "Joiners & carpenters",
  "Glaziers",
  "Sign makers",
  "Roofers",
  "Landscapers",
  "Plasterers",
  "Tilers",
  "Heating engineers",
  "Decorators",
];

const journey = [
  {
    step: "They see your work",
    copy: "A neighbour recommends you, or they spot your van. The first thing they do is look you up on a phone, usually in the evening.",
    design:
      "Photos of finished jobs near the top, loading fast on mobile data.",
  },
  {
    step: "They check you cover them",
    copy: "Before anything else they want to know you actually work in their area. If they cannot tell in ten seconds, they go back to the search results.",
    design: "Areas covered written in plain words, not hidden in a footer.",
  },
  {
    step: "They size you up",
    copy: "How long have you been going? Are you insured or accredited? Does the work look like the standard they want?",
    design:
      "A short, factual introduction and any accreditations you can genuinely display.",
  },
  {
    step: "They get in touch",
    copy: "Most will ring. Some will not want to talk yet and would rather send a message — and those enquiries are lost without a form.",
    design:
      "Tap-to-call in the header, WhatsApp if you use it, and a four-field form.",
  },
];

const included = [
  "Gallery of your finished work",
  "Service list in the words customers use",
  "Areas covered, stated plainly",
  "Tap-to-call button fixed in the header",
  "WhatsApp link if you take enquiries that way",
  "Short quote form straight to your inbox",
];

const limits = [
  "One page only — separate service pages need the £865 Starter build",
  "You supply the photos and wording",
  "One consolidated round of changes",
  "No booking system, payments or customer login",
  "Copywriting, photography and logo design quoted separately",
];

const faqs = [
  {
    q: "I already get all my work from word of mouth. Why bother?",
    a: "Word of mouth still ends with someone looking you up. A recommendation sends them searching your name, and if nothing credible comes back, the lead can cool before you hear about it. A single page gives that search somewhere to land.",
  },
  {
    q: "I am not good with computers. How much do I have to do?",
    a: "Send us photos from your phone, a rough list of your services and your contact details. We do the rest. If you would rather talk it through than type it, ring us and we will take the details down.",
  },
  {
    q: "Will this get me to the top of Google?",
    a: "No one can promise that, and anyone who does is guessing. What the page does is make sure that when someone searches your business name, or finds you another way, there is something credible to land on. Ranking for competitive terms like 'plumber near me' takes ongoing SEO work, which we quote separately from £385 a month.",
  },
  {
    q: "Can I add more later?",
    a: "Yes. Plenty of trades start with one page and add separate service pages once they see which jobs they want more of. We quote the extension against what is already built rather than starting again.",
  },
];

export default function TradesPage() {
  return (
    <>
      <PageHero
        eyebrow="Websites for trades"
        title="A website that turns a recommendation into"
        accent="a phone call"
        lead={`Builders, plumbers, electricians, joiners, glaziers and sign makers. Show the work you have finished, make your areas obvious, and let people call or message you in one tap. From ${price}.`}
        breadcrumbs={[{ label: "Web design for trades" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button
            href={onePageAvailable() ? "/quote?package=one-page" : "/quote"}
            variant="gold"
            size="lg"
            arrow
          >
            {onePageAvailable() ? `Get my ${price} quote` : "Get a free quote"}
          </Button>
          <Button href="/websites" variant="light" size="lg">
            Compare all websites
          </Button>
        </div>
      </PageHero>

      {/* Trades strip */}
      <section className="border-b border-forest-800/8 bg-white py-9">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-muted">
            Built for
          </span>
          {trades.map((t) => (
            <span key={t} className="text-[14.5px] font-medium text-forest-900">
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Customer journey */}
      <Section tone="cream">
        <div className="container-x">
          <SectionHeading
            eyebrow="How a homeowner actually decides"
            title="Four moments that decide"
            accent="whether they ring you"
            lead="A customer's journey from hearing your name to getting in touch takes about ninety seconds on a phone. Each step has one job for the page to do."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {journey.map((item, i) => (
              <Reveal key={item.step} delay={(i % 2) * 90}>
                <div className="h-full rounded-3xl border border-forest-800/10 bg-white p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid size-8 place-items-center rounded-full bg-forest-800 font-display text-[14px] text-gold-300">
                      {i + 1}
                    </span>
                    <h3 className="text-[20px] leading-tight text-forest-900">
                      {item.step}
                    </h3>
                  </div>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
                    {item.copy}
                  </p>
                  <p className="mt-4 flex items-start gap-2.5 border-t border-forest-800/8 pt-4 text-[14px] leading-relaxed text-forest-800">
                    <Icons.check className="mt-0.5 size-4 shrink-0 stroke-[2.5] text-gold-500" />
                    <span>{item.design}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Labelled example */}
      <Section tone="dark">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <SectionHeading
              eyebrow={EXAMPLE_LABEL}
              title="What it looks like"
              accent="in practice"
              lead="A joinery layout we designed to show the structure: finished work high up, areas covered stated plainly, and a quote request that asks for almost nothing."
              tone="light"
              align="left"
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {included.map((item) => (
                <Tick key={item} tone="light">
                  {item}
                </Tick>
              ))}
            </ul>
            <p className="mt-7 text-[13px] leading-relaxed text-forest-100/50">
              This is a demonstration design by Apex, not a client project, and
              no results are claimed for it.{" "}
              <Link
                href="/work"
                className="text-gold-300 underline underline-offset-4"
              >
                See the other examples
              </Link>
              .
            </p>
          </Reveal>

          <Reveal delay={120}>
            <figure className="glass-dark overflow-hidden rounded-3xl p-2.5">
              <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-forest-950/60">
                <Image
                  src={example.image!}
                  alt="Example trade website design showing a project gallery, service list and quote request"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </figure>
          </Reveal>
        </div>
      </Section>

      {/* Limits — stated before the enquiry, not after */}
      <Section tone="white">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Straight about the limits"
              title={`What ${price} does not cover`}
              lead="So there are no awkward conversations later."
              align="left"
            />
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-3">
              {limits.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-forest-800/10 bg-cream/60 p-4"
                >
                  <Icons.minus className="mt-0.5 size-4 shrink-0 text-muted" />
                  <span className="text-[14.5px] leading-snug text-ink/80">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14px] leading-relaxed text-muted">
              Need separate pages for each service?{" "}
              <Link
                href="/websites"
                className="font-semibold text-forest-800 underline underline-offset-2"
              >
                The five-page Starter build is £865
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="cream">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Questions"
              title="What trades ask us"
              align="left"
            />
          </Reveal>
          <Reveal delay={120}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        eyebrow="Get started"
        title="Tell us your trade and your area"
        lead="We will come back with a fixed price and an honest view on whether one page is enough for the work you want."
        primary={{
          label: onePageAvailable()
            ? `Get my ${price} quote`
            : "Get a free quote",
          href: onePageAvailable() ? "/quote?package=one-page" : "/quote",
        }}
        secondary={{ label: "See example designs", href: "/work" }}
      />

      {jsonLd(
        breadcrumbSchema([
          { name: "Web design for trades", path: "/web-design-for-trades" },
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
