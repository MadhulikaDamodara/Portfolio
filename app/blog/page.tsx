import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { posts } from "@/content/posts";
import { PERSON, pageMetadata } from "@/lib/site";

const description = "Technical notes and write-ups by D.L. Madhulika on software engineering, systems and applied AI.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  // Keep the empty page out of search results until there is real content.
  robots: posts.length === 0 ? { index: false, follow: true } : undefined,
  ...pageMetadata({ title: `Writing | ${PERSON.shortName}`, description, path: "/blog/" }),
};

const fmt = new Intl.DateTimeFormat("en-IN", { year: "numeric", month: "short", day: "numeric" });

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen px-6 pb-20 pt-32 text-[var(--text)]">
        <div className="mx-auto max-w-3xl">
          <Link href="/" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--primary-strong)] hover:underline"><span aria-hidden="true">←</span>&nbsp;Back to portfolio</Link>
          <h1 className="mt-6 font-display text-4xl font-black md:text-5xl">
            <span className="gradient-text-blue">Writing</span>
          </h1>
          <p className="mt-4 text-base text-[var(--muted)] md:text-lg">
            Technical notes on the systems, projects and research I work on.
          </p>

          {posts.length === 0 ? (
            <section className="section-shell mt-10 rounded-[28px] border border-sky-500/10 p-8 text-center" aria-labelledby="blog-empty">
              <h2 id="blog-empty" className="font-display text-xl font-bold">No posts published yet</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--muted)]">
                Write-ups are in progress. In the meantime, the project case studies cover how each system was designed and built.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/#projects" className="rounded-full bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300">Browse projects</Link>
                <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-sky-400/40 px-5 py-2.5 text-sm font-semibold hover:bg-sky-500/10">
                  GitHub<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </section>
          ) : (
            <ul className="mt-10 space-y-5">
              {posts.map((post) => (
                <li key={post.slug} className="section-shell rounded-[24px] border border-sky-500/10 p-6">
                  <time dateTime={post.date} className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">{fmt.format(new Date(post.date))}</time>
                  <h2 className="mt-2 font-display text-xl font-bold">
                    <a href={post.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {post.title}<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{post.summary}</p>
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tags">
                    {post.tags.map((t) => <li key={t} className="rounded-full border border-sky-400/25 px-2.5 py-1 text-[11px]">{t}</li>)}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
