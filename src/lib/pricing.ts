// Pricing plans pulled from the kdsx-dash-v2 backend (GET {API}/plans.get).
// The endpoint is public (no auth). CORS only allows the octopos.uz origin, so
// live fetch works in production; FALLBACK_PLANS below (a snapshot of the live
// response) is used for local dev, offline, or if the API is unreachable.
//
// This module is imported both server-side (SSR the fallback for SEO / no
// flash) and client-side (live upgrade + billing-cycle toggle). Keep it pure —
// no DOM, no Astro APIs. Currency conversion lives in PricingTable.astro's
// script since it needs browser Intl/navigator.

export const API_URL: string =
  (import.meta as any).env?.PUBLIC_API_URL || "https://api.octopos.uz";

export type BillingCycle = "monthly" | "yearly";

export interface PriceValue {
  majorAmount: number;
  currency: string;
  display: string;
}
export interface Price {
  billingCycle: BillingCycle;
  value: PriceValue;
}
export interface Feature {
  name: string;
  description: string;
}
export interface Plan {
  id: string;
  name: string;
  description: string;
  position: number;
  prices: Price[];
  features: Feature[];
}

// The plan highlighted as "most popular" (dash's core plan for growing chains).
export const POPULAR_PLAN = "Growth";

export const FALLBACK_PLANS: Plan[] = [
  {
    id: "b4ebde1c-407f-532f-b070-29b893f21458",
    name: "Free",
    description: "Perfect for trying out the platform.",
    position: 1,
    prices: [
      { billingCycle: "monthly", value: { majorAmount: 0, currency: "USD", display: "$0.00" } },
      { billingCycle: "yearly", value: { majorAmount: 0, currency: "USD", display: "$0.00" } },
    ],
    features: [
      { name: "Orders", description: "Max 200 orders per month" },
      { name: "Locations", description: "1 location" },
      { name: "Menu Items", description: "Up to 5 menu items" },
      { name: "POS", description: "Point of Sale system for processing orders" },
      { name: "QR Menu", description: "Order, call waiter, request bill, leave feedback via QR code" },
      { name: "Order Display", description: "Customers see their order preparation status on a big screen" },
      { name: "Pricing Adjustments", description: "Discounts and surcharges on orders" },
      { name: "Floor Plan", description: "Manage floors, sections, and tables" },
    ],
  },
  {
    id: "797d4d54-c70c-5334-86cd-b85bd159101a",
    name: "Starter",
    description: "Perfect for cafés, food trucks, bakeries, single-location restaurants.",
    position: 2,
    prices: [
      { billingCycle: "monthly", value: { majorAmount: 29, currency: "USD", display: "$29.00" } },
      { billingCycle: "yearly", value: { majorAmount: 313.2, currency: "USD", display: "$313.20" } },
    ],
    features: [
      { name: "Orders", description: "Unlimited orders" },
      { name: "Locations", description: "1 location" },
      { name: "POS", description: "Point of Sale system for processing orders" },
      { name: "QR Menu", description: "Order, call waiter, request bill, leave feedback via QR code" },
      { name: "Order Display", description: "Customers see their order preparation status on a big screen" },
      { name: "Pricing Adjustments", description: "Discounts and surcharges on orders" },
      { name: "Floor Plan", description: "Manage floors, sections, and tables" },
      { name: "Tax Management", description: "Configure tax groups and rates" },
      { name: "Notifications", description: "Order alerts via channels and rules" },
      { name: "Kitchen Display", description: "Display orders in the kitchen in real-time" },
      { name: "Basic Reports", description: "Essential reports for your business" },
      { name: "Basic Support", description: "Email and chat support" },
    ],
  },
  {
    id: "e322eb72-b9dc-5abe-8d3d-eaa903ffce81",
    name: "Growth",
    description: "Your core plan for growing restaurants and chains.",
    position: 3,
    prices: [
      { billingCycle: "monthly", value: { majorAmount: 79, currency: "USD", display: "$79.00" } },
      { billingCycle: "yearly", value: { majorAmount: 853.2, currency: "USD", display: "$853.20" } },
    ],
    features: [
      { name: "Orders", description: "Unlimited orders" },
      { name: "Locations", description: "Up to 3 locations" },
      { name: "POS", description: "Point of Sale system for processing orders" },
      { name: "QR Menu", description: "Order, call waiter, request bill, leave feedback via QR code" },
      { name: "Order Display", description: "Customers see their order preparation status on a big screen" },
      { name: "Pricing Adjustments", description: "Discounts and surcharges on orders" },
      { name: "Floor Plan", description: "Manage floors, sections, and tables" },
      { name: "Tax Management", description: "Configure tax groups and rates" },
      { name: "Notifications", description: "Order alerts via channels and rules" },
      { name: "Payroll", description: "Time tracking and payroll runs" },
      { name: "Finance", description: "Ledger, transactions, and expense management" },
      { name: "Kitchen Display", description: "Display orders in the kitchen in real-time" },
      { name: "Basic Reports", description: "Essential reports for your business" },
      { name: "Basic Support", description: "Email and chat support" },
      { name: "Inventory", description: "Track and manage your inventory" },
      { name: "Staff Permissions", description: "Manage staff access and roles" },
      { name: "Advanced Analytics", description: "In-depth analytics and insights" },
    ],
  },
  {
    id: "febc95eb-0989-5aa7-898b-4fcdb7447864",
    name: "Scale",
    description: "Built for growing chains, multi-city café groups, and 4–10 locations.",
    position: 4,
    prices: [
      { billingCycle: "monthly", value: { majorAmount: 149, currency: "USD", display: "$149.00" } },
      { billingCycle: "yearly", value: { majorAmount: 1609.2, currency: "USD", display: "$1,609.20" } },
    ],
    features: [
      { name: "Orders", description: "Unlimited orders" },
      { name: "Locations", description: "Up to 10 locations" },
      { name: "POS", description: "Point of Sale system for processing orders" },
      { name: "QR Menu", description: "Order, call waiter, request bill, leave feedback via QR code" },
      { name: "Order Display", description: "Customers see their order preparation status on a big screen" },
      { name: "Pricing Adjustments", description: "Discounts and surcharges on orders" },
      { name: "Floor Plan", description: "Manage floors, sections, and tables" },
      { name: "Tax Management", description: "Configure tax groups and rates" },
      { name: "Notifications", description: "Order alerts via channels and rules" },
      { name: "Payroll", description: "Time tracking and payroll runs" },
      { name: "Finance", description: "Ledger, transactions, and expense management" },
      { name: "Kitchen Display", description: "Display orders in the kitchen in real-time" },
      { name: "Inventory", description: "Track and manage your inventory" },
      { name: "Staff Permissions", description: "Manage staff access and roles" },
      { name: "Advanced Analytics", description: "In-depth analytics and insights" },
      { name: "Centralized Reporting", description: "Consolidated reports across locations" },
      { name: "Shared Inventory", description: "Share inventory across multiple locations" },
      { name: "Multi-location Management", description: "Manage all locations from one dashboard" },
      { name: "Priority Support", description: "Priority email, chat, and phone support" },
    ],
  },
];

