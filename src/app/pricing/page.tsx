import type { Metadata } from "next";
import InviteBand from "@/components/InviteBand";
import PageTop from "@/components/PageTop";
import SiteFooter from "@/components/SiteFooter";
import s from "@/components/site.module.css";

export const metadata: Metadata = {
  title: "Pricing — Finsava",
  description:
    "Simple, transparent pricing. Start free or unlock the full suite with Pro.",
};

const basicFeatures = [
  "Dashboard — your money at a glance",
  "Transactions, searchable and editable",
  "Budget planning",
  "Bank sync via SimpleFin",
  "Categorization that learns your corrections",
  "AI insights that run on our own hardware",
  "Debt payoff planning",
  "CSV import",
];

const proFeatures = [
  "Everything in Free, plus:",
  "Plaid bank sync (12,000+ banks)",
  "AI Assistant powered by Claude",
  "FIRE Planning Lab — 5 withdrawal strategies, tested against markets back to 1871",
  "Analytics and spending forecasts",
  "Savings goals",
  "Net worth tracking",
  "Investment tracking",
  "Subscriptions and recurring charge detection",
  "Trips, with what each one really cost",
  "Reimbursements, tracked until they are paid back",
  "Multi-currency (18 currencies)",
  "Merchant cleanup and filter rules",
];

export default function PricingPage() {
  return (
    <div className={s.page}>
      <PageTop
        current="Pricing"
        title="Simple, transparent pricing"
        lede="Start free with core budgeting or unlock the full FIRE planning suite with Pro. No hidden fees, cancel anytime."
      />

      {/* Pricing Cards */}
      <section className={s.section}>
        <div className={`${s.wrap} grid gap-8 lg:grid-cols-2 lg:gap-10`}>
          {/* Basic Tier */}
          <div className="flex flex-col rounded-3xl border border-[#94a3b8] p-7 sm:p-10">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold">Free</h2>
              <div className="mt-6 flex items-baseline gap-1">
                <span className={`text-figure ${s.big}`}>$0</span>
                <span className="text-[var(--muted)]">/forever</span>
              </div>
              <p className="mt-3 text-[var(--muted)]">
                Core budgeting, bank sync, and smart categorization. No credit card required.
              </p>
            </div>

            <FeatureList features={basicFeatures} color="var(--income)" />

            <a
              href="/#waitlist"
              className="mt-auto flex min-h-[54px] w-full items-center justify-center rounded-full border border-[#94a3b8] font-semibold transition-colors hover:border-[var(--primary)] hover:text-[var(--link)]"
            >
              Request an invite
            </a>
          </div>

          {/* Pro Tier */}
          <div className="relative flex flex-col rounded-3xl border-2 border-[var(--primary)] p-7 sm:p-10">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="text-label rounded-full bg-[var(--primary)] px-4 py-1.5 text-white">
                Full access
              </span>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-semibold">Pro</h2>
              <div className="mt-6 flex items-baseline gap-1">
                <span className={`text-figure ${s.big}`}>$9.99</span>
                <span className="text-[var(--muted)]">/mo</span>
              </div>
              <p className="mt-3 text-[var(--muted)]">
                Full suite with AI assistant, financial planning, and investment tracking.
              </p>
            </div>

            <FeatureList features={proFeatures} color="var(--link)" />

            <a
              href="/#waitlist"
              className="mt-auto flex min-h-[54px] w-full items-center justify-center rounded-full bg-[var(--primary)] font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
            >
              Request an invite
            </a>
          </div>
        </div>
      </section>

      {/* FAQ / Comparison */}
      <section className={s.tinted}>
        <div className={`${s.wrap} grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24`}>
          <h2 className={s.h2}>Frequently Asked Questions</h2>
          <div className="border-t border-[var(--foreground)]">
            <FaqItem
              question="What does Pro add over Free?"
              answer="Pro unlocks the full suite: Plaid bank sync (12,000+ institutions), Claude AI assistant, financial planning tools (FIRE Planning Lab, savings goals, debt payoff), investment tracking, net worth tracking, forecasting and analytics, trips and reimbursements, multi-currency support (18 currencies), and merchant cleanup. Free covers core budgeting with SimpleFin bank sync and local Gemma AI insights; Pro is the complete financial toolkit."
            />
            <FaqItem
              question="Can I switch between tiers?"
              answer="Yes. Your data format is the same across all tiers. Upgrading instantly unlocks the additional features, and you can downgrade at any time."
            />
            <FaqItem
              question="How do I get access?"
              answer="Finsava is currently in a closed pilot: join the waitlist and we send invites in waves. Every invite starts with a 14-day free trial of Pro — no credit card required. Free is $0 forever; Pro is $9.99/mo."
            />
          </div>
        </div>
      </section>

      <InviteBand />
      <SiteFooter />
    </div>
  );
}

function FeatureList({ features, color }: { features: string[]; color: string }) {
  return (
    <ul className="mb-10 flex-1 space-y-3">
      {features.map((feature, idx) => (
        <li
          key={feature}
          className={`flex items-start gap-3 text-base leading-normal ${
            idx === 0 && feature.startsWith("Everything") ? "text-[var(--muted)]" : ""
          }`}
        >
          <svg
            className="mt-1 h-4 w-4 shrink-0"
            style={{ color: idx === 0 && feature.startsWith("Everything") ? "var(--muted)" : color }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={idx === 0 && feature.startsWith("Everything") ? "M5 13l4 4L19 7" : "M5 13l4 4L19 7"}
            />
          </svg>
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <div className="border-b border-[#cbd5e1] py-7">
      <h3 className="text-xl font-semibold">{question}</h3>
      <p className="mt-2.5">
        {answer}
      </p>
    </div>
  );
}
