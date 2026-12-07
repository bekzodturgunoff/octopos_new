/**
 * Plan prices in so'm, a month: what the API master DB holds (plan_prices.rates, UZS in tiyin;
 * Starter 35 000 000 tiyin = 350 000 so'm). The public plans API sends USD only, so the so'm
 * figures for structured data and the solution pages' key facts live here, in one place.
 * Plans differ by how many branches (locations) they cover, not by tills.
 */
export const PLANS_UZS = [
  { name: "Free", price: 0, branches: 1 },
  { name: "Starter", price: 350_000, branches: 1 },
  { name: "Growth", price: 950_000, branches: 3 },
  { name: "Scale", price: 1_790_000, branches: 5 },
] as const;

/** Cheapest paid plan, a month. */
export const FROM_UZS = PLANS_UZS.filter((p) => p.price > 0).reduce((a, b) => (b.price < a.price ? b : a)).price;

/** 350000 → "350 000" (thin spaces aside, the site writes so'm with plain spaces). */
export const fmtUzs = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
