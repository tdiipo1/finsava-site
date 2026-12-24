"use client";

import { useEffect, useState } from "react";
import s from "./site.module.css";

/** On every page, once it has scrolled a screen down. */
export default function BackToTop() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const check = () => setShown(window.scrollY > window.innerHeight);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  const go = () => {
    window.scrollTo({ top: 0 });
    // The button hides on arrival, so the keyboard carries on from the header.
    document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
  };
  return (
    <button type="button" onClick={go} className={s.totop} data-hidden={shown ? undefined : ""} aria-label="Back to top">
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M8 13.5V3M3.5 7.5L8 3l4.5 4.5" /></svg>
      Top
    </button>
  );
}
