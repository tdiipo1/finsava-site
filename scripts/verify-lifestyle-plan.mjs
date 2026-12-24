/**
 * The figures the home page shows, worked out again from its own maths. The
 * page's wording and chart labels rest on these, so a changed input must be a
 * decision, not a surprise.
 */
import { AGE, DISCRETIONARY, ESSENTIAL, GOAL, HAVE, NOW, PLANS, SPEND, balanceAt, duration, total, yearsAt } from "../.verify/lib/lifestyle-plan.js";

let failures = 0;
const check = (name, got, want) => {
  const ok = got === want;
  console.log(`${ok ? "  PASS" : "  FAIL"}  ${name}: ${got}${ok ? "" : ` (expected ${want})`}`);
  if (!ok) failures++;
};
const year = (y) => Math.floor(NOW + y);
const base = yearsAt(SPEND);

console.log("\n=== Home page household ===");
check("the ledger adds up to a year's spending", ((total(ESSENTIAL) + total(DISCRETIONARY)) * 12).toFixed(0), String(SPEND));
check("retires", year(base), 2052);
check("at age", Math.floor(AGE + base), 64);
check("strong, typical, weak markets", [0.07, 0.05, 0.03].map((g) => year(yearsAt(SPEND, g))).join(" "), "2048 2052 2059");
check("scenarios play through", PLANS.map((p) => year(p.years)).join(" "), "2052 2049 2046");
check("the last scenario meets the goal", year(PLANS[2].years), GOAL);
check("the portfolio arrives at the target", Math.abs(balanceAt(base) - SPEND * 25) < 1, true);
for (const [price, delay] of [[8000, "3 months"], [25000, "8 months"], [30000, "10 months"], [45000, "1.3 years"], [100000, "2.9 years"]]) {
  check(`a $${price.toLocaleString("en-US")} purchase delays by`, duration(yearsAt(SPEND, 0.05, HAVE - price) - base), delay);
}
if (failures) { console.error(`\n${failures} failed`); process.exit(1); }
console.log("\nAll good.");