// Escape API-sourced text before dropping it into innerHTML (trust boundary).
function esc(s: unknown): string {
  return String(s ?? "").replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string,
  );
}

const CHECK = `<svg class="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-cta" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Translatable labels for the plan-card chrome (plan names & features stay in
// the API language, matching dash-v2). Passed in by the caller; defaults to
// English so the module works without wiring.
export interface PlanLabels {
  startFree: string;
  getStarted: string;
  mostPopular: string;
  noCard: string;
  billedAnnually: string;
  perMonth: string;
  perYear: string;
}
export const DEFAULT_LABELS: PlanLabels = {
  startFree: "Start free",
  getStarted: "Get started",
  mostPopular: "Most popular",
  noCard: "No credit card required",
  billedAnnually: "Billed annually · save 10%",
  perMonth: "/mo",
  perYear: "/yr",
};

function priceHtml(plan: Plan, cycle: BillingCycle, L: PlanLabels): string {
  const price = plan.prices.find((p) => p.billingCycle === cycle) ?? plan.prices[0];
  const amount = price?.value.majorAmount ?? 0;
  if (amount === 0) {
    return `<div class="mt-4 text-3xl sm:text-4xl font-bold leading-none text-brand-cta-text dark:text-brand-text-dark">Free</div>
      <div class="mt-2 text-sm text-brand-text/60 dark:text-brand-text-dark/60">${esc(L.noCard)}</div>`;
  }
  const suffix = cycle === "monthly" ? L.perMonth : L.perYear;
  const note = cycle === "yearly" ? `<div class="mt-2 text-sm text-brand-text/60 dark:text-brand-text-dark/60">${esc(L.billedAnnually)}</div>` : "";
  // Sized to fit long localized amounts (e.g. UZS 1,810,000) without clipping
  // against the card's overflow:hidden.
  return `<div class="mt-4 flex items-baseline gap-1 whitespace-nowrap">
      <span class="price-amount text-2xl sm:text-3xl font-bold leading-none tracking-tight tabular-nums text-brand-cta-text dark:text-brand-text-dark" data-usd="${amount}" data-display="${esc(price!.value.display)}">${esc(price!.value.display)}</span>
      <span class="text-sm font-normal text-brand-text/60 dark:text-brand-text-dark/60">${esc(suffix)}</span>
    </div>${note}`;
}

// Show the description only when it carries a real limit/quantity (e.g. "Up to 3
// locations", "Unlimited orders"). Toggle features render as just the name, so
// cards stay scannable instead of wrapping verbose prose over three lines each.
const QUANTITY = /\d|unlimited|up to|max\b/i;

function cardHtml(plan: Plan, cycle: BillingCycle, L: PlanLabels): string {
  const popular = plan.name === POPULAR_PLAN;
  const isFree = (plan.prices.find((p) => p.billingCycle === cycle)?.value.majorAmount ?? 0) === 0;
  const ring = popular ? " ring-2 ring-brand-cta/60" : "";
  const ribbon = popular
    ? `<span class="pro-ribbon px-3 py-1 text-xs font-semibold">${esc(L.mostPopular)}</span>`
    : "";
  const btnClass = popular ? "pro-cta" : "btn-ghost";
  const cta = isFree ? L.startFree : L.getStarted;
  const features = plan.features
    .map((f) => {
      const showDesc = f.description && QUANTITY.test(f.description);
      return `<li class="flex items-start gap-2.5">${CHECK}<span class="text-brand-text/85 dark:text-brand-text-dark/85"><span class="font-medium text-brand-text dark:text-brand-text-dark">${esc(f.name)}</span>${
        showDesc ? ` <span class="opacity-60">— ${esc(f.description)}</span>` : ""
      }</span></li>`;
    })
    .join("");
  return `<div class="surface-card flex flex-col p-6 text-left text-brand-text dark:text-brand-text-dark${ring}">
    <div class="flex items-center justify-between gap-2">
      <div class="text-xs font-semibold uppercase tracking-[0.3em] text-brand-cta-text dark:text-brand-cta-text-dark">${esc(plan.name)}</div>
      ${ribbon}
    </div>
    ${priceHtml(plan, cycle, L)}
    <p class="mt-3 min-h-[3rem] text-sm leading-relaxed text-brand-text/70 dark:text-brand-text-dark/70">${esc(plan.description)}</p>
    <button type="button" data-plan-trigger="${esc(plan.name.toLowerCase())}" class="${btnClass} mt-6 w-full py-3 text-sm font-semibold">${esc(cta)}</button>
    <ul class="mt-6 space-y-2 border-t border-brand-cta/10 pt-6 text-sm leading-snug">${features}</ul>
  </div>`;
}

// Render the plan grid as an HTML string (SSR + client re-render use the same fn).
export function renderPlansHtml(plans: Plan[], cycle: BillingCycle, labels: PlanLabels = DEFAULT_LABELS): string {
  return [...plans].sort((a, b) => a.position - b.position).map((p) => cardHtml(p, cycle, labels)).join("");
}
