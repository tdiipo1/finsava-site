"use client";

import { useState } from "react";
import Link from "next/link";
import s from "./site.module.css";

const LINKS = [
  { label: "Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];

/** The header on every page. It stays at the top while the page scrolls beneath it. */
export default function SiteNav({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);
  const links = (className?: string) =>
    LINKS.map((l) => (
      <Link key={l.label} href={l.href} className={className} aria-current={current === l.label ? "page" : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
    ));

  return (
    <div className={s.menubar}>
      {open && <div id="site-menu" className={s.menu}>{links()}</div>}
      <header className={`${s.wrap} ${s.header}`}>
        <Link href="/" className="-my-3 -ml-1.5 block shrink-0"><img src="/favicon.svg" alt="Finsava" width={70} height={70} /></Link>
        <nav aria-label="Main" className={s.nav}>
          {links(s.navlink)}
          <Link href="/#waitlist" className={s.cta}>Request an invite</Link>
          <button type="button" className={s.menuButton} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d={open ? "M5 5l12 12M17 5L5 17" : "M3 7h16M3 15h16"} />
            </svg>
          </button>
        </nav>
      </header>
    </div>
  );
}
