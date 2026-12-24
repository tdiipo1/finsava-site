import SiteNav from "./SiteNav";
import s from "./site.module.css";

/** The top of every page but home: header, title and one line, over the home page's sky and hills. */
export default function PageTop({ current, title, lede, children }: {
  current?: string; title: string; lede: string; children?: React.ReactNode;
}) {
  return (
    <div className={s.top}>
      <SiteNav current={current} />
      <div className={`${s.wrap} pt-[clamp(36px,5vw,72px)]`}>
        <h1 className={s.toptitle}>{title}</h1>
        <p className="mt-5 max-w-2xl text-balance text-lg sm:text-xl">{lede}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
      <svg className={s.hills} aria-hidden="true" viewBox="0 0 1440 88" preserveAspectRatio="none">
        <path fill="#6dbba3" d="M0 44C180 8 330 14 520 36S860 58 1040 30 1320 8 1440 22V88H0Z" />
        <path fill="#47907c" d="M0 60C220 34 400 66 620 56S980 26 1160 44 1350 62 1440 52V88H0Z" />
        <path fill="#0c5247" d="M0 78C260 62 480 84 760 74S1200 64 1440 76V88H0Z" />
      </svg>
    </div>
  );
}
