import { AGE, DISCRETIONARY, ESSENTIAL, GOAL, NOW, PLANS, balanceAt, total, usd } from "@/lib/lifestyle-plan";
import { BLUE, BLUE_LIT, FILM, GREEN, GREEN_LIT, clamp, ease, mix, px, shade, span } from "./motion";

/** Seconds in one play of the opening scene. */
const LOOP = 18.5;
/** The point in the scroll, 0 to 1, by which the hills have risen over the whole scene. */
const COVERED = 0.4;
/** Where a year sits across the scene, 0 to 1. */
export const xAt = (year: number) => 0.05 + ((year - NOW) / 30) * 0.86;

const LINES = [...ESSENTIAL, ...DISCRETIONARY];
const SUM = total(LINES);
const WIDEST = Math.max(...LINES.map((l) => l.monthly));

/** Where the opening scene stands at second `t`. */
function scene(t: number) {
  const [a, b, c] = PLANS;
  const down = 1 - ease(span(t, 16.6, 18.2)), up = ease(span(t, 0, 1.6));
  const run = span(t, 0.4, 6.6), u = run * run * (3 - 2 * run);
  const s1 = ease(span(t, 8.6, 10)), s2 = ease(span(t, 11.8, 13.2));
  const first = t < 8.6;
  return {
    years: first ? a.years * u : mix(mix(a.years, b.years, s1), c.years, s2),
    arc: first ? Math.sin(Math.PI * u) : 0.35 * Math.sin(Math.PI * s1) + 0.35 * Math.sin(Math.PI * s2),
    up: Math.min(up, down),
    arrived: Math.min(span(t, 6.3, 6.9), down),
    ink: Math.min(span(t, 0.9, 1.5), down),
    goal: Math.min(ease(span(t, 4.4, 5.2)), down),
    light: 0.15 + 0.2 * u + 0.65 * s2,
    glow: s2 * down,
    plan: s2 > 0 ? c.name : s1 > 0 ? b.name : a.name,
    spend: mix(mix(a.spend, b.spend, s1), c.spend, s2),
    portfolio: first ? balanceAt(a.years * u) : mix(mix(a.portfolio, b.portfolio, s1), c.portfolio, s2),
    down,
  };
}

/**
 * Plays the opening scene and, on scroll, turns it into the spending ledger:
 * the hills rise, one monthly total becomes one bar, the bar splits by category,
 * and each piece lands on its own line. Writes styles directly, once a frame.
 */
