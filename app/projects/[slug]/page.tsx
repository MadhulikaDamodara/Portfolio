import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects, getProject, webpOf } from "@/lib/projects";
import { PERSON, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.name} — Case Study`;
  return {
    title,
    description: project.summary,
    ...(SITE_URL ? { alternates: { canonical: `/projects/${project.slug}/` } } : {}),
    openGraph: {
      title,
      description: project.summary,
      type: "article",
      siteName: SITE_NAME,
      ...(SITE_URL ? { url: `/projects/${project.slug}/` } : {}),
      ...(SITE_URL ? { images: [{ url: project.screenshots[0]?.src ?? PERSON.portraitOg }] } : {}),
    },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="section-shell rounded-[24px] border border-sky-500/10 p-6 md:p-7">
      <h2 className="font-display text-lg font-bold text-[var(--text)]">{title}</h2>
      <div className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{children}</div>
    </section>
  );
}

function List({ items, marker = "•" }: { items: string[]; marker?: string }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span aria-hidden="true" className="mt-0.5 text-[var(--primary-strong)]">{marker}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectCaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const cs = project.caseStudy;

  const schema = {
    "@context": "https://schema.org",
    "@type": project.repo ? "SoftwareSourceCode" : "CreativeWork",
    name: project.name,
    description: project.summary,
    author: { "@type": "Person", name: PERSON.name },
    ...(project.repo ? { codeRepository: project.repo } : {}),
    keywords: project.stack.join(", "),
    ...(SITE_URL ? { url: `${SITE_URL}/projects/${project.slug}/` } : {}),
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen px-6 pb-20 pt-28 text-[var(--text)]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <article className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[var(--muted)]">
            <Link href="/#projects" className="inline-flex min-h-[44px] items-center hover:text-[var(--primary-strong)]"><span aria-hidden="true">←</span>&nbsp;All projects</Link>
          </nav>

          <header className="mb-10">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">{project.status}</span>
              {project.context && <span className="text-sm text-[var(--muted)]">{project.context}</span>}
            </div>
            <h1 className="font-display text-3xl font-black tracking-tight break-words sm:text-4xl md:text-5xl">
              <span aria-hidden="true" className="mr-3">{project.icon}</span>{project.name}
            </h1>
            <p className="mt-3 text-lg text-[var(--primary-strong)]">{project.tagline}</p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--muted)]">{project.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
              {project.stack.map((t) => <li key={t} className="rounded-full border soft-panel px-3 py-1 text-xs font-medium text-[var(--muted)]">{t}</li>)}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="brand-button brand-button-primary px-5 py-2.5 text-sm">
                  View source on GitHub <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {project.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="brand-button brand-button-secondary px-5 py-2.5 text-sm">
                  {l.label} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </header>

          {project.screenshots.length > 0 && (
            <section aria-label="Screenshots" className="mb-10 grid gap-5 sm:grid-cols-2">
              {project.screenshots.map((s) => (
                <figure key={s.src} className="section-shell overflow-hidden rounded-[20px] border border-sky-500/10">
                  <Image src={webpOf(s.src)} alt={s.alt} width={s.width} height={s.height} sizes="(max-width: 640px) 100vw, 50vw" className="h-auto w-full bg-white/5" />
                  <figcaption className="px-4 py-3 text-xs text-[var(--muted)]">{s.caption}</figcaption>
                </figure>
              ))}
            </section>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <Section title="Problem"><p>{cs.problem}</p></Section>
            <Section title="Objectives"><List items={cs.objectives} /></Section>
            <div className="md:col-span-2"><Section title="Architecture"><List items={cs.architecture} marker="▸" /></Section></div>
            <Section title="Implemented"><List items={cs.implemented} marker="✓" /></Section>
            {cs.planned ? (
              <Section title="Planned (not yet implemented)"><List items={cs.planned} marker="○" /></Section>
            ) : (
              <Section title="Outcome"><List items={cs.outcome} /></Section>
            )}
            <Section title={cs.contribution.heading}><List items={cs.contribution.points} /></Section>
            {cs.planned && <Section title="Outcome"><List items={cs.outcome} /></Section>}
          </div>

          <nav aria-label="More projects" className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
            <Link href={`/projects/${prev.slug}/`} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--muted)] hover:text-[var(--primary-strong)]"><span aria-hidden="true">←</span>&nbsp;{prev.name}</Link>
            <Link href={`/projects/${next.slug}/`} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--muted)] hover:text-[var(--primary-strong)] sm:justify-end">{next.name}&nbsp;<span aria-hidden="true">→</span></Link>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
