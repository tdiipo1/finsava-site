import ScenePhoto from "./Scene";
import SiteNav from "./SiteNav";
import s from "./site.module.css";

/** The top of every page but home: header, title and one line, over the home page's hills. */
export default function PageTop({ current, title, lede, children }: {
  current?: string; title: string; lede: string; children?: React.ReactNode;
}) {
  return (
    <>
    <SiteNav current={current} />
    <div className={s.top}>
      <ScenePhoto className={s.topphoto} />
      <div className={`${s.wrap} ${s.tophead}`}>
        <h1 className={s.toptitle}>{title}</h1>
        <p className="mt-5 max-w-5xl text-balance text-lg sm:text-xl">{lede}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </div>
    </>
  );
}
