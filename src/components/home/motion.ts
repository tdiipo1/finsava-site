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

/** A ridge line that repeats every half width, so it can drift without a seam. */
function hill(base: number, waves: [number, number, number][]): string {
  let d = "M0 200";
  for (let x = 0; x <= 2400; x += 20) {
    d += " L" + x + " " + (base + waves.reduce((s, [a, k, f]) => s + a * Math.sin((x / 1200) * k * 2 * Math.PI + f), 0)).toFixed(1);
  }
  return d + " L2400 200 Z";
}
export const HILLS = [
  hill(46, [[24, 2, 0.4], [14, 3, 2]]),
  hill(40, [[22, 1, 1.2], [14, 3, 0.2]]),
  hill(44, [[24, 2, 2.6], [12, 1, 0]]),
  hill(70, [[40, 1, 0.6], [22, 3, 1.4]]),
];

/** The logo's greens, and the interface blue for what can be changed. */
export const GREEN = "#47907c";
export const BLUE = "#2563eb";
export const GREEN_LIT = "#6dbba3";
export const BLUE_LIT = "#6fa7f2";
