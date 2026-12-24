import Link from "next/link";
import s from "./site.module.css";

/** Closes the inner pages; the form itself is on the home page. */
export default function InviteBand() {
  return (
    <section className="bg-[#0c5247] py-[clamp(56px,7vw,96px)] text-white">
      <div className={`${s.wrap} flex flex-wrap items-center justify-between gap-8`}>
        <div>
          <h2 className={s.h2small}>Retire on Schedule</h2>
          <p className="mt-3 text-lg text-[#d3e8e0]">14 days of Pro included, no credit card required.</p>
        </div>
        <Link href="/#waitlist" className={`${s.cta} !min-h-[54px] !px-8`}>Request an invite</Link>
      </div>
    </section>
  );
}
