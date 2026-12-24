"use client";

import { useEffect, useRef } from "react";
import { FILM } from "./motion";

/** A section whose charts and figures play in as it comes on screen. Shown finished when motion is off. */
export default function Reveal({ children, ...section }: React.ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!, film = window.matchMedia(FILM);
    if (!film.matches) return;
    const watch = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && e.intersectionRatio > 0.2) el.removeAttribute("data-pre");
      else if (!e.isIntersecting && e.boundingClientRect.top > 0) el.setAttribute("data-pre", "");
    }, { threshold: [0, 0.21] });
    watch.observe(el);
    const finish = () => {
      if (film.matches) return;
      watch.disconnect();
      el.removeAttribute("data-pre");
    };
    film.addEventListener("change", finish);
    return () => { watch.disconnect(); film.removeEventListener("change", finish); };
  }, []);
  return <section ref={ref} {...section}>{children}</section>;
}
