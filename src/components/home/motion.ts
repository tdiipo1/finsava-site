export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** How far `v` has travelled from `a` to `b`, 0 to 1. */
export const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a), 0, 1);
export const ease = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const px = (n: number) => n.toFixed(1) + "px";
export const shade = (a: string, b: string, u: number) =>
  "rgb(" + [1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u))).join(",") + ")";

/** Must match the media query in home.module.css that turns the scrolling version on. */
export const FILM = "(prefers-reduced-motion: no-preference) and (max-height: 1500px) and (scripting: enabled)";

/** The logo's greens, and the interface blue for what can be changed. */
export const GREEN = "#47907c";
export const BLUE = "#2563eb";
export const GREEN_LIT = "#6dbba3";
export const BLUE_LIT = "#6fa7f2";
