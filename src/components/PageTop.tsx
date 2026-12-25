import SiteNav from "./SiteNav";
import s from "./site.module.css";

export const CLOUD = "M22 64a20 20 0 0 1 4-39 34 34 0 0 1 62-9 26 26 0 0 1 44 10 22 22 0 0 1 32 12 13 13 0 0 1 46 26z";

/** The top of every page but home: header, title and one line, over the home page's sky and hills. */
export default function PageTop({ current, title, lede, children }: {
  current?: string; title: string; lede: string; children?: React.ReactNode;
}) {
  return (
    <>
    <SiteNav current={current} />
    <div className={s.top}>
      <svg className={s.topcloud} aria-hidden="true" viewBox="0 0 230 64"><path d={CLOUD} fill="#fff" opacity={0.5} /></svg>
      <svg className={s.topcloudFar} aria-hidden="true" viewBox="0 0 230 64"><path d={CLOUD} fill="#fff" opacity={0.4} /></svg>
      <div className={`${s.wrap} ${s.tophead}`}>
        <h1 className={s.toptitle}>{title}</h1>
        <p className="mt-5 max-w-5xl text-balance text-lg sm:text-xl">{lede}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
      <svg className={s.hills} aria-hidden="true" viewBox="0 0 1440 88" preserveAspectRatio="none">
        <path fill="#6dbba3" d="M0 44C180 8 330 14 520 36S860 58 1040 30 1320 8 1440 22V88H0Z" />
        <path fill="#47907c" d="M0 60C220 34 400 66 620 56S980 26 1160 44 1350 62 1440 52V88H0Z" />
        <path fill="#0c5247" d="M0 78C260 62 480 84 760 74S1200 64 1440 76V88H0Z" />
      </svg>
    </div>
    </>
  );
}
