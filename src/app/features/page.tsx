import type { Metadata } from "next";
import Link from "next/link";
import AppPicture from "@/components/AppPicture";
import InviteBand from "@/components/InviteBand";
import PageTop from "@/components/PageTop";
import SiteFooter from "@/components/SiteFooter";
import s from "@/components/site.module.css";

export const metadata: Metadata = {
  title: "Features — Finsava",
  description: "Retirement planning, spending, budgets, subscriptions, net worth and an AI Assistant, with what is free and what is in Pro.",
  alternates: { canonical: "/features" },
};

type Plan = "Free" | "Pro";

/** What each line says the app does is checked against the app; its plan against the app's PRO_MODULES. */
const ALSO: { name: string; plan: Plan; what: string }[] = [
  { name: "Investments", plan: "Pro", what: "Your holdings, gains and dividends from every brokerage, together." },
  { name: "Savings goals", plan: "Pro", what: "A target, a date, and whether you are on pace." },
  { name: "Health score", plan: "Free", what: "One score for your saving, spending and emergency fund." },
  { name: "Unusual spending", plan: "Free", what: "A heads-up when a category runs well above your normal." },
  { name: "Trips", plan: "Pro", what: "What each trip really cost, by day and by category." },
  { name: "Reimbursements", plan: "Pro", what: "What work owes you, tracked until it is paid back." },
  { name: "Sharing", plan: "Free", what: "Give a partner access to view, or to view and edit." },
  { name: "Other currencies", plan: "Pro", what: "Accounts in euros, pounds and more, shown in the currency you choose." },
];

export default function FeaturesPage() {
  return (
    <div className={s.page}>
      <PageTop current="Features" title="Features" lede="Your spending, your net worth and your retirement plan, in one place.">
        <Link href="/demo" className={s.cta}>Try the Demo</Link>
      </PageTop>
      <main>
        <section className={s.section}>
          <div className={s.wrap}>
            <p className="text-sm text-[var(--muted)]">Finsava, with sample data.</p>
            <div className="mt-10 space-y-20 lg:space-y-32">
              <Feature
                plan="Pro"
                name="Retirement Planning"
                picture={<AppPicture alt="Finsava's retirement screen. It reads: You are on track to retire in 21 years, in 2047, with $1,800,000 in today's dollars. A chart beneath shows savings growing in strong, typical and weak markets." wide={{ src: "/app/retire.webp", width: 1400, height: 1140 }} phone={{ src: "/app/retire-phone.webp", width: 760, height: 1110 }} />}
              >
                <p>You get a year, an amount, and how likely you are to get there.</p>
              </Feature>
              <Feature
                flip
                plan="Pro"
                name="Plan Variables"
                picture={<AppPicture className="mx-auto max-w-[440px]" alt="Three sliders: total portfolio, annual expenses and savings rate." wide={{ src: "/app/change.webp", width: 760, height: 820 }} />}
              >
                <p>Save a little more, spend a little less, retire somewhere cheaper, add Social Security or a child. The date moves as you do.</p>
              </Feature>
              <Feature
                plan="Free"
                name="Spending Overview"
                picture={<AppPicture alt="Income, expenses and what is left for the month, above a chart of income against expenses for each month of the year." wide={{ src: "/app/spending.webp", width: 1370, height: 1080 }} phone={{ src: "/app/spending-phone.webp", width: 760, height: 1240 }} />}
              >
                <p>Every account in one place, with each purchase sorted into a category for you.</p>
                <p>If one lands in the wrong place, correct it once. Finsava remembers the next time.</p>
              </Feature>
              <Feature
                flip
                plan="Free"
                name="Budget"
                picture={<AppPicture alt="A budget list showing what was spent against the limit for shopping, groceries, travel, dining and more. Shopping is over its limit, in red." wide={{ src: "/app/budget.webp", width: 1370, height: 720 }} phone={{ src: "/app/budget-phone.webp", width: 760, height: 730 }} />}
              >
                <p>Set a limit for the things that matter. See what is left, and what is running over, while there is still time to do something about it.</p>
                <p>Not sure where to set them? Finsava suggests limits from what you normally spend.</p>
              </Feature>
              <Feature
                plan="Pro"
                name="Subscriptions"
                picture={<AppPicture alt="A list of subscriptions with what each one costs per charge and per year, and when it is next due." wide={{ src: "/app/subscriptions.webp", width: 1370, height: 890 }} phone={{ src: "/app/subscriptions-phone.webp", width: 760, height: 840 }} />}
              >
                <p>Finsava finds your subscriptions and regular bills, and adds up what each one costs you in a year.</p>
                <p>You see what is due next, and when a price has gone up.</p>
              </Feature>
              <Feature
                flip
                plan="Pro"
                name="Net Worth"
                picture={<AppPicture alt="Net worth, assets, liabilities and cash, above a bar showing how much is in cash, property, investments and vehicles." wide={{ src: "/app/networth.webp", width: 1370, height: 1160 }} phone={{ src: "/app/networth-phone.webp", width: 760, height: 1120 }} />}
              >
                <p>Your home, savings, investments and loans, in one number.</p>
                <p>Finsava keeps it up to date as your balances change, so you can watch it grow.</p>
              </Feature>
            </div>
          </div>
        </section>

        <section className={s.tinted}>
          <div className={`${s.wrap} grid gap-12 lg:grid-cols-2 lg:gap-24`}>
            <div>
              <h2 className={s.h2}>AI Assistant</h2>
              <p className="mt-6 max-w-md text-lg text-[var(--muted)]">
                Answers from your own accounts, in plain words. It can suggest changes to your
                budget, and nothing changes until you say yes.
              </p>
              <p className="mt-6 text-sm text-[var(--muted)]">Included in Pro. For information and education only.</p>
            </div>
            <ul className="border-t border-[var(--foreground)] text-xl font-medium">
              {["How much did we spend on travel this year?", "Why was last month so expensive?", "Where could I find another $300 a month?"].map((q) => (
                <li key={q} className="border-b border-[var(--card-border)] py-6">&ldquo;{q}&rdquo;</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <h2 className={s.h2}>Also Included</h2>
            <dl className={`${s.quads} ${s.gap}`}>
              {ALSO.map((f) => (
                <div key={f.name}>
                  <dt className="text-xl font-semibold">{f.name}</dt>
                  <dd className="text-label mt-2 text-[var(--muted)]">{f.plan}</dd>
                  <dd className="mt-3 text-[var(--muted)]">{f.what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <InviteBand />
      <SiteFooter />
    </div>
  );
}

/** One part of the app and a picture of the screen that does it. */
function Feature({ name, plan, picture, flip = false, children }: {
  name: string; plan: Plan; picture: React.ReactNode; flip?: boolean; children: React.ReactNode;
}) {
  return (
    <div className={`grid items-center gap-8 lg:gap-24 ${flip ? "lg:grid-cols-[1.4fr_1fr]" : "lg:grid-cols-[1fr_1.4fr]"}`}>
      <div className={flip ? "lg:order-2" : ""}>
        <h3 className="text-3xl font-semibold tracking-tight">{name}</h3>
        <div className="mt-4 max-w-md space-y-4 text-lg">{children}</div>
        <p className="mt-6 text-sm">{plan === "Free" ? "Included in the free plan." : "Included in Pro."}</p>
      </div>
      <div>{picture}</div>
    </div>
  );
}
