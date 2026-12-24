"use client";

import { useState } from "react";
import { AGE, DISCRETIONARY, ESSENTIAL, GOAL, GROWTH, HAVE, INCOME, NOW, SPEND, duration, total, usd, yearsAt } from "@/lib/lifestyle-plan";
import Reveal from "./Reveal";
import { BLUE, GREEN } from "./motion";
import site from "../site.module.css";
import s from "./home.module.css";

const LAST = 2054;
const share = (years: number) => ((years / (LAST - NOW)) * 100).toFixed(3) + "%";
const lane = (year: number) => share(year - NOW);
const BAND = { left: lane(GOAL), width: share(1) };
const PURCHASES = [
  { name: "Vehicle", price: 30_000 },
  { name: "Wedding", price: 25_000 },
  { name: "Kitchen renovation", price: 45_000 },
  { name: "Extended travel", price: 8_000 },
];

/** Two sections on one plan: what each category costs in working years, and what a purchase adds. */
export default function Planner() {
  const [excluded, setExcluded] = useState<string[]>([]);
  const [price, setPrice] = useState(PURCHASES[0].price);

  const kept = DISCRETIONARY.filter((l) => !excluded.includes(l.id));
  const spend = SPEND - (total(DISCRETIONARY) - total(kept)) * 12;
  const years = yearsAt(spend), retire = Math.floor(NOW + years);

  // Each category's bar starts where the one before it left the retirement date.
  let running = SPEND - total(DISCRETIONARY) * 12, at = yearsAt(running);
  const base = at;
  const lanes = DISCRETIONARY.map((l) => {
    const keep = !excluded.includes(l.id), from = at;
    if (keep) at = yearsAt((running += l.monthly * 12));
    return { ...l, keep, from, length: at - from };
  });
  const toggle = (id: string) => setExcluded((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const after = yearsAt(spend, GROWTH, HAVE - price);

  return (
    <>
      <Reveal className={site.section}>
        <div className={site.wrap}>
          <div className={site.headrow}>
            <h2 className={site.h2}>Lifestyle Trade-Offs</h2>
            <p className="text-[var(--muted)]">Working years attributable to each discretionary category.</p>
          </div>
          <div className={s.figs}>
            <Figure label="Projected retirement" live>{retire}</Figure>
            <Figure label="Goal">{GOAL}</Figure>
            <Figure label="Discretionary spending" sub="Per month">{usd(total(kept))}</Figure>
          </div>

          <div className="mt-[clamp(40px,5vw,72px)]">
            <div className={s.tradehead} aria-hidden="true">
              <span className={s.blank} />
              <div className={s.lane}>{[2030, 2035, 2040, 2045, 2050].map((y) => <span key={y} className={s.laneyear} style={{ left: lane(y) }}>{y}</span>)}</div>
              <span className={s.blank} />
            </div>
            <div className={s.trade}>
              <div><div className={s.name}>Essential spending</div><div className={s.per}>{usd(total(ESSENTIAL), 2)} per month</div></div>
              <Bar left={0} length={base} color={GREEN} delay={0} />
              <div className={`text-figure ${s.years}`}>{duration(base)}</div>
            </div>
            {lanes.map((l, i) => (
              <div key={l.id} className={`${s.trade} ${l.keep ? "" : "text-[var(--muted)]"}`}>
                <button type="button" role="switch" aria-checked={l.keep} className={s.switch} onClick={() => toggle(l.id)}>
                  <span aria-hidden="true" className={s.knobtrack} style={{ background: l.keep ? BLUE : "#64748b" }}><span className={`${s.knob} ${s.slide}`} style={{ left: l.keep ? 21 : 3 }} /></span>
                  <span><span className={`block ${s.name}`}>{l.name}</span><span className={`block ${s.per}`}>{usd(l.monthly)} per month</span></span>
                </button>
                <Bar left={l.from} length={l.length} color={BLUE} delay={0.5 + i * 0.13} />
                <div className={`text-figure ${s.years}`}>{l.keep ? "+" + duration(l.length) : "Excluded"}</div>
              </div>
            ))}
            <div className={`${s.trade} !border-b-0`}>
              <div className={s.name}>Projected retirement</div>
              <div className={s.lane}>
                <div className={s.band} style={BAND} />
                <div className={s.goalname} style={{ left: BAND.left }}>Goal {GOAL}</div>
                <div className={`${s.marker} ${s.slide}`} style={{ left: share(years) }}><div className={`h-full w-full rounded-full bg-[#0c5247] ${s.pop}`} style={{ transitionDelay: "1.3s" }} /></div>
              </div>
              <div className={`text-figure ${s.years} !text-[28px]`}>{retire}</div>
            </div>
          </div>
          <p className={`mt-16 text-sm text-[var(--muted)]`}>
            Illustrative household, age {AGE}. Income {usd(INCOME)}, spending {usd(SPEND)}, invested {usd(HAVE)}, {GROWTH * 100}% annual growth after inflation.
          </p>
        </div>
      </Reveal>

      <Reveal className={site.ruled}>
        <div className={site.wrap}>
          <div className={`${site.headrow} !items-center`}>
            <h2 className={site.h2}>Major Purchases</h2>
            <div className="flex flex-wrap gap-2.5">
              {PURCHASES.map((p) => <button key={p.name} type="button" className={s.pill} aria-pressed={price === p.price} onClick={() => setPrice(p.price)}>{p.name}</button>)}
            </div>
          </div>
          <div className={`${s.figs} ${s.rise}`} aria-live="polite">
            <Figure label="Purchase price" bigger>{usd(price)}</Figure>
            <Figure label="Retirement delay" bigger>{duration(after - years)}</Figure>
            <Figure label="Revised retirement" bigger>{Math.floor(NOW + after)}</Figure>
          </div>
          <input className={s.range} aria-label="Purchase price" aria-valuetext={usd(price)} type="range" min={1000} max={100_000} step={1000} value={price} onChange={(e) => setPrice(Number(e.target.value))} />
          <div className={s.scale}><span>$1,000</span><span>$100,000</span></div>
        </div>
      </Reveal>
    </>
  );
}

function Figure({ label, sub, bigger, live, children }: { label: string; sub?: string; bigger?: boolean; live?: boolean; children: React.ReactNode }) {
  return (
    <div aria-live={live ? "polite" : undefined}>
      <div className="text-label text-[var(--muted)]">{label}</div>
      <div className={`text-figure ${bigger ? s.bigger : site.big}`}>{children}</div>
      {sub && <div className={`${s.sub} text-[var(--muted)]`}>{sub}</div>}
    </div>
  );
}

function Bar({ left, length, color, delay }: { left: number; length: number; color: string; delay: number }) {
  return (
    <div className={s.lane}>
      <div className={s.band} style={BAND} />
      <div className={`${s.bar} ${s.slide}`} style={{ left: share(left), width: share(length) }}><div className={`${s.fill} ${s.grow}`} style={{ background: color, transitionDelay: delay + "s" }} /></div>
    </div>
  );
}
