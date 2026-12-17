import type { Metadata } from "next";
import Link from "next/link";
import AppPicture from "@/components/AppPicture";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import WaitlistSection from "@/components/WaitlistSection";
import { getLatestPosts } from "@/lib/blog-posts";

const title = "Finsava: See When You Can Retire and Where Your Money Goes";
const description =
  "Finsava brings your accounts together, shows you where your money goes, and tells you in plain English whether you are on track to retire. Free to use, or $9.99 a month for Pro.";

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
  { name: "Trips", plan: "Free", what: "What each trip really cost, by day and by category." },
  { name: "Reimbursements", plan: "Free", what: "What work owes you, tracked until it is paid back." },
  { name: "Sharing", plan: "Free", what: "Give a partner access to view, or to view and edit." },
  { name: "Other currencies", plan: "Pro", what: "Accounts in euros, pounds and more, shown in the currency you choose." },
];

const STEPS = [
  { title: "Get your invite", text: "Join the waitlist with your email. We write to you when your place opens." },
  { title: "Connect your accounts", text: "Link your banks, cards and investments, or upload a file from your bank." },
  { title: "See where you stand", text: "Your spending is sorted for you, and your retirement date is ready to explore." },
];

const PROMISES = [
  { title: "We never sell your data", text: "Subscriptions pay for Finsava. There are no ads, and your information is not for sale." },
  { title: "We cannot move your money", text: "Finsava reads your balances and transactions. It has no way to make a payment or a transfer." },
  { title: "We never see your bank password", text: "You sign in through Plaid or SimpleFin, the services that make the connection, not through us." },
  { title: "You can leave at any time", text: "Download your data or delete your account yourself, from Settings." },
];

const QUESTIONS = [
  { q: "Will it work with my bank?", a: "Most likely. Pro connects through Plaid, which covers more than 12,000 banks and card companies. The free plan connects through SimpleFin, a separate service that charges its own small fee. With either plan you can upload a file from your bank instead." },
  { q: "How sure can I be about the retirement date?", a: "It is an estimate, not a promise. Finsava plays your plan out 1,000 times, through good markets and bad ones, or replays real markets back to 1871. You see the whole range of results and the chance of success, not a single hopeful number." },
  { q: "Is this financial advice?", a: "No. Finsava is for information and education. For advice about your own situation, speak to a licensed advisor." },
  { q: "When can I start?", a: "Finsava is invite-only for now. We invite people from the waitlist in waves. Every invite includes 14 days of Pro, with no credit card." },
];

const primary = "inline-block rounded-xl bg-[var(--primary)] px-7 py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-blue-600";
const secondary = "inline-block rounded-xl border border-[var(--card-border)] px-7 py-3.5 text-center text-base font-medium transition-colors hover:border-[var(--muted)]";
const section = "border-t border-[var(--card-border)] py-16 sm:py-28";
/** The same measure and gutters as SiteNav, so the page starts under the logo. */
const measure = "mx-auto max-w-6xl px-6";
const heading = "text-3xl font-semibold tracking-tight sm:text-4xl";

