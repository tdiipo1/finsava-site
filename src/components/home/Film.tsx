"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { DISCRETIONARY, ESSENTIAL, GOAL, type Line, total, usd } from "@/lib/lifestyle-plan";
import ScenePhoto from "../Scene";
import { runFilm, xAt } from "./film";
import { BLUE, GREEN } from "./motion";
import site from "../site.module.css";
import s from "./home.module.css";

const GROUPS = [
  { name: "Essential", lines: ESSENTIAL, color: GREEN },
  { name: "Discretionary", lines: DISCRETIONARY, color: BLUE },
];
const WIDEST = Math.max(...ESSENTIAL.map((l) => l.monthly));
const percent = (n: number) => (n * 100).toFixed(3) + "%";

export default function Film() {
  const root = useRef<HTMLDivElement>(null);
  const film = useRef<ReturnType<typeof runFilm> | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    film.current = runFilm(root.current!);
    return () => film.current?.stop();
  }, []);
  useEffect(() => film.current?.setPaused(paused), [paused]);

  return (
    <div ref={root} className={s.film}>
      <div className={s.track} data-a="track">
        <div className={s.stage} data-a="stage">
          <section className={s.hero} data-a="hero">
            <ScenePhoto className={s.photo} name="photo" />
            <div className={s.light} data-a="light" />

            <div className={`${s.sun} ${s.move}`} data-a="sun">
              <div className={s.disc} data-a="disc">
                <div className={`${s.halo} ${s.move}`} data-a="halo" />
                <div className={`${s.haloWide} ${s.move}`} data-a="halo2" />
              </div>
              <div className={s.sunlabel} data-a="sunlabel">
                <div className={s.suntag} data-a="suntag">Retirement in</div>
                <div className={`text-figure ${s.sunyear}`} data-a="sunyear">2052</div>
              </div>
            </div>
            <ScenePhoto front className={s.photo} name="front" />
            <div className={s.scrim} data-a="scrim" />
            {/* In front of the sun, so its glow never pales the headline. */}
            <div className={`${s.copy} ${s.move}`} data-a="copy">
              <div className={`${site.wrap} ${s.head}`}>
                <h1 className={s.title}>Will your lifestyle let you retire?</h1>
                <div className={s.under} data-a="under">
                  <p className={s.lede}>Retirement planning built on how you actually spend.</p>
                  <Link href="/#waitlist" className={`${site.cta} ${s.invite}`}>Request an invite</Link>
                </div>
              </div>
            </div>

            <div className={`${s.goal} ${s.move}`} data-a="goal" style={{ left: percent(xAt(GOAL + 0.5)) }}><span>Goal {GOAL}</span></div>

            <div className={`${s.land} ${s.move}`} data-a="land">
              <div className={s.earth} data-a="earth" />
              <div className={s.ground} data-a="ground">
                <div className={s.axisRest} />
                <div className={s.axis} data-a="axis" />
                {[2030, 2035, 2040, 2045, 2050, 2055].map((y) => <div key={y} className={s.tick} style={{ left: percent(xAt(y)) }}>{y}</div>)}
                <div className={s.hudwrap}>
                  <div className={s.hud}>
                    <div><div className={`text-label ${s.onGreen}`}>Scenario</div><div className={s.hudtext} data-a="scenario">Current spending</div></div>
                    <Readout label="Monthly spending" name="spending" value="$6,667" />
                    <Readout label="Portfolio" name="portfolio" value="$2,000,000" />
                    <Readout label="Age" name="age" value="64" />
                    <div className={s.hudctl}>
                      <button type="button" className={s.round} onClick={() => setPaused(!paused)} aria-label={paused ? "Play" : "Pause"}>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d={paused ? "M4 2.5v11l9-5.5z" : "M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z"} fill="currentColor" /></svg>
                      </button>
                      <a className={`${s.round} ${s.down}`} href="#today" aria-label="Your Lifestyle Today">
                        <svg className={s.bob} aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 6l5 5 5-5" /></svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className={s.beat} data-a="beat" aria-hidden="true">
            <div className={s.beathead}>
              <div className={`${site.headrow} !items-end`}>
                <div className={s.beattitle}>The Cost of Your Lifestyle</div>
                <div className={s.beatfig}><div className={`text-label ${s.onGreen}`}>Per month</div><div className={`text-figure ${s.beattotal}`} data-a="total">$6,666.67</div></div>
              </div>
            </div>
            <div className={s.beatkey} data-a="beatkey">
              <div className="flex justify-between gap-6">
                {GROUPS.map((g, i) => (
                  <div key={g.name} className={i ? "text-right" : ""}><div className={`text-label ${s.onGreen}`}>{g.name}</div><div className={`text-figure ${s.beatpart}`}>{usd(total(g.lines), 2)}</div></div>
                ))}
              </div>
            </div>
          </div>

          <section className={s.ledger} data-a="ledger">
            <div className={site.wrap}>
              <div className={site.headrow} data-a="ledgerhead">
                <h2 className={site.h2}>Your Lifestyle Today</h2>
                <p className="text-[var(--muted)]">Monthly spending, categorized from linked accounts.</p>
              </div>
              <div className={s.cols}>
                {GROUPS.map((g) => (
                  <div key={g.name}>
                    <div className={s.group} data-ink>
                      <span className="text-label text-[var(--muted)]">{g.name}</span>
                      <span className={`text-figure ${s.grouptotal}`}>{usd(total(g.lines), 2)}</span>
                    </div>
                    {g.lines.map((l) => <LedgerRow key={l.id} line={l} color={g.color} />)}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className={s.segs} aria-hidden="true">
            {GROUPS.flatMap((g) => g.lines.map((l) => <div key={l.id} data-seg className={s.seg} />))}
          </div>
        </div>
        <div id="today" className={s.anchor} />
      </div>
    </div>
  );
}

function Readout({ label, name, value }: { label: string; name: string; value: string }) {
  return <div><div className={`text-label ${s.onGreen}`}>{label}</div><div className={`text-figure ${s.hudfig}`} data-a={name}>{value}</div></div>;
}

function LedgerRow({ line, color }: { line: Line; color: string }) {
  return (
    <div className={s.row}>
      <span data-ink>{line.name}</span>
      <span className={s.slot} data-slot><span className={s.slotfill} style={{ width: percent(line.monthly / WIDEST), background: color }} /></span>
      <span className="text-right tabular-nums" data-ink>{usd(line.monthly, 2)}</span>
    </div>
  );
}
