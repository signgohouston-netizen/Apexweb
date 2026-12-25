import { Reveal } from "@/components/reveal";
import { Section, SectionHeading } from "@/components/ui";
import { Icons } from "@/components/icons";
import { site } from "@/content/site";

/**
 * Replaces the previous testimonials block.
 *
 * Every quote on this site was written in-house for a company incorporated in
 * September 2025, so none of it could be attributed to a real client. Rather
 * than invent endorsements, this section states commitments a customer can
 * hold us to and check against the terms page.
 */
const commitments = [
  {
    icon: Icons.check,
    title: "A fixed price, in writing",
    copy: "You get an itemised quote before anything starts. If the scope does not change, neither does the price — and anything extra is quoted and agreed before we do it.",
  },
  {
    icon: Icons.shield,
    title: "You own everything",
    copy: "The domain is registered in your name. Once the final invoice is settled, the design, code and content are yours outright, along with every account we set up for you.",
  },
  {
    icon: Icons.clock,
    title: "A reply within one working day",
    copy: `Every enquiry gets an answer from a person, usually the same day. ${site.contact.hours}.`,
  },
  {
    icon: Icons.headset,
    title: "The people who built it answer the phone",
    copy: "No ticket queue and no account manager relaying messages. You speak to whoever worked on your site.",
  },
  {
    icon: Icons.sparkle,
    title: "An honest recommendation",
    copy: "If a cheaper package does the job, we will say so. We would rather lose the difference than sell you pages you do not need.",
  },
  {
    icon: Icons.globe,
    title: "No lock-in",
    copy: "Hosting and care plans are month to month after any agreed minimum term. If you ever want to move elsewhere, we will help you pack.",
  },
];

export function CommitmentsSection() {
  return (
    <Section tone="cream">
      <div className="container-x">
        <SectionHeading
          eyebrow="What you can hold us to"
          title="No testimonials yet."
          accent="Commitments instead."
          lead="We started trading in 2025 and would rather show you what we promise in writing than publish reviews we cannot evidence. These terms are in every quote we send."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {commitments.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 90}>
              <div className="group h-full rounded-3xl border border-forest-800/10 bg-white p-7 transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-gold-400/45 hover:shadow-[0_28px_60px_-30px_rgba(11,59,45,.4)]">
                <span className="grid size-12 place-items-center rounded-2xl bg-forest-800 text-gold-300 transition-colors duration-500 group-hover:bg-gold-400 group-hover:text-forest-950">
                  <item.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-[20px] leading-tight text-forest-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                  {item.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
