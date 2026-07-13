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

export const POPULAR_PLAN = "Growth";
export const POPULAR_POSITION = 3;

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

function esc(s: unknown): string {
  return String(s ?? "").replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string,
  );
}

const CHECK = `<svg class="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-cta" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export interface PlanLabels {
  startFree: string;
  getStarted: string;
  mostPopular: string;
  noCard: string;
  billedAnnually: string;
  perMonth: string;
  perYear: string;
  free: string;
  planNameFree?: string;
  planNameStarter?: string;
  planNameGrowth?: string;
  planNameScale?: string;
}
export const DEFAULT_LABELS: PlanLabels = {
  startFree: "Start free",
  getStarted: "Get started",
  mostPopular: "Most popular",
  noCard: "No credit card required",
  billedAnnually: "Billed annually · save 10%",
  perMonth: "/mo",
  perYear: "/yr",
  free: "Free",
};

function priceHtml(plan: Plan, cycle: BillingCycle, L: PlanLabels): string {
  const price = plan.prices.find((p) => p.billingCycle === cycle) ?? plan.prices[0];
  const amount = price?.value.majorAmount ?? 0;
  if (amount === 0) {
    const suffix = cycle === "monthly" ? L.perMonth : L.perYear;
    return `<div class="flex flex-wrap items-baseline gap-x-1.5">
      <span class="price-amount text-2xl sm:text-3xl xl:text-[1.6rem] font-bold leading-tight tracking-tight tabular-nums text-brand-text dark:text-brand-text-dark">$0</span>
      <span class="text-sm font-medium text-brand-text/55 dark:text-brand-text-dark/55">${esc(suffix)}</span>
    </div>
    <div class="mt-2 text-sm text-brand-text/55 dark:text-brand-text-dark/55">${esc(L.noCard)}</div>`;
  }
  const suffix = cycle === "monthly" ? L.perMonth : L.perYear;
  const note = cycle === "yearly" ? `<div class="mt-2 text-sm text-brand-text/55 dark:text-brand-text-dark/55">${esc(L.billedAnnually)}</div>` : "";
  return `<div class="flex flex-wrap items-baseline gap-x-1.5">
      <span class="price-amount text-2xl sm:text-3xl xl:text-[1.6rem] font-bold leading-tight tracking-tight tabular-nums text-brand-text dark:text-brand-text-dark" data-usd="${amount}" data-display="${esc(price!.value.display)}">${esc(price!.value.display)}</span>
      <span class="text-sm font-medium text-brand-text/55 dark:text-brand-text-dark/55">${esc(suffix)}</span>
    </div>${note}`;
}

const QUANTITY = /\d|unlimited|up to|max\b/i;

function featureLi(f: Feature): string {
  const showDesc = f.description && QUANTITY.test(f.description);
  return `<li class="flex items-start gap-2.5">${CHECK}<span class="text-brand-text/85 dark:text-brand-text-dark/85"><span class="font-medium text-brand-text dark:text-brand-text-dark">${esc(f.name)}</span>${
    showDesc ? ` <span class="opacity-60">— ${esc(f.description)}</span>` : ""
  }</span></li>`;
}

function cardHtml(plan: Plan, cycle: BillingCycle, L: PlanLabels): string {
  const popular = plan.name === POPULAR_PLAN || plan.position === POPULAR_POSITION;
  const isFree = (plan.prices.find((p) => p.billingCycle === cycle)?.value.majorAmount ?? 0) === 0;

  const nameKeys: Record<number, keyof PlanLabels> = {
    1: 'planNameFree',
    2: 'planNameStarter',
    3: 'planNameGrowth',
    4: 'planNameScale',
  };
  const planName = (nameKeys[plan.position] ? L[nameKeys[plan.position]] : undefined) || plan.name;

  const cardCls = popular
    ? "card relative flex flex-col p-6 ring-2 ring-brand-cta shadow-[0_44px_90px_-52px_rgba(20,60,20,0.5)] dark:shadow-[0_44px_90px_-44px_rgba(0,0,0,0.85)]"
    : "card flex flex-col p-6";
  const badge = popular
    ? `<span class="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-bright-green px-4 py-1 text-xs font-semibold text-dark-green shadow-md">${esc(L.mostPopular)}</span>`
    : "";
  const nameCls = popular
    ? "text-xs font-semibold uppercase tracking-[0.3em] text-dark-green dark:text-brand-cta"
    : "text-xs font-semibold uppercase tracking-[0.3em] text-brand-text/50 dark:text-brand-text-dark/50";
  const btnClass = popular ? "pro-cta" : "btn-ghost";
  const cta = isFree ? L.startFree : L.getStarted;

  return `<div class="${cardCls} text-left text-brand-text dark:text-brand-text-dark">
    ${badge}
    <div class="${nameCls}">${esc(planName)}</div>
    <div class="mt-4 min-h-[4.25rem]">${priceHtml(plan, cycle, L)}</div>
    <p class="mt-1 min-h-[4.5rem] text-sm leading-relaxed text-brand-text/65 dark:text-brand-text-dark/65">${esc(plan.description)}</p>
    <button type="button" data-plan-trigger="${esc(plan.name.toLowerCase())}" class="${btnClass} mt-6 w-full py-3 text-sm font-semibold">${esc(cta)}</button>
    <ul class="mt-7 space-y-2.5 border-t border-border-secondary pt-7 text-sm leading-snug">${plan.features.map(featureLi).join("")}</ul>
  </div>`;
}

export function renderPlansHtml(plans: Plan[], cycle: BillingCycle, labels: PlanLabels = DEFAULT_LABELS): string {
  return [...plans].sort((a, b) => a.position - b.position).map((p) => cardHtml(p, cycle, labels)).join("");
}
