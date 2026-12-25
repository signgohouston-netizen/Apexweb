import { test } from "node:test";
import assert from "node:assert/strict";
import {
  priceOf,
  halfOf,
  resolvePackage,
  entryWebsitePrice,
  entryWebsitePlan,
  websitePlans,
  socialPlans,
  hostingPlans,
  onePagePlan,
  isOnSale,
  sparkSetupWaiver,
  sparkInitialTermPence,
} from "../src/content/pricing.ts";

const plan = (id: string) => {
  const found = [...websitePlans, ...socialPlans, ...hostingPlans].find(
    (p) => p.id === id,
  );
  assert.ok(found, `missing plan: ${id}`);
  return found;
};

/* ---------- Catalogue prices ---------- */

test("website packages carry the agreed prices", () => {
  assert.equal(priceOf(plan("one-page")), "£399");
  assert.equal(priceOf(plan("starter")), "£865");
  assert.equal(priceOf(plan("business")), "£1,725");
  assert.equal(priceOf(plan("ecommerce")), "£2,745");
  assert.equal(priceOf(plan("bespoke")), "From £5,495");
});

test("the entry price is the cheapest package on sale", () => {
  assert.equal(entryWebsitePrice(), "£399");
  assert.equal(entryWebsitePlan().id, "one-page");
});

/* ---------- Arithmetic the brief asks us to prove ---------- */

test("Starter splits 50/50 into £432.50 twice", () => {
  const starter = plan("starter");
  assert.equal(halfOf(starter.pence!), "£432.50");
  assert.equal(starter.pence! / 2 + starter.pence! / 2, 86500);
  assert.equal(starter.deposit?.label.includes("£432.50"), true);
});

test("One-Page would split into £199.50 twice", () => {
  assert.equal(halfOf(onePagePlan()!.pence!), "£199.50");
  assert.equal(19950 * 2, 39900);
});

test("year-one hosting examples add up", () => {
  const monthly = 1400; // £14 paid monthly
  const annual = 14400; // £144 paid for the year
  assert.equal(annual / 12, 1200, "£144 a year is £12 a month");
  assert.equal(plan("host-starter").pence, 1200);
  // £865 + 9 x £14 = £991
  assert.equal((86500 + 9 * monthly) / 100, 991);
  // £399 + 9 x £14 = £525
  assert.equal((39900 + 9 * monthly) / 100, 525);
});

test("Spark totals over the three-month minimum", () => {
  const spark = plan("social-spark");
  assert.equal(spark.pence, 26500);
  const setup = 12500; // £125 onboarding
  assert.equal((setup + 3 * spark.pence!) / 100, 920, "standard three-month total");
  assert.equal((3 * spark.pence!) / 100, 795, "with the setup fee waived");
});

/* ---------- Package resolution ---------- */

test("every catalogue id resolves with a price from the catalogue", () => {
  for (const id of ["one-page", "starter", "business", "ecommerce", "social-spark", "host-starter"]) {
    const resolved = resolvePackage(id);
    assert.ok(resolved, `${id} should resolve`);
    assert.equal(resolved.id, id);
    assert.ok(resolved.priceLine.length > 0);
  }
});

test("the One-Page summary shows the catalogue price, not a URL value", () => {
  const resolved = resolvePackage("one-page")!;
  assert.match(resolved.priceLine, /^£399 one-off$/);
  assert.equal(resolved.serviceCategory, "New website");
});

test("Starter carries its payment terms into the summary", () => {
  const resolved = resolvePackage("starter")!;
  assert.equal(resolved.priceLine, "£865 one-off");
  assert.ok(resolved.terms?.includes("£432.50"));
});

test("ids are matched case-insensitively and trimmed", () => {
  assert.equal(resolvePackage("  ONE-PAGE  ")?.id, "one-page");
});

test("service aliases resolve without inventing a price", () => {
  const seo = resolvePackage("seo-content")!;
  assert.equal(seo.priceLine, "Quoted on your requirements");
  assert.equal(resolvePackage("host-starter")?.id, "host-starter");
});

test("an unknown or tampered package cannot create a discount", () => {
  for (const bad of ["", "   ", "free", "one-page-£1", "starter;price=0", "../admin", null, undefined]) {
    assert.equal(resolvePackage(bad as string | null), null, `should reject: ${String(bad)}`);
  }
});

/* ---------- Pausing the pilot ---------- */

test("withdrawing One-Page promotes Starter as the entry price", () => {
  const onePage = onePagePlan()!;
  const original = onePage.available;
  try {
    onePage.available = false;
    assert.equal(isOnSale(onePage), false);
    assert.equal(entryWebsitePrice(), "£865");
    assert.equal(entryWebsitePlan().id, "starter");
    // The link must still resolve so old URLs stay useful.
    const resolved = resolvePackage("one-page");
    assert.ok(resolved);
    assert.equal(resolved.available, false);
  } finally {
    onePage.available = original;
  }
  assert.equal(entryWebsitePrice(), "£399", "restored");
});

/* ---------- Guard against reintroducing unsupported claims ---------- */

test("the One-Page offer states the unconfirmed domain and hosting caveat", () => {
  const caveat = onePagePlan()!.caveat ?? "";
  assert.match(caveat, /confirm any domain and hosting costs in writing/i);
});

test("the Spark waiver covers Starter and above, never One-Page", () => {
  assert.equal(sparkSetupWaiver.enabled, true);
  assert.deepEqual(sparkSetupWaiver.eligiblePackageIds, [
    "starter",
    "business",
    "ecommerce",
  ]);
  assert.equal(
    sparkSetupWaiver.eligiblePackageIds.includes("one-page"),
    false,
    "a £125 waiver on a £399 sale is most of the margin",
  );
});

test("both Spark term totals are correct", () => {
  assert.equal(sparkInitialTermPence(false) / 100, 920);
  assert.equal(sparkInitialTermPence(true) / 100, 795);
});
