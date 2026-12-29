"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { projects, cardImageOf, type Project, type ProjectCategory } from "@/lib/projects";

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const projectCountWord = NUMBER_WORDS[projects.length] ?? String(projects.length);

const FILTERS: ("All" | ProjectCategory)[] = ["All", "Full-Stack", "AI / ML", "Systems", "Embedded", "Frontend"];

const STATUS_STYLE: Record<Project["status"], string> = {
  Completed: "bg-emerald-500/15 border-emerald-400/40",
  "In Progress": "bg-amber-500/15 border-amber-400/40",
  "Team Project": "bg-sky-500/15 border-sky-400/40",
};

function ProjectCard({ project }: { project: Project }) {
  const thumb = project.screenshots.find((s) => s.onCard !== false);
  return (
    <article className="group section-shell flex h-full flex-col overflow-hidden rounded-[26px] border border-sky-500/10 transition-transform duration-300 hover:-translate-y-1">
      {thumb ? (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-white/5 bg-slate-900/40">
          <Image src={cardImageOf(thumb.src)} alt={thumb.alt} width={thumb.width} height={thumb.height} sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
      ) : (
        <div className="flex aspect-[16/9] items-center justify-center border-b border-white/5" style={{ background: `linear-gradient(135deg, ${project.color}22, ${project.color}08)` }} aria-hidden="true">
          <span className="text-5xl">{project.icon}</span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text)] ${STATUS_STYLE[project.status]}`}>{project.status}</span>
          {project.context && <span className="text-[11px] font-medium text-[var(--muted)]">{project.context}</span>}
        </div>
        <h3 className="font-display text-xl font-bold text-[var(--text)]">{project.name}</h3>
        <p className="mt-1 text-sm font-medium text-[var(--primary-strong)]">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{project.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.name} technology stack`}>
          {project.stack.map((t) => (
            <li key={t} className="rounded-full border soft-panel px-2.5 py-1 text-[11px] font-medium text-[var(--muted)]">{t}</li>
          ))}
        </ul>

        <div className="mt-auto flex min-h-[44px] items-center justify-between gap-3 pt-5 box-content">
          <Link href={`/projects/${project.slug}/`} className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-4 py-2 text-sm font-semibold text-[var(--primary-strong)] transition-colors hover:bg-sky-500/25">
            Case study <span aria-hidden="true">→</span>
            <span className="sr-only"> for {project.name}</span>
          </Link>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center px-1 text-xs font-semibold text-[var(--muted)] transition-colors hover:text-[var(--primary-strong)]">
              GitHub <span aria-hidden="true">↗</span><span className="sr-only"> repository for {project.name} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))), [filter]);
  const counts = useMemo(() => Object.fromEntries(FILTERS.map((f) => [f, f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length])), []);

  return (
    <section id="projects" className="px-6 py-24" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-7xl">
        <div data-reveal className="mb-10 text-center">
          <span className="section-label mb-3">Featured work</span>
          <h2 id="projects-heading" className="font-display text-4xl font-black text-[var(--text)] md:text-5xl">
            Selected <span className="gradient-text-blue">projects</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--muted)]">
            {projectCountWord} projects across full-stack development, applied AI, systems programming and embedded hardware. Each case study separates what was built, what is planned, and who built it.
          </p>
        </div>

        <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${filter === f ? "border-sky-400/60 bg-sky-500/20 text-[var(--text)]" : "border-white/10 text-[var(--muted)] hover:text-[var(--text)]"}`}
            >
              {f} <span className="text-xs opacity-70">({counts[f]})</span>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{`Showing ${visible.length} of ${projects.length} projects`}</p>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((project, index) => (
            <li key={project.slug} data-reveal style={{ "--reveal-delay": `${index * 0.05}s` } as React.CSSProperties}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
