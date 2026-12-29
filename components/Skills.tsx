// Mirrors the Technical Skills section of the approved resume (/resume.pdf), grouped into tiers.
type Group = { name: string; color: string; items: string[] };
const tiers: { title: string; note: string; groups: Group[] }[] = [
  {
    title: "Core foundations",
    note: "Languages and computer-science fundamentals",
    groups: [
      { name: "Programming Languages", color: "#7dd3fc", items: ["C", "C++", "Java", "Python", "JavaScript", "SQL"] },
      { name: "Core CS & Coursework", color: "#f472b6", items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "FLAT", "Software Engineering"] },
    ],
  },
  {
    title: "What I build with",
    note: "Used in my projects",
    groups: [
      { name: "Frontend", color: "#34d399", items: ["React", "Vite", "HTML", "CSS", "Tailwind CSS", "Bootstrap"] },
      { name: "Backend", color: "#2dd4bf", items: ["Node.js", "Express.js", "Spring Boot", "REST APIs", "JWT Authentication"] },
      { name: "Databases", color: "#f59e0b", items: ["MongoDB (Mongoose)", "MySQL"] },
      { name: "Embedded Systems", color: "#fb923c", items: ["Arduino (C/C++)", "Sensor Integration"] },
      { name: "Developer Tools", color: "#c084fc", items: ["Git", "GitHub", "VS Code", "Microsoft Azure (Fundamentals)"] },
    ],
  },
  {
    title: "Applied AI/ML & data",
    note: "Used in projects and internships",
    groups: [
      { name: "AI/ML & Data", color: "#60a5fa", items: ["Google Gemini API", "Text Embeddings & Semantic Search", "Machine Learning", "Pandas", "NumPy", "EDA", "Data Visualization", "Power BI"] },
    ],
  },
  {
    title: "Training exposure",
    note: "Covered through courses and internship training",
    groups: [
      { name: "AI/ML (Training Exposure)", color: "#a78bfa", items: ["Generative AI", "Deep Learning", "NLP", "LLMs", "RAG", "Prompt Engineering"] },
    ],
  },
];

export default function Skills() {

  return (
    <section id="skills" className="px-6 py-24" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="mb-12 text-center">
          <span className="section-label mb-3">Technical stack</span>
          <h2 id="skills-heading" className="font-display text-4xl font-black text-[var(--text)] md:text-5xl">
            Skill <span className="gradient-text-blue">portfolio</span>
          </h2>
        </div>

        <div className="space-y-10">
          {tiers.map((tier, t) => (
            <div data-reveal style={{ "--reveal-delay": `${t * 0.08}s` } as React.CSSProperties} key={tier.title}>
              <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-lg font-bold text-[var(--text)]">{tier.title}</h3>
                <span className="text-sm text-[var(--muted)]">{tier.note}</span>
              </div>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {tier.groups.map((group) => (
                  <div key={group.name} className="section-shell rounded-[24px] p-5">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="inline-block h-3 w-3 rounded-full" style={{ background: group.color }} aria-hidden="true" />
                      <h4 className="font-display text-base font-bold text-[var(--text)]">{group.name}</h4>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item} className="rounded-full border px-3 py-1.5 text-xs font-medium text-[var(--muted)]" style={{ borderColor: `${group.color}40`, background: `${group.color}12` }}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