export function runFilm(root: HTMLElement) {
  const els = new Map<string, HTMLElement>();
  const el = (name: string) => {
    let found = els.get(name);
    if (!found) els.set(name, (found = root.querySelector<HTMLElement>(`[data-a="${name}"]`)!));
    return found;
  };
  const say = (name: string, text: string) => {
    const n = el(name);
    if (n.textContent !== text) n.textContent = text;
  };
  const slots = [...root.querySelectorAll<HTMLElement>("[data-slot]")];
  const segs = [...root.querySelectorAll<HTMLElement>("[data-seg]")];
  const inks = [...root.querySelectorAll<HTMLElement>("[data-ink]")];

  const filmQuery = window.matchMedia(FILM);
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  let film = filmQuery.matches, paused = false;
  let t = 0, drift = 0, last = 0, roll = 0, was: number | undefined, k = "", raf = 0, covered = false;

  const onFilm = () => {
    film = filmQuery.matches;
    if (film) return;
    // Leaving the scrolling version: put every piece back to its finished look.
    [...inks, el("ledgerhead")].forEach((n) => (n.style.opacity = ""));
    el("ledger").style.clipPath = "";
    el("ledger").style.pointerEvents = "";
  };
  filmQuery.addEventListener("change", onFilm);

  function paintScene(p: number, W: number, H: number) {
    const s = scene(calm.matches ? 7.6 : t), phone = W <= 760;
    const G = el("land").offsetHeight, lift = ease(span(p, 0.01, 0.26)) * (H - G + 60), set = ease(span(p, 0, 0.16));
    // The hills pass faster while the years are running.
    roll += Math.abs(s.years - (was ?? s.years)) * (s.up > 0.05 ? 0.004 : 0);
    was = s.years;
    const go = (n: string, secs: number, pace: number, m: number) => {
      el(n).style.transform = `translate(${(-((drift / secs + roll * pace) % 1) * 50).toFixed(3)}%,${px(-lift * m)})`;
    };
    go("hill1", 160, 0.5, 0.45); go("hill2", 110, 1, 0.68); go("hill3", 80, 1.7, 0.86); go("hill4", 60, 2.4, 0);
    el("land").style.transform = `translateY(${px(-lift)})`;
    el("ground").style.opacity = (1 - span(p, 0.04, 0.12)).toFixed(3);
    el("copy").style.transform = `translateY(${px(-lift * 0.22)})`;
    el("light").style.opacity = clamp(s.light + set * 0.6, 0, 1).toFixed(3);

    // Everything between the headline and the ground scales to the room there is.
    // Where the sun only ever rests clear of the words under the headline, it may stand beside them.
    const words = el("under"), wordsRight = words.offsetLeft + words.offsetWidth;
    const beside = xAt(GOAL) * W - 90 > wordsRight;
    const under = H - G - words.offsetTop - words.offsetHeight, free = beside ? H - G - words.offsetTop + 8 : under;
    const nextK = clamp(free / 320, 0.45, 1).toFixed(3);
    if (k !== nextK) el("stage").style.setProperty("--k", (k = nextK));
    // The year and its caption sit inside the sun, above the hills that cover its foot.
    const D = clamp(free * 0.72, 116, phone ? 132 : 168), low = clamp(free - D - 8, 10, 62), middle = D * 0.6;
    const labelled = el("sunlabel").offsetHeight, caption = el("suntag").offsetHeight;
    const altitude = mix(-D - 10, low, s.up) + s.arc * clamp(free - low - D - 8, 0, 90) - set * (D + low + 20);
    const X = xAt(NOW + s.years) * W;
    el("sun").style.transform = `translate(${px(X)},${px(-altitude - lift * 0.5)})`;
    const disc = el("disc").style;
    disc.width = disc.height = px(D);
    disc.left = px(-D / 2);
    const label = el("sunlabel").style;
    label.fontSize = px(D);
    label.bottom = px(middle);
    label.width = px(D * 0.8);
    const passes = beside && under < altitude + D ? span(X - 60 - wordsRight, 0, 60) : 1;
    label.opacity = (s.ink * (1 - set) * passes).toFixed(3);
    // Until the caption arrives the year stands alone in the middle, and keeps off the edge of the screen.
    const room = D / 2 - 38, nudge = clamp(clamp(X, 44, W - 44) - X, -room, room);
    label.transform = `translate(${px(nudge - D * 0.4)},${px(labelled / 2 - ((1 - s.arrived) * caption) / 2)})`;
    el("halo").style.transform = `scale(${(0.86 + 0.14 * s.glow + 0.02 * Math.sin(drift * 1.3)).toFixed(3)})`;
    el("halo2").style.transform = `scale(${(0.6 + 0.4 * s.glow + 0.03 * Math.sin(drift * 1.3 + 0.8)).toFixed(3)})`;
    el("suntag").style.opacity = s.arrived.toFixed(3);
    say("sunyear", String(Math.floor(NOW + s.years)));
    const goal = el("goal").style;
    // The flag flies just under the words, and sinks with them on scroll, so a year on the goal is never behind it.
    goal.height = px(Math.max(0, low + middle - labelled / 2 - 6 - set * (D + low + 20) - lift * 0.36));
    goal.transform = `translateY(${px(-lift * 0.86)}) scaleY(${Math.max(0.001, s.goal).toFixed(3)})`;
    goal.opacity = s.goal > 0.02 ? (1 - span(p, 0.03, 0.1)).toFixed(3) : "0";
    el("axis").style.transform = `scaleX(${(xAt(NOW + s.years) * Math.max(0, s.down)).toFixed(4)})`;
    say("scenario", s.plan);
    say("spending", usd(Math.round(s.spend)));
    say("portfolio", usd(Math.round(s.portfolio / 1000) * 1000));
    say("age", String(Math.floor(AGE + s.years)));
    ["cloud1", "cloud2"].forEach((n, i) => {
      const w = W + 300, x = ((drift * (9 + i * 5) + (i ? 0.62 : 0.12) * w) % w) - 240;
      el(n).style.transform = `translate(${px(x)},${px(-lift * 0.3)})`;
    });
  }

  function paintSplit(p: number, top: number, left: number, W: number, H: number) {
    el("beat").style.opacity = (span(p, 0.17, 0.24) * (1 - span(p, 0.52, 0.6))).toFixed(3);
    el("beatkey").style.opacity = span(p, 0.42, 0.48).toFixed(3);
    const draw = ease(span(p, 0.22, 0.4));
    say("total", usd(SUM * draw, 2));
    const wipe = ease(span(p, 0.54, 0.76)), ledger = el("ledger").style;
    ledger.clipPath = `inset(${((1 - wipe) * 100).toFixed(2)}% 0 0 0)`;
    ledger.pointerEvents = wipe > 0.9 ? "auto" : "none";
    const boxes = slots.map((n) => n.getBoundingClientRect());
    const side = Math.max(0, (W - 1360) / 2) + clamp(W * 0.044, 24, 64), full = W - side * 2;
    const phone = W <= 760, tall = phone ? 44 : 64, gap = (phone ? 3 : 8) * ease(span(p, 0.42, 0.5));
    let run = 0;
    segs.forEach((seg, i) => {
      const v = LINES[i].monthly, b = boxes[i];
      const wide = (full - gap * (LINES.length - 1)) * (v / SUM), x0 = side + run * draw;
      run += wide + gap;
      const u = ease(span(p, 0.55 + i * 0.013, 0.74 + i * 0.013)), hop = Math.sin(Math.PI * u) * 26;
      const st = seg.style, essential = i < ESSENTIAL.length;
      st.transform = `translate(${px(mix(x0, b.left - left, u))},${px(mix(H / 2 - tall / 2, b.top - top, u) - hop)})`;
      st.width = px(mix(wide * draw, (b.width * v) / WIDEST, u));
      st.height = px(mix(tall, 12, u));
      st.opacity = p > 0.215 ? "1" : "0";
      st.backgroundColor = shade(essential ? GREEN_LIT : BLUE_LIT, essential ? GREEN : BLUE, u);
    });
    el("ledgerhead").style.opacity = span(p, 0.66, 0.76).toFixed(3);
    inks.forEach((n, i) => (n.style.opacity = span(p, 0.7 + i * 0.005, 0.78 + i * 0.005).toFixed(3)));
  }

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const sr = el("stage").getBoundingClientRect(), track = el("track");
    if (sr.bottom <= 0) return;
    const W = sr.width, H = film ? sr.height : el("hero").offsetHeight;
    const p = film ? clamp(-track.getBoundingClientRect().top / (track.offsetHeight - H), 0, 1) : 0;
    const playing = !calm.matches && !paused;
    if (playing) drift += dt;
    if (playing && p < 0.06) t = (t + dt) % LOOP;
    // Past here the ledger covers the scene; one last frame leaves it scrolled away, even after a jump.
    if (p < COVERED || !covered) paintScene(Math.min(p, COVERED), W, H);
    covered = p >= COVERED;
    if (film) paintSplit(p, sr.top, sr.left, W, H);
  };
  raf = requestAnimationFrame(frame);

  return {
    setPaused(next: boolean) { paused = next; },
    stop() {
      cancelAnimationFrame(raf);
      filmQuery.removeEventListener("change", onFilm);
    },
  };
}
