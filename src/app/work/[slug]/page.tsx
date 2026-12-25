import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { ExampleCard } from "@/components/example-card";
import { CtaBand } from "@/components/sections/cta-band";
import { Reveal } from "@/components/reveal";
import { Button, Section, SectionHeading, Tick } from "@/components/ui";
import { Icons } from "@/components/icons";
import {
  designExamples,
  getExample,
  EXAMPLE_LABEL,
  EXAMPLE_NOTE,
} from "@/content/work";
import { onePageAvailable, entryWebsitePrice } from "@/content/pricing";

export function generateStaticParams() {
  return designExamples.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const example = getExample(slug);
  if (!example) return { title: "Example not found" };
  return {
    title: `${example.name} — ${EXAMPLE_LABEL}`,
    // Kept under ~155 chars so it is not truncated in results.
    description: `${EXAMPLE_LABEL} for ${example.sector.toLowerCase()}: ${example.title.toLowerCase()}. Designed by Apex Web Solutions UK — not a client project.`.slice(0, 155),
    alternates: { canonical: `/work/${example.slug}` },
  };
}

export default async function ExamplePage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const example = getExample(slug);
  if (!example) notFound();

  const related = designExamples.filter((e) => e.slug !== example.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`${EXAMPLE_LABEL} · ${example.sector}`}
        title={example.title}
        lead={example.summary}
        breadcrumbs={[{ label: "Work", href: "/work" }, { label: example.name }]}
      >
        <div className="flex flex-wrap gap-2">
          {example.services.map((s) => (
            <span
              key={s}
              className="rounded-full border border-gold-300/25 px-3.5 py-1.5 text-[12.5px] text-forest-100/70"
            >
              {s}
            </span>
          ))}
        </div>
      </PageHero>

      {/* The disclosure sits directly under the title, not buried at the end. */}
      <section className="border-b border-forest-800/8 bg-gold-400/[.08]">
        <div className="container-x flex items-start gap-4 py-5">
          <Icons.sparkle className="mt-0.5 size-5 shrink-0 text-gold-700" />
          <p className="text-[14.5px] leading-relaxed text-ink/80">
            <span className="font-semibold text-forest-900">
              {example.name} is a fictional business.
            </span>{" "}
            {EXAMPLE_NOTE}
          </p>
        </div>
      </section>

      {example.image && (
        <section className="relative bg-emerald-mesh pb-16 pt-16 sm:pb-20 sm:pt-20">
          <div className="container-x">
            <Reveal>
              <figure className="glass-dark overflow-hidden rounded-3xl p-2.5 shadow-[0_40px_90px_-40px_rgba(0,0,0,.75)] sm:p-3">
                <div className="mb-2.5 flex items-center gap-2 px-2 sm:mb-3">
                  <span className="size-2.5 rounded-full bg-gold-400/70" />
                  <span className="size-2.5 rounded-full bg-gold-400/40" />
                  <span className="size-2.5 rounded-full bg-gold-400/25" />
                  <span className="ml-3 flex h-6 flex-1 items-center rounded-full bg-white/6 px-3 text-[10.5px] text-forest-100/60">
                    {EXAMPLE_LABEL.toLowerCase()} · {example.sector.toLowerCase()}
                  </span>
                </div>
                <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-forest-950/60">
                  <Image
                    src={example.image}
                    alt={`${example.name} — an example website design by Apex Web Solutions UK`}
                    fill
                    priority
                    sizes="(min-width: 1280px) 1200px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="px-3 pb-1 pt-4 text-center text-[12.5px] text-forest-100/65">
                  {EXAMPLE_LABEL} — no client was involved and no results are claimed.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>
      )}

      <Section tone="cream">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.35fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <h2 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
                About this example
              </h2>
              <dl className="mt-6 space-y-5">
                {[
                  { term: "Sector", value: example.sector },
                  { term: "Services shown", value: example.services.join(", ") },
                  { term: "Status", value: `${EXAMPLE_LABEL} — not client work` },
                ].map((item) => (
                  <div key={item.term} className="border-b border-forest-800/8 pb-5">
                    <dt className="text-[12px] uppercase tracking-[0.14em] text-muted">
                      {item.term}
                    </dt>
                    <dd className="mt-1.5 text-[15.5px] font-medium text-forest-900">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <Button href="/quote" variant="forest" size="md" arrow className="mt-8">
                Get a quote like this
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-10">
            <div>
              <h2 className="text-[clamp(1.5rem,3vw,2.1rem)] leading-tight text-forest-900">
                What this design shows
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink/78">
                {example.summary}
              </p>
              <ul className="mt-7 space-y-3">
                {example.demonstrates.map((item) => (
                  <Tick key={item}>{item}</Tick>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-gold-400/30 bg-white p-8">
              <h2 className="text-[clamp(1.4rem,2.8vw,1.9rem)] leading-tight text-forest-900">
                Want something like this?
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-ink/78">
                {onePageAvailable()
                  ? `A single page in this style starts at ${entryWebsitePrice()}. If you need separate pages for each service, the five-page Starter build is £865.`
                  : "Tell us what you do and we will recommend the layout and page count that fits, with a fixed price in writing."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/websites" variant="forest" size="md" arrow>
                  Compare all websites
                </Button>
                <Button href="/quote" variant="outline" size="md">
                  Request a quote
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="white">
        <div className="container-x">
          <SectionHeading eyebrow="More examples" title="Other designs" align="left" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {related.map((e, i) => (
              <Reveal key={e.slug} delay={i * 100}>
                <ExampleCard project={e} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
