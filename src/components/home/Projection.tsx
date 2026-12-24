import { AGE, HAVE, INCOME, NOW, SPEND, usd, yearsAt } from "@/lib/lifestyle-plan";
import Reveal from "./Reveal";
import { GREEN } from "./motion";
import site from "../site.module.css";
import s from "./home.module.css";

/** The chart runs 36 years across and just past the target up. */
const YEARS = 36;
const TARGET = SPEND * 25;
const X = (t: number) => (t / YEARS) * 1000;
const Y = (v: number) => 310 - (v / 2_150_000) * 280;

function line(growth: number, stop: number): string {
  let b = HAVE, d = "M0 " + Y(b).toFixed(1);
  for (let t = 1; t <= stop; t++) {
    b = b * (1 + growth) + INCOME - SPEND;
    d += " L" + X(t).toFixed(1) + " " + Y(b).toFixed(1);
  }
  return d + " L" + X(stop).toFixed(1) + " " + Y(TARGET).toFixed(1);
}

const MARKETS = [
  { name: "Strong", growth: 0.07, color: GREEN, width: 2, dash: "7 5", label: { right: -8, textAlign: "right" as const } },
  { name: "Typical", growth: 0.05, color: "#0c5247", width: 4, dash: undefined, label: { left: -8 } },
  { name: "Weak", growth: 0.03, color: "#64748b", width: 2, dash: "2 5", label: { left: -40, width: 80, textAlign: "center" as const } },
].map((m) => {
  const t = yearsAt(SPEND, m.growth);
  return { ...m, year: Math.floor(NOW + t), left: ((t / YEARS) * 100).toFixed(3) + "%", d: line(m.growth, t), delay: ((t / YEARS) * 2.4).toFixed(2) + "s" };
});
const TYPICAL = yearsAt(SPEND);
const AREA = `${line(0.05, TYPICAL)} L${X(TYPICAL).toFixed(1)} 310 L0 310 Z`;
const TARGET_TOP = ((Y(TARGET) / 340) * 100).toFixed(3) + "%";

export default function Projection() {
  return (
    <Reveal className={site.tinted}>
      <div className={site.wrap}>
        <h2 className={site.h2}>Retirement Projection</h2>
        <div className={`${s.figs} ${s.rise}`}>
          <div><div className="text-label">Retirement year</div><div className={`text-figure ${site.big}`}>{Math.floor(NOW + TYPICAL)}</div></div>
          <div><div className="text-label">Retirement age</div><div className={`text-figure ${site.big}`}>{Math.floor(AGE + TYPICAL)}</div></div>
          <div><div className="text-label">Target portfolio</div><div className={`text-figure ${site.big}`}>{usd(TARGET)}</div><div className={s.sub}>In today&apos;s dollars</div></div>
        </div>
        <div className={s.chart} role="img" aria-label={`Portfolio growth to the target: ${MARKETS.map((m) => `${m.year} in ${m.name.toLowerCase()} markets`).join(", ")}`}>
          <div className={s.draw}>
            <svg aria-hidden="true" viewBox="0 0 1000 340" preserveAspectRatio="none" className={s.plot}>
              <path d={AREA} fill="#cde3da" />
              {MARKETS.map((m) => <path key={m.name} d={m.d} fill="none" stroke={m.color} strokeWidth={m.width} strokeDasharray={m.dash} vectorEffect="non-scaling-stroke" />)}
            </svg>
          </div>
          <div className={s.target} style={{ top: TARGET_TOP }}><span>Target portfolio</span></div>
          <div className={s.base} />
          {MARKETS.map((m) => (
            <div key={m.name} className="absolute" style={{ left: m.left, top: TARGET_TOP }}>
              <div className={`${s.dot} ${s.pop}`} style={{ background: m.color, transitionDelay: m.delay }} />
              <div className={`${s.mark} ${s.pop}`} style={{ ...m.label, transitionDelay: m.delay }}>{m.name}<div className={`text-figure ${s.markyear}`}>{m.year}</div></div>
            </div>
          ))}
          {[2030, 2040, 2050, 2060].map((y) => <div key={y} className={s.year} style={{ left: (((y - NOW) / YEARS) * 100).toFixed(3) + "%" }}>{y}</div>)}
        </div>
      </div>
    </Reveal>
  );
}
