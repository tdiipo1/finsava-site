import type { Metadata } from "next";
import Link from "next/link";
import AppPicture from "@/components/AppPicture";
import SiteFooter from "@/components/SiteFooter";
import WaitlistForm from "@/components/WaitlistForm";
import Closing from "@/components/home/Closing";
import Film from "@/components/home/Film";
import Planner from "@/components/home/Planner";
import Projection from "@/components/home/Projection";
import Reveal from "@/components/home/Reveal";
import s from "@/components/home/home.module.css";
import { getLatestPosts } from "@/lib/blog-posts";

const title = "Finsava: Will Your Lifestyle Let You Retire?";
const description =
  "Finsava shows what your lifestyle costs, when it lets you retire, and what each choice is worth. Retirement planning built on how you actually spend. Free to use, or $9.99 a month for Pro.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", siteName: "Finsava", url: "/" },
  twitter: { card: "summary_large_image", title, description },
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

const link = "text-[var(--link)] underline-offset-4 hover:underline";

export default function Home() {
  const latestPosts = getLatestPosts(2);
  return (
    <div className={`theme-light ${s.page}`}>
      <main>
        <Film />
        <Projection />
        <Planner />

        {/* The app itself */}
        <section id="features" className={s.tinted}>
          <div className={s.wrap}>
            <div className={s.headrow}>
              <h2 className={s.h2}>Inside Finsava</h2>
              <p className="text-[var(--muted)]">Finsava, with sample data.</p>
            </div>
            <div className="mt-14 space-y-20 sm:mt-20 lg:space-y-36">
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
            <Link href="/demo" className={`mt-14 inline-flex min-h-11 items-center font-medium sm:mt-20 ${link}`}>Try the Demo &rarr;</Link>
          </div>
        </section>

        <section className={s.section}>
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

        <section className={s.ruled}>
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

        <Reveal id="how-it-works" className={s.tinted}>
          <div className={s.wrap}>
            <h2 className={s.h2}>How It Works</h2>
            <ol className={`${s.columns} ${s.gap} ${s.rise}`}>
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <p className="text-label">Step {i + 1}</p>
                  <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2.5">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <section id="pricing" className={s.section}>
          <div className={s.wrap}>
            <h2 className={s.h2}>Pricing</h2>
            <div className={`${s.gap} grid gap-14 md:grid-cols-2 md:gap-24`}>
              <PlanPrice name="Free" price="$0" note="For as long as you like.">
                See your spending, set budgets and connect your banks.
              </PlanPrice>
              <PlanPrice name="Pro" price="$9.99" per="a month" note="Cancel any time.">
                Everything in Free, plus your retirement plan, net worth, investments,
                subscriptions, savings goals, trips, reimbursements and the AI Assistant.
              </PlanPrice>
            </div>
            <Link href="/pricing" className={`mt-10 inline-flex min-h-11 items-center font-medium ${link}`}>See everything in each plan &rarr;</Link>
          </div>
        </section>

        <Reveal id="security" className={s.ruled}>
          <div className={s.wrap}>
            <h2 className={s.h2}>Methodology and Data Security</h2>
            <div className={`${s.columns} ${s.gap} ${s.rise}`}>
              {ASSURANCES.map((a) => (
                <div key={a.title}>
                  <h3 className="text-xl font-semibold">{a.title}</h3>
                  <p className="mt-2.5 text-[var(--muted)]">{a.text}</p>
                </div>
              ))}
            </div>
            <Link href="/privacy" className={`mt-12 inline-flex min-h-11 items-center font-medium ${link}`}>Privacy Policy &rarr;</Link>
          </div>
        </Reveal>

        <section className={s.ruled}>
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

        <section className={s.ruled}>
          <div className={s.wrap}>
            <div className={s.headrow}>
              <h2 className={s.h2}>From the Blog</h2>
              <Link href="/blog" className={`inline-flex min-h-11 items-center font-medium ${link}`}>All posts &rarr;</Link>
            </div>
            <div className={`${s.gap} grid gap-x-16 gap-y-10 sm:grid-cols-2`}>
              {latestPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group border-t border-[var(--foreground)] pt-5">
                  <p className="text-label text-[var(--muted)]">{post.category}</p>
                  <h3 className="mt-3 text-balance text-2xl font-semibold leading-snug underline-offset-4 group-hover:underline">{post.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Closing><WaitlistForm /></Closing>
      </main>

      <SiteFooter light />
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

function PlanPrice({ name, price, per, note, children }: {
  name: string; price: string; per?: string; note: string; children: React.ReactNode;
}) {
  return (
    <div className="border-t border-[var(--foreground)] pt-5">
      <h3 className="text-xl font-semibold">{name}</h3>
      <p className="mt-4 flex items-baseline gap-3"><span className={`text-figure ${s.big}`}>{price}</span>{per && <span className="text-[var(--muted)]">{per}</span>}</p>
      <p className="mt-2 text-sm text-[var(--muted)]">{note}</p>
      <p className="mt-6 max-w-md text-lg">{children}</p>
    </div>
  );
}
