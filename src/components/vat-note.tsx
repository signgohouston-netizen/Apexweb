import { site } from "@/content/site";

/**
 * One place to state the tax position, so it can never say two things on two
 * pages. Renders nothing if the business becomes VAT registered — at that
 * point every price needs relabelling, which is a deliberate decision rather
 * than something this note should paper over.
 */
export function VatNote({ className = "" }: { className?: string }) {
  if (site.registration.vatRegistered) return null;
  return (
    <p className={`text-[13px] leading-relaxed text-muted ${className}`}>
      Apex Web Solutions UK Ltd is not VAT registered, so no VAT is added — the
      price you see is the price you pay.
    </p>
  );
}
