import Link from "next/link";
import s from "./site.module.css";

const LINKS = [
  { label: "Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Demo", href: "/demo" },
  { label: "Blog", href: "/blog" },
  { label: "Changelog", href: "/changelog" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-[var(--card-border)] bg-white py-8 text-[15px] text-[var(--muted)]">
      <div className={`${s.wrap} flex flex-col items-center justify-between gap-6 lg:flex-row`}>
        <Link href="/" className="shrink-0"><img src="/favicon.svg" alt="Finsava" width={70} height={70} /></Link>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-7">
          {LINKS.map((l) => <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center hover:text-[var(--foreground)]">{l.label}</Link>)}
        </nav>
        <p className="text-sm">&copy; {new Date().getFullYear()} Finsava. All rights reserved.</p>
      </div>
    </footer>
  );
}
