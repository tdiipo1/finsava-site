"use client";

import { useEffect, useRef } from "react";
import ScenePhoto from "../Scene";
import { FILM, ease, span } from "./motion";
import site from "../site.module.css";
import s from "./home.module.css";

/** The sun comes up behind the waitlist form as the page ends. */
export default function Closing({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!, film = window.matchMedia(FILM);
    const sun = el.querySelector<HTMLElement>("[data-sun]")!;
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const box = el.getBoundingClientRect(), H = window.innerHeight;
      if (box.top >= H || box.bottom <= 0) return;
      if (!film.matches) { sun.style.transform = ""; return; }
      const up = ease(span(H - box.top, box.height * 0.35, box.height - 80));
      sun.style.transform = `translateY(${((1 - up) * 160).toFixed(1)}px)`;
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <section id="waitlist" ref={root} className={s.close}>
      <ScenePhoto lazy className={s.closephoto} />
      <div className={`${site.wrap} relative z-10 text-center`}>
        <h2 className={s.closetitle}>Retire on Schedule</h2>
        {children}
      </div>
      <div data-sun aria-hidden="true" className={s.closesun} />
      <ScenePhoto front lazy className={s.closephoto} />
    </section>
  );
}
