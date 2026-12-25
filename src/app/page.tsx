import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import WaitlistForm from "@/components/WaitlistForm";
import Closing from "@/components/home/Closing";
import Film from "@/components/home/Film";
import Planner from "@/components/home/Planner";
import Projection from "@/components/home/Projection";
import s from "@/components/site.module.css";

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

/** The ids keep old links to /#features and /#how-it-works landing somewhere useful. */
const EXPLORE = [
  { id: "features", title: "Features", href: "/features", text: "What Finsava does, screen by screen." },
  { id: "how-it-works", title: "How It Works", href: "/how-it-works", text: "Getting started, methodology and data security." },
  { id: "pricing", title: "Pricing", href: "/pricing", text: "Free to use, or $9.99 a month for Pro." },
  { id: "blog", title: "Blog", href: "/blog", text: "Budgeting, retirement planning and product comparisons." },
];

export default function Home() {
  return (
    <div className={s.page}>
      <SiteNav />
      <main>
        <Film />
        <Projection />
        <Planner />

        <section className={s.tinted}>
          <div className={s.wrap}>
            <div className={s.headrow}>
              <h2 className={s.h2}>Explore Finsava</h2>
              <Link href="/demo" className="inline-flex min-h-11 items-center font-medium text-[var(--link)] underline-offset-4 hover:underline">Try the Demo &rarr;</Link>
            </div>
            <div className={`${s.quads} ${s.gap}`}>
              {EXPLORE.map((e) => (
                <Link key={e.href} id={e.id} href={e.href} className="group border-t border-[var(--foreground)] pt-5">
                  <h3 className="text-2xl font-semibold group-hover:text-[var(--link)]">{e.title} <span aria-hidden="true">&rarr;</span></h3>
                  <p className="mt-2.5">{e.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Closing><WaitlistForm /></Closing>
      </main>

      <SiteFooter />
    </div>
  );
}
