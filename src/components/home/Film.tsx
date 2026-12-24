"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DISCRETIONARY, ESSENTIAL, GOAL, type Line, total, usd } from "@/lib/lifestyle-plan";
import { runFilm, xAt } from "./film";
import { BLUE, GREEN, HILLS } from "./motion";
import s from "./home.module.css";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];
const GROUPS = [
  { name: "Essential", lines: ESSENTIAL, color: GREEN },
  { name: "Discretionary", lines: DISCRETIONARY, color: BLUE },
];
const WIDEST = Math.max(...ESSENTIAL.map((l) => l.monthly));
const percent = (n: number) => (n * 100).toFixed(3) + "%";
const CLOUD = "M22 64a20 20 0 0 1 4-39 34 34 0 0 1 62-9 26 26 0 0 1 44 10 22 22 0 0 1 32 12 13 13 0 0 1 46 26z";

export default function Film() {
  const root = useRef<HTMLDivElement>(null);
  const film = useRef<ReturnType<typeof runFilm> | null>(null);
  const [paused, setPaused] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    film.current = runFilm(root.current!);
    return () => film.current?.stop();
  }, []);
  useEffect(() => film.current?.setPaused(paused), [paused]);

  return (
    <div ref={root}>
      <div className={s.track} data-a="track">
        <div className={s.stage} data-a="stage">
          <section className={s.hero} data-a="hero">
            <div className={s.sky} />
            <div className={s.light} data-a="light" />
            <Cloud className={s.cloud} name="cloud1" width={230} height={64} opacity={0.5} />
            <Cloud className={s.cloudFar} name="cloud2" width={150} height={42} opacity={0.4} />

            <div className={`${s.move} ${menu ? "relative z-20" : ""}`} data-a="copy">
              {menu && (
                <div id="home-menu" className={s.menu}>
                  {LINKS.map((l) => <Link key={l.label} href={l.href} onClick={() => setMenu(false)}>{l.label}</Link>)}
                </div>
              )}
              <header className={`${s.wrap} ${s.header}`}>
                <Link href="/" className="-my-3 -ml-1.5 block shrink-0"><img src="/favicon.svg" alt="Finsava" width={70} height={70} /></Link>
                <nav aria-label="Main" className={s.nav}>
                  {LINKS.map((l) => <Link key={l.label} href={l.href} className={s.navlink}>{l.label}</Link>)}
                  <a href="#waitlist" className={s.cta}>Request an invite</a>
                  <button type="button" className={s.menuButton} onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="home-menu" aria-label={menu ? "Close menu" : "Open menu"}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                      <path d={menu ? "M5 5l12 12M17 5L5 17" : "M3 7h16M3 15h16"} />
                    </svg>
                  </button>
                </nav>
              </header>
              <div className={`${s.wrap} ${s.head}`} data-a="head">
                <h1 className={s.title}>Will your lifestyle let you retire?</h1>
                <p className={s.lede}>Retirement planning built on how you actually spend.</p>
              </div>
            </div>

            <Hill name="hill1" path={HILLS[0]} fill="#6dbba3" height={190} />
            <div className={`${s.sun} ${s.move}`} data-a="sun">
              <div className={s.disc} data-a="disc">
                <div className={`${s.halo} ${s.move}`} data-a="halo" />
                <div className={`${s.haloWide} ${s.move}`} data-a="halo2" />
              </div>
              <div className={s.sunlabel} data-a="sunlabel">
                <div className="text-sm font-medium" data-a="suntag">Projected retirement</div>
                <div className={`text-figure ${s.sunyear}`} data-a="sunyear">2052</div>
              </div>
            </div>
            <Hill name="hill2" path={HILLS[1]} fill="#47907c" height={142} />
            <Hill name="hill3" path={HILLS[2]} fill="#17654f" height={92} />
            <div className={`${s.goal} ${s.move}`} data-a="goal" style={{ left: percent(xAt(GOAL + 0.5)) }}><span>Goal {GOAL}</span></div>

            <div className={`${s.land} ${s.move}`} data-a="land">
              <svg className={s.hill} data-a="hill4" aria-hidden="true" viewBox="0 0 2400 200" preserveAspectRatio="none" style={{ bottom: "calc(100% - 2px)", height: 34 }}><path d={HILLS[3]} fill="#0c5247" /></svg>
              <div className={s.earth} />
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
              <div className={`${s.headrow} !items-end`}>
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
            <div className={s.wrap}>
              <div className={s.headrow} data-a="ledgerhead">
                <h2 className={s.h2}>Your Lifestyle Today</h2>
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

function Cloud({ className, name, width, height, opacity }: { className: string; name: string; width: number; height: number; opacity: number }) {
  return <svg className={`${className} ${s.move}`} data-a={name} aria-hidden="true" width={width} height={height} viewBox="0 0 230 64"><path d={CLOUD} fill="#fff" opacity={opacity} /></svg>;
}

function Hill({ name, path, fill, height }: { name: string; path: string; fill: string; height: number }) {
  return (
    <svg className={s.hill} data-a={name} aria-hidden="true" viewBox="0 0 2400 200" preserveAspectRatio="none" style={{ bottom: "calc(var(--g) - 2px)", height: `calc(${height}px * var(--k, 1))` }}>
      <path d={path} fill={fill} />
    </svg>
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