export default function Home() {
  const latestPosts = getLatestPosts(2);
  return (
    <div className="min-h-screen">
      <SiteNav />

      <main>
        {/* Hero */}
        <section className="pb-16 pt-28 sm:pb-28 sm:pt-40">
          <div className={`${measure} grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
            <div>
              <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
                <span className="block text-balance">See when you can retire.</span>
                <span className="block text-balance">Know what you can spend today.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--muted)]">
                Finsava brings your accounts together, shows you where your money goes, and tells
                you in plain English whether you are on track.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#waitlist" className={primary}>Join the Waitlist</a>
                <Link href="/demo" className={secondary}>Try the Demo</Link>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-[var(--muted)]">
                Free to use, or $9.99 a month for Pro.
                <br />
                Invites go out in waves, each with 14 days of Pro and no credit card.
              </p>
            </div>
            <figure>
              <AppPicture
                eager
                alt="Finsava's retirement screen. It reads: You are on track to retire in 21 years, in 2047, with $1,800,000 in today's dollars. A chart beneath shows savings growing in strong, typical and weak markets."
                wide={{ src: "/app/retire.webp", width: 1400, height: 1140 }}
                phone={{ src: "/app/retire-phone.webp", width: 760, height: 1110 }}
              />
              <figcaption className="mt-3 text-sm text-[var(--muted)]">Finsava, with sample data.</figcaption>
            </figure>
          </div>
        </section>

        {/* What it answers */}
        <section id="features" className={section}>
          <div className={measure}>
            <h2 className={`max-w-2xl ${heading}`}>The questions you actually have about your money</h2>
            <div className="mt-12 space-y-16 sm:mt-16 sm:space-y-32">
              <Answer
                plan="Pro"
                question="When can I retire?"
                picture={<AppPicture className="mx-auto max-w-[380px]" alt="Three sliders: total portfolio, annual expenses and savings rate." wide={{ src: "/app/change.webp", width: 760, height: 820 }} />}
              >
                <p>You get a year, an amount, and how likely you are to get there.</p>
                <p>
                  Then ask what would change it. Save a little more, spend a little less, retire
                  somewhere cheaper, add Social Security or a child. The date moves as you do.
                </p>
              </Answer>
              <Answer
                flip
                plan="Free"
                question="Where does it all go?"
                picture={<AppPicture alt="Income, expenses and what is left for the month, above a chart of income against expenses for each month of the year." wide={{ src: "/app/spending.webp", width: 1370, height: 1080 }} phone={{ src: "/app/spending-phone.webp", width: 760, height: 1240 }} />}
              >
                <p>Every account in one place, with each purchase sorted into a category for you.</p>
                <p>If one lands in the wrong place, correct it once. Finsava remembers the next time.</p>
              </Answer>
              <Answer
                plan="Free"
                question="Can I afford it this month?"
                picture={<AppPicture alt="A budget list showing what was spent against the limit for shopping, groceries, travel, dining and more. Shopping is over its limit, in red." wide={{ src: "/app/budget.webp", width: 1370, height: 720 }} phone={{ src: "/app/budget-phone.webp", width: 760, height: 730 }} />}
              >
                <p>Set a limit for the things that matter. See what is left, and what is running over, while there is still time to do something about it.</p>
                <p>Not sure where to set them? Finsava suggests limits from what you normally spend.</p>
              </Answer>
              <Answer
                flip
                plan="Pro"
                question="What am I still paying for?"
                picture={<AppPicture alt="A list of subscriptions with what each one costs per charge and per year, and when it is next due." wide={{ src: "/app/subscriptions.webp", width: 1370, height: 890 }} phone={{ src: "/app/subscriptions-phone.webp", width: 760, height: 840 }} />}
              >
                <p>Finsava finds your subscriptions and regular bills, and adds up what each one costs you in a year.</p>
                <p>You see what is due next, and when a price has gone up.</p>
              </Answer>
              <Answer
                plan="Pro"
                question="What am I worth?"
                picture={<AppPicture alt="Net worth, assets, liabilities and cash, above a bar showing how much is in cash, property, investments and vehicles." wide={{ src: "/app/networth.webp", width: 1370, height: 1160 }} phone={{ src: "/app/networth-phone.webp", width: 760, height: 1120 }} />}
              >
                <p>Your home, savings, investments and loans, in one number.</p>
                <p>Finsava keeps it up to date as your balances change, so you can watch it grow.</p>
              </Answer>
            </div>
          </div>
        </section>

        {/* AI Assistant */}
        <section className={section}>
          <div className={`${measure} grid gap-10 lg:grid-cols-2 lg:gap-20`}>
            <div>
              <h2 className={heading}>Or just ask</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--muted)]">
                The AI Assistant answers from your own accounts, in your own words. It can suggest
                changes to your budget, and nothing changes until you say yes.
              </p>
              <p className="mt-5 text-sm text-[var(--muted)]">
                Included in Pro. For information and education only.
              </p>
            </div>
            <ul className="divide-y divide-[var(--card-border)] border-y border-[var(--card-border)] text-lg">
              {["How much did we spend on travel this year?", "Why was last month so expensive?", "Where could I find another $300 a month?"].map((q) => (
                <li key={q} className="py-5">&ldquo;{q}&rdquo;</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Also included */}
        <section className={section}>
          <div className={measure}>
            <h2 className={heading}>Also included</h2>
            <dl className="mt-10 grid gap-x-12 gap-y-6 sm:mt-12 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
              {ALSO.map((f) => (
                <div key={f.name}>
                  <dt className="font-semibold">{f.name} <PlanTag plan={f.plan} /></dt>
                  <dd className="mt-2 text-[var(--muted)] leading-relaxed">{f.what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className={section}>
          <div className={measure}>
            <h2 className={heading}>How it works</h2>
            <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-12">
              {STEPS.map((s, i) => (
                <li key={s.title} className="border-t border-[var(--card-border)] pt-6">
                  <p className="text-sm text-[var(--muted)]">Step {i + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[var(--muted)] leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pricing */}
        <section className={section}>
          <div className={measure}>
            <h2 className={heading}>Start free. Upgrade if it earns it.</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <PlanCard name="Free" price="$0" note="For as long as you like.">
                See your spending, set budgets, connect your banks and keep track of trips and
                reimbursements.
              </PlanCard>
              <PlanCard name="Pro" price="$9.99" per="a month" note="Cancel any time.">
                Everything in Free, plus your retirement plan, net worth, investments,
                subscriptions, savings goals and the AI Assistant.
              </PlanCard>
            </div>
            <Link href="/pricing" className="mt-8 inline-block text-[var(--primary)] hover:underline">
              See everything in each plan &rarr;
            </Link>
          </div>
        </section>

        {/* Privacy */}
        <section id="security" className={section}>
          <div className={measure}>
            <h2 className={heading}>Your money stays your business</h2>
            <div className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2">
              {PROMISES.map((p) => (
                <div key={p.title}>
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 max-w-md text-[var(--muted)] leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 text-[var(--muted)]">
              The details are in our{" "}
              <Link href="/privacy" className="text-[var(--primary)] hover:underline">privacy policy</Link>.
            </p>
          </div>
        </section>

        {/* Questions */}
        <section className={section}>
          <div className={`${measure} grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20`}>
            <h2 className={heading}>Good to know</h2>
            <dl className="divide-y divide-[var(--card-border)] border-y border-[var(--card-border)]">
              {QUESTIONS.map((x) => (
                <div key={x.q} className="py-6">
                  <dt className="text-lg font-semibold">{x.q}</dt>
                  <dd className="mt-2 text-[var(--muted)] leading-relaxed">{x.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Guides */}
        <section className={section}>
          <div className={measure}>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className={heading}>From the blog</h2>
              <Link href="/blog" className="text-[var(--primary)] hover:underline">All posts &rarr;</Link>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="rounded-2xl border border-[var(--card-border)] p-7 transition-colors hover:border-[var(--muted)]"
                >
                  <p className="text-sm text-[var(--muted)]">{post.category}</p>
                  <h3 className="mt-2 text-lg font-semibold">{post.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <WaitlistSection />
      </main>

      <SiteFooter />
    </div>
  );
}

function PlanTag({ plan }: { plan: Plan }) {
  return (
    <span className="ml-1.5 whitespace-nowrap rounded-md border border-[var(--card-border)] px-2 py-0.5 align-middle text-xs font-medium text-[var(--muted)]">
      {plan}
    </span>
  );
}

/** One question a customer has, what Finsava does about it, and the screen that does it. */
function Answer({ question, plan, picture, flip = false, children }: {
  question: string; plan: Plan; picture: React.ReactNode; flip?: boolean; children: React.ReactNode;
}) {
  return (
    <div className={`grid items-center gap-10 lg:gap-20 ${flip ? "lg:grid-cols-[1.2fr_1fr]" : "lg:grid-cols-[1fr_1.2fr]"}`}>
      <div className={flip ? "lg:order-2" : ""}>
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{question}</h3>
        <div className="mt-4 max-w-md space-y-4 text-lg leading-relaxed text-[var(--muted)]">{children}</div>
        <p className="mt-5 text-sm text-[var(--muted)]">{plan === "Free" ? "Included in the free plan." : "Included in Pro."}</p>
      </div>
      <div>{picture}</div>
    </div>
  );
}

function PlanCard({ name, price, per, note, children }: {
  name: string; price: string; per?: string; note: string; children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-8">
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="mt-3">
        <span className="text-4xl font-semibold tracking-tight">{price}</span>
        {per && <span className="ml-2 text-[var(--muted)]">{per}</span>}
      </p>
      <p className="mt-1 text-sm text-[var(--muted)]">{note}</p>
      <p className="mt-6 leading-relaxed">{children}</p>
    </div>
  );
}
