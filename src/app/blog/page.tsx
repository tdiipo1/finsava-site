import type { Metadata } from "next";
import Link from "next/link";
import InviteBand from "@/components/InviteBand";
import PageTop from "@/components/PageTop";
import SiteFooter from "@/components/SiteFooter";
import s from "@/components/site.module.css";
import { getSortedPosts } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Blog — Finsava",
  description:
    "Articles about personal finance, AI-powered budgeting, and building Finsava in public.",
};

const posts = getSortedPosts();

export default function BlogIndex() {
  return (
    <div className={s.page}>
      <PageTop current="Blog" title="Blog" lede="Practical writing on budgeting, retirement planning, and working out when you can afford to stop working.">
        <a
          href="/blog/rss.xml"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#47907c] px-5 text-[15px] font-medium transition-colors hover:border-[var(--primary)] hover:text-[var(--link)]"
          aria-label="Subscribe via RSS"
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6.503 20.752c0 1.794-1.456 3.248-3.251 3.248S0 22.546 0 20.752s1.456-3.248 3.252-3.248 3.251 1.454 3.251 3.248zM1.677 6.462v4.423c7.13 0 12.93 5.808 12.93 12.93h4.43c0-9.572-7.792-17.353-17.36-17.353zm0-8.462v4.423c12.74 0 23.105 10.351 23.105 23.105H29.21C29.21 9.18 16.866-3.165 1.677-3.165z" transform="scale(0.83)" />
          </svg>
          RSS
        </a>
      </PageTop>

      <main className={s.section}>
        <div className={`${s.wrap} grid gap-x-[clamp(40px,6vw,96px)] gap-y-14 md:grid-cols-2`}>
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group border-t border-[var(--foreground)] pt-5">
              <p className="text-label flex justify-between gap-4 text-[var(--muted)]"><span>{post.category}</span><time dateTime={post.date}>{post.date}</time></p>
              <h2 className="mt-4 text-balance text-2xl font-semibold leading-snug group-hover:text-[var(--link)] sm:text-[28px]">{post.title}</h2>
              <p className="mt-3 text-[var(--muted)]">{post.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => <span key={tag} className="rounded-full border border-[var(--card-border)] px-3 py-1 text-sm text-[var(--muted)]">{tag}</span>)}
              </div>
            </Link>
          ))}
        </div>
      </main>

      <InviteBand />
      <SiteFooter />
    </div>
  );
}
