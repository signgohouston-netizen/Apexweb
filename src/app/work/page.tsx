import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ExampleCard } from "@/components/example-card";
import { CtaBand } from "@/components/sections/cta-band";
import { ProcessSection } from "@/components/sections/process";
import { Reveal } from "@/components/reveal";
import { Button, Section } from "@/components/ui";
import { Icons } from "@/components/icons";
import { designExamples, EXAMPLE_NOTE } from "@/content/work";
import { entryWebsitePrice } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Example Website Designs",
  description:
    "Example website designs by Apex Web Solutions UK for trades, hospitality, professional services, retail, fitness and care. See the layouts before you commit.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Example designs"
        title="See the work before"
        accent="you commit"
        lead="Six designs showing how we lay out a site for different kinds of business. Look at the structure, the typography and where the enquiry sits — that is what you are buying."
        breadcrumbs={[{ label: "Work" }]}
      >
        <Button href="/quote" variant="gold" size="lg" arrow>
          Start your project
        </Button>
      </PageHero>

      {/* Unmissable, and placed before the examples rather than after them. */}
      <section className="border-b border-forest-800/8 bg-gold-400/[.08]">
        <div className="container-x flex items-start gap-4 py-5">
          <Icons.sparkle className="mt-0.5 size-5 shrink-0 text-gold-600" />
          <p className="text-[14.5px] leading-relaxed text-ink/80">
            <span className="font-semibold text-forest-900">
              These are demonstration designs, not client projects.
            </span>{" "}
            {EXAMPLE_NOTE} Apex Web Solutions UK Ltd was incorporated in September
            2025 — as client work is completed and permission given, real case
            studies will replace these.
          </p>
        </div>
      </section>

      <Section tone="cream">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {designExamples.map((example, i) => (
            <Reveal key={example.slug} delay={(i % 3) * 100}>
              <ExampleCard project={example} className="h-full" />
            </Reveal>
          ))}
        </div>
      </Section>

      <ProcessSection />

      <CtaBand
        eyebrow="Your turn"
        title="Want one of these for your business?"
        lead={`Tell us what you do and we will say which layout fits and what it costs. One-page sites start at ${entryWebsitePrice()}.`}
      />
    </>
  );
}
