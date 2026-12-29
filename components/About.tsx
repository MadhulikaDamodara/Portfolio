const focusAreas = [
  { title: "Full-stack web apps", detail: "React, Node.js/Express, Spring Boot, MongoDB, MySQL" },
  { title: "Applied AI", detail: "Gemini API, text embeddings and semantic search" },
  { title: "Systems & DSA", detail: "C++, STL, data structures and algorithms" },
  { title: "Data analytics", detail: "Python, Pandas, Power BI dashboards" },
];

const journey = [
  { when: "Sep 2024", title: "Started B.E. Information Technology at CBIT", detail: "Class Representative for the IT Department since Semester I. CGPA 9.61 through Semester IV." },
  { when: "2025", title: "Systems programming, leadership and a hackathon", detail: "Built the Dynamic Task Scheduler in C++, joined VMedha's technical team as an Executive Board Member, and took part in the Smart India Hackathon with Team AgriField." },
  { when: "Jun–Aug 2026", title: "Three internships in one summer", detail: "AI/ML (Google for Developers · AICTE EduSkills), AI Engineer (eVallabs Infotech, 150 hours offline) and Data Analytics (Navodita Infotech, five projects)." },
  { when: "2026", title: "First-author paper accepted", detail: "Dynamic Task Scheduler paper accepted at ICCSCM 2026, publication pending. Also completed Microsoft AZ-900 (Apr 2026) and Cisco's Exploring Networking with Packet Tracer (Nov 2026)." },
];

export default function About() {

  return (
    <section id="about" className="px-6 py-24 overflow-x-clip" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="mb-14 text-center">
          <span className="section-label mb-3">About me</span>
          <h2 id="about-heading" className="font-display text-4xl font-black text-[var(--text)] md:text-5xl">
            Building <span className="gradient-text-blue">practical impact</span>
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div data-reveal="left" className="soft-panel rounded-[30px] p-7 md:p-8">
            <p className="text-lg leading-relaxed text-[var(--muted)]">
              I&apos;m an <span className="text-[var(--primary-strong)]">Information Technology undergraduate</span> who likes turning messy real-world problems into working software, from retail operations and government-scheme discovery to nutrition and learning tools. I work across the stack and add AI where it genuinely helps.
            </p>
            <h3 className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-[var(--primary-strong)]">What I focus on</h3>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {focusAreas.map((f) => (
                <li key={f.title} className="rounded-2xl soft-panel p-3">
                  <span className="block text-sm font-semibold text-[var(--text)]">{f.title}</span>
                  <span className="mt-0.5 block text-xs text-[var(--muted)]">{f.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <ol data-reveal="right" style={{ "--reveal-delay": `${0.1}s` } as React.CSSProperties} className="relative space-y-4 border-l border-sky-400/30 pl-6" aria-label="Journey timeline">
            {journey.map((item) => (
              <li key={item.title} className="relative floating-card rounded-[22px] p-5">
                <span className="absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full border-2 border-sky-400 bg-[var(--bg)]" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--primary-strong)]">{item.when}</span>
                <h3 className="mt-1 font-display text-lg font-bold text-[var(--text)]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
