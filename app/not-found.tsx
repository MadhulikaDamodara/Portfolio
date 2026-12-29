import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Next.js injects <meta name="robots" content="noindex"> on this page itself, so no robots field here.
// No canonical or social metadata: a missing page should not be shared or indexed.
export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist on D.L. Madhulika's portfolio. Visit the homepage, the projects or the resume instead.",
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex min-h-screen items-center justify-center px-6 pb-20 pt-32 text-[var(--text)]">
        <div className="section-shell max-w-lg rounded-[28px] border border-sky-500/10 p-10 text-center">
          <p className="font-display text-6xl font-black gradient-text-blue">404</p>
          <h1 className="mt-4 font-display text-2xl font-bold">This page doesn&apos;t exist</h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            The link may be outdated, or the address may have a typo.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/" className="rounded-full bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300">Go to homepage</Link>
            <Link href="/#projects" className="rounded-full border border-sky-400/40 px-5 py-2.5 text-sm font-semibold hover:bg-sky-500/10">View projects</Link>
            <Link href="/resume/" className="rounded-full border border-sky-400/40 px-5 py-2.5 text-sm font-semibold hover:bg-sky-500/10">Resume</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
