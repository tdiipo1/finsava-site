"use client";

import { useEffect, useRef } from "react";
import { FILM, HILLS, ease, span } from "./motion";
import site from "../site.module.css";
import s from "./home.module.css";

const RIDGES = [
  { path: HILLS[1], fill: "#47907c", height: 190, secs: 70 },
  { path: HILLS[2], fill: "#17654f", height: 130, secs: 46 },
  { path: HILLS[3], fill: "#0c5247", height: 60, secs: 30 },
];

/** The sun comes up behind the waitlist form as the page ends. */
export default function Closing({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!, film = window.matchMedia(FILM);
    const sun = el.querySelector<HTMLElement>("[data-sun]")!, ridges = [...el.querySelectorAll<SVGElement>("[data-ridge]")];
    let raf = 0, last = 0, drift = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - (last || now)) / 1000), box = el.getBoundingClientRect(), H = window.innerHeight;
      last = now;
      if (box.top >= H || box.bottom <= 0) return;
      if (!film.matches) { sun.style.transform = ""; return; }
      drift += dt;
      const up = ease(span(H - box.top, box.height * 0.35, box.height - 80));
      sun.style.transform = `translateY(${((1 - up) * 300).toFixed(1)}px)`;
      ridges.forEach((r, i) => (r.style.transform = `translateX(${(-((drift / RIDGES[i].secs) % 1) * 50).toFixed(3)}%)`));
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <section id="waitlist" ref={root} className={s.close}>
      <div className={`${site.wrap} relative z-10 text-center`}>
        <h2 className={s.closetitle}>Retire on Schedule</h2>
        {children}
      </div>
      <div data-sun aria-hidden="true" className={s.closesun} />
      {RIDGES.map((r) => (
        <svg key={r.fill} data-ridge aria-hidden="true" className={s.hill} viewBox="0 0 2400 200" preserveAspectRatio="none" style={{ bottom: 0, height: r.height }}><path d={r.path} fill={r.fill} /></svg>
      ))}
    </section>
  );
}
