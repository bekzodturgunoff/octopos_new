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

const PLAN_NAMES: Record<number, string> = {
  1: 'Free',
  2: 'Starter',
  3: 'Growth',
  4: 'Scale',
};

function cardHtml(plan: Plan, cycle: BillingCycle, L: PlanLabels): string {
  const popular = plan.name === POPULAR_PLAN || plan.position === POPULAR_POSITION;
  const isFree = (plan.prices.find((p) => p.billingCycle === cycle)?.value.majorAmount ?? 0) === 0;

  const planName = PLAN_NAMES[plan.position] || plan.name;

  const cardCls = popular
    ? "card relative flex flex-col gap-5 p-6 ring-2 ring-accent"
    : "card flex flex-col gap-5 p-6";
  const badge = popular
    ? `<span class="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-4 py-1 text-xs font-semibold text-accent-emphasis shadow-md">${esc(L.mostPopular)}</span>`
    : "";
  const nameCls = popular
    ? "text-sm font-semibold text-accent-emphasis"
    : "text-sm font-semibold text-on-surface-secondary";
  const cta = isFree ? L.startFree : L.getStarted;
  const btnClass = popular ? "pro-cta w-full py-3" : "btn-ghost w-full py-3";

  return `<div class="${cardCls} text-left">
    ${badge}
    <div class="${nameCls}">${esc(planName)}</div>
    <div class="flex flex-col gap-1.5">
      ${priceHtml(plan, cycle, L)}
      <p class="text-sm leading-relaxed text-on-surface-secondary">${esc(plan.description)}</p>
    </div>
    <button type="button" data-plan-trigger="${esc(plan.name.toLowerCase())}" class="${btnClass} text-sm font-semibold">${esc(cta)}</button>
    <ul class="flex flex-col gap-3 border-t border-border-secondary pt-5 text-sm leading-snug">${plan.features.map(featureLi).join("")}</ul>
  </div>`;
}

export function renderPlansHtml(plans: Plan[], cycle: BillingCycle, labels: PlanLabels = DEFAULT_LABELS): string {
  return [...plans].sort((a, b) => a.position - b.position).map((p) => cardHtml(p, cycle, labels)).join("");
}
