import Link from "next/link";
import { PERSON } from "@/lib/site";

const external = [
  { label: "LinkedIn", href: PERSON.linkedin },
  { label: "GitHub", href: PERSON.github },
];
const internal = [
  { label: "Projects", href: "/#projects" },
  { label: "Writing", href: "/blog/" },
  { label: "Resume", href: "/resume/" },
];

export default function Footer() {
  return (
    <footer className="section-shell text-[var(--text)] py-10 px-6 border-t">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <div className="font-display font-black text-xl gradient-text-blue mb-1">D.L. Madhulika</div>
            <p className="text-[var(--muted)] text-sm">IT Student · AI/ML · Full-Stack · Research</p>
          </div>
          <nav aria-label="Footer" className="flex gap-x-6 gap-y-2 flex-wrap justify-center">
            {internal.map((l) => (
              <Link key={l.label} href={l.href} className="inline-flex min-h-[44px] items-center text-[var(--muted)] hover:text-sky-600 text-sm font-medium transition-colors">{l.label}</Link>
            ))}
            {external.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-[var(--muted)] hover:text-sky-600 text-sm font-medium transition-colors">
                {l.label}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </nav>
        </div>
        <div className="border-t border-slate-800 mt-6 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-center">
          <p className="text-[var(--muted)] text-xs break-all sm:break-normal">© Damodara Lakshmi Madhulika · <a href={`mailto:${PERSON.email}`} className="hover:underline">{PERSON.email}</a></p>
          <p className="text-[var(--muted)] text-xs">Designed &amp; developed by D.L. Madhulika</p>
        </div>
      </div>
    </footer>
  );
}
