/**
 * The household on the home page and the maths behind every figure shown for it.
 * Same method as the app's What-If Lab: yearly growth, a target of 25 times
 * spending, and the year the target is crossed interpolated.
 */
export const NOW = 2027;
export const AGE = 39;
export const INCOME = 110_000;
export const SPEND = 80_000;
export const HAVE = 150_000;
export const GOAL = 2046;
export const GROWTH = 0.05;

export interface Line { id: string; name: string; monthly: number }

export const ESSENTIAL: Line[] = [
  { id: "home", name: "Home", monthly: 2480 },
  { id: "groceries", name: "Groceries", monthly: 790 },
  { id: "health", name: "Health and insurance", monthly: 610 },
  { id: "car", name: "Car and fuel", monthly: 420 },
  { id: "utilities", name: "Utilities and phone", monthly: 326.67 },
];

export const DISCRETIONARY: Line[] = [
  { id: "car2", name: "Second car", monthly: 520 },
  { id: "travel", name: "Travel", monthly: 450 },
  { id: "dining", name: "Dining out", monthly: 400 },
  { id: "shopping", name: "Shopping", monthly: 300 },
  { id: "kids", name: "Kids' activities", monthly: 250 },
  { id: "subs", name: "Subscriptions", monthly: 120 },
];

export const total = (lines: Line[]) => lines.reduce((s, l) => s + l.monthly, 0);

export const usd = (n: number, decimals = 0) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Years until `have`, saving `save` a year, first reaches `target`. */
export function reach(have: number, save: number, target: number, growth: number): number {
  if (have >= target) return 0;
  let b = have;
  for (let n = 1; n <= 100; n++) {
    const before = b;
    b = b * (1 + growth) + save;
    if (b >= target) return n - 1 + (target - before) / (b - before);
  }
  return 100;
}

export const yearsAt = (spend: number, growth = GROWTH, have = HAVE) =>
  reach(have, INCOME - spend, spend * 25, growth);

/** The portfolio `t` years from now on current spending. */
export function balanceAt(t: number): number {
  const whole = Math.floor(t);
  let b = HAVE;
  for (let i = 0; i < whole; i++) b = b * (1 + GROWTH) + INCOME - SPEND;
  const next = b * (1 + GROWTH) + INCOME - SPEND;
  return b + (next - b) * (t - whole);
}

/** "3 months", "1.3 years". */
export function duration(years: number): string {
  const m = Math.round(years * 12);
  if (m < 12) return m + (m === 1 ? " month" : " months");
  return (Math.round(years * 10) / 10).toFixed(1) + " years";
}

/** The three plans the opening scene plays through. */
export const PLANS = [
  { name: "Current spending", off: 0 },
  { name: "Excluding second car", off: 520 },
  { name: "Excluding second car and travel", off: 970 },
].map(({ name, off }) => {
  const spend = SPEND - off * 12;
  return { name, spend: spend / 12, years: yearsAt(spend), portfolio: spend * 25 };
});
