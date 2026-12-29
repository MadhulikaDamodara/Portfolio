import Image from "next/image";
import { PERSON } from "@/lib/site";
import { projects } from "@/lib/projects";
import { internships } from "@/components/Experience";

const proofPoints = [
  { label: "First-author paper", detail: "Accepted at ICCSCM 2026" },
  { label: `${internships.length} internships`, detail: "AI/ML · AI engineering · data analytics" },
  { label: "CGPA 9.61 / 10", detail: "Through Semester IV, CBIT" },
];

const metrics = [
  { label: "CGPA", value: "9.61" },
  { label: "Projects", value: String(projects.length) },
  { label: "Internships", value: String(internships.length) },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden animated-gradient" aria-labelledby="hero-heading">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(125,211,252,0.12),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(96,165,250,0.12),transparent_28%)]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="hero-in-up">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 glass px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
              Open to SDE · Full-Stack · Applied AI internships
            </p>

            <h1 id="hero-heading" className="font-display text-5xl font-black leading-[0.95] tracking-[-0.05em] text-[var(--text)] md:text-6xl xl:text-[5.25rem]">
              Damodara
              <span className="mt-2 block gradient-text-blue">Lakshmi</span>
              <span className="mt-1 block text-[var(--muted)]">Madhulika</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-[var(--text)] md:text-xl">
              Information Technology undergraduate at CBIT. I build full-stack products and applied AI features, and I care about clear architecture and honest engineering.
            </p>

            <ul className="mt-6 grid max-w-xl gap-2 sm:grid-cols-3" aria-label="Highlights">
              {proofPoints.map((p) => (
                <li key={p.label} className="soft-panel rounded-2xl px-3 py-2.5">
                  <span className="block text-sm font-bold text-[var(--primary-strong)]">{p.label}</span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-[var(--muted)]">{p.detail}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="brand-button brand-button-primary px-6 py-3.5 text-sm md:text-base">View projects</a>
              <a href="/resume.pdf" download className="brand-button brand-button-secondary px-6 py-3.5 text-sm md:text-base">Download resume</a>
              <a href="#contact" className="brand-button brand-button-secondary px-6 py-3.5 text-sm md:text-base">Get in touch</a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 text-sm text-[var(--muted)]">
              <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center hover:text-[var(--primary-strong)]">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
              <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center hover:text-[var(--primary-strong)]">GitHub<span className="sr-only"> (opens in a new tab)</span></a>
              <a href={`mailto:${PERSON.email}`} className="inline-flex min-h-[44px] items-center hover:text-[var(--primary-strong)]">Email</a>
              <a href="/resume/" className="inline-flex min-h-[44px] items-center hover:text-[var(--primary-strong)]">Resume page</a>
            </div>
          </div>

          <div className="hero-in-side relative">
            <div className="relative mx-auto max-w-[480px] rounded-[32px] glass p-4 shadow-[0_40px_100px_rgba(2,6,23,0.45)]">
              <div className="relative h-[380px] overflow-hidden rounded-[24px] border border-sky-400/20">
                <Image src={PERSON.portrait} alt="Portrait of Damodara Lakshmi Madhulika" fill priority sizes="(max-width: 520px) 100vw, 480px" className="object-cover object-center" />
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                {metrics.map((item) => (
                  <div key={item.label} className="flex flex-col rounded-2xl soft-panel px-1.5 py-3 text-center sm:p-3">
                    <dt className="order-2 mt-1 text-[11px] tracking-normal text-[var(--muted)] sm:text-[10px] sm:uppercase sm:tracking-[0.14em]">{item.label}</dt>
                    <dd className="font-display text-xl font-black text-[var(--primary-strong)]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
