import type { Metadata } from "next";
import Link from "next/link";
import InviteBand from "@/components/InviteBand";
import PageTop from "@/components/PageTop";
import SiteFooter from "@/components/SiteFooter";
import s from "@/components/site.module.css";

export const metadata: Metadata = {
  title: "How It Works — Finsava",
  description: "From invite to retirement date in three steps, how the projection is tested, and how your data is protected.",
  alternates: { canonical: "/how-it-works" },
};

const STEPS = [
  { title: "Get your invite", text: "Join the waitlist with your email. We write to you when your place opens." },
  { title: "Connect your accounts", text: "Link your banks, cards and investments, or upload a file from your bank." },
  { title: "See where you stand", text: "Your spending is sorted for you, and your retirement date is ready to explore." },
];

const ASSURANCES = [
  { title: "Tested Against Market History", text: "Every market period since 1871 and 1,000 simulated scenarios." },
  { title: "Approval Required", text: "Budget changes proposed by the AI Assistant require your approval." },
  { title: "No Sale of Data", text: "Subscriptions pay for Finsava. There are no ads, and your information is not for sale." },
  { title: "Read-Only Access", text: "Finsava reads your balances and transactions. It has no way to make a payment or a transfer." },
  { title: "Private Bank Sign-In", text: "You sign in through Plaid or SimpleFin, the services that make the connection. Finsava never sees your bank password." },
  { title: "Full Control of Your Records", text: "Download your data or delete your account yourself, from Settings." },
];

const QUESTIONS = [
  { q: "Will it work with my bank?", a: "Most likely. Pro connects through Plaid, which covers more than 12,000 banks and card companies. The free plan connects through SimpleFin, a separate service that charges its own small fee. With either plan you can upload a file from your bank instead." },
  { q: "How sure can I be about the retirement date?", a: "It is an estimate, not a promise. Finsava plays your plan out 1,000 times, through good markets and bad ones, or replays real markets back to 1871. You see the whole range of results and the chance of success, not a single hopeful number." },
  { q: "Is this financial advice?", a: "No. Finsava is for information and education. For advice about your own situation, speak to a licensed advisor." },
  { q: "When can I start?", a: "Finsava is invite-only for now. We invite people from the waitlist in waves. Every invite includes 14 days of Pro, with no credit card." },
];

export default function HowItWorksPage() {
  return (
    <div className={s.page}>
      <PageTop current="How It Works" title="How It Works" lede="From your invite to a retirement date you can explore." />
      <main>
        <section className={s.section}>
          <div className={s.wrap}>
            <ol className={s.columns}>
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <p className="text-label">Step {i + 1}</p>
                  <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2.5">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="security" className={s.tinted}>
          <div className={s.wrap}>
            <h2 className={s.h2}>Methodology and Data Security</h2>
            <div className={`${s.columns} ${s.gap}`}>
              {ASSURANCES.map((a) => (
                <div key={a.title}>
                  <h3 className="text-xl font-semibold">{a.title}</h3>
                  <p className="mt-2.5">{a.text}</p>
                </div>
              ))}
            </div>
            <Link href="/privacy" className={`mt-12 inline-flex min-h-11 items-center font-medium text-[var(--link)] underline-offset-4 hover:underline`}>Privacy Policy &rarr;</Link>
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.wrap} grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24`}>
            <h2 className={s.h2}>Common Questions</h2>
            <dl className="border-t border-[var(--foreground)]">
              {QUESTIONS.map((x) => (
                <div key={x.q} className="border-b border-[var(--card-border)] py-7">
                  <dt className="text-xl font-semibold">{x.q}</dt>
                  <dd className="mt-2.5 text-[var(--muted)]">{x.a}</dd>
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
