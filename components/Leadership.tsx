type Kind = "Leadership position" | "Event organizing" | "Volunteering";

const KIND_STYLE: Record<Kind, string> = {
  "Leadership position": "border-emerald-400/40 bg-emerald-500/12",
  "Event organizing": "border-pink-400/40 bg-pink-500/12",
  Volunteering: "border-amber-400/40 bg-amber-500/12",
};

export const roles: { kind: Kind; org: string; role: string; period: string; icon: string; color: string; desc: string; links: { label: string; href: string }[] }[] = [
  { kind: "Leadership position", org: "VMedha – Tech for Social Good · CBIT", role: "Executive Board Member – Technical Team", period: "2025–2026 · Concluded", icon: "💡", color: "#10b981", desc: "Coordinated cross-team planning and on-ground execution for technical club events and outreach activities focused on social impact and innovation.", links: [{ label: "LinkedIn post", href: "https://www.linkedin.com/posts/vmedha-cbit_techforgood-vmedhainnovation-buildingsolutions-ugcPost-7391123814522343424-lWLA" }] },
  { kind: "Leadership position", org: "IT Department · CBIT", role: "Class Representative", period: "Since Semester I", icon: "🎓", color: "#8b5cf6", desc: "Serving as Class Representative for the IT Department, CBIT, since Semester I and facilitating communication between students and faculty.", links: [] },
  { kind: "Event organizing", org: "IEEE Women in Engineering (WIE)", role: "Organizer – IEEE WIE Women Ideathon", period: "", icon: "🚀", color: "#ec4899", desc: "", links: [] },
  { kind: "Volunteering", org: "CSI Student Chapter · RMC Mathematical Club · Chaitanya Srujana Art & Design Club", role: "Student Volunteer", period: "", icon: "🤝", color: "#f59e0b", desc: "Student volunteer with three campus clubs spanning computing, mathematics, and art & design.", links: [] },
];

function LeadershipCard({ role, index }: { role: (typeof roles)[number]; index: number }) {

  return (
    <li data-reveal style={{ "--reveal-delay": `${index * 0.09}s` } as React.CSSProperties}
      className="section-shell relative overflow-hidden rounded-[28px] border border-sky-500/10 p-6 transition-all duration-500 hover:-translate-y-1"
    >
      <div className="absolute left-0 right-0 top-0 h-1" style={{ background: role.color }} aria-hidden="true" />
      <span className={`mb-4 inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text)] ${KIND_STYLE[role.kind]}`}>{role.kind}</span>
      <div className="mb-3 flex items-start gap-4">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl text-2xl shadow-sm" style={{ background: role.color + "18", border: `1px solid ${role.color}32` }} aria-hidden="true">{role.icon}</div>
        <div className="min-w-0 flex-1">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">{role.org}</p>
          <h3 className="font-display text-lg font-bold leading-tight text-[var(--text)]">{role.role}</h3>
          {role.period && <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--muted)]">{role.period}</p>}
        </div>
      </div>
      {role.desc && <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{role.desc}</p>}
      {role.links.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {role.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold text-[var(--text)] transition-all duration-200" style={{ background: role.color + "14", borderColor: role.color + "32" }}>
              {link.label} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      )}
    </li>
  );
}

export default function Leadership() {
  return (
    <section id="leadership" className="px-6 py-24" aria-labelledby="leadership-heading">
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="mb-14 text-center">
          <span className="section-label mb-3">Roles & impact</span>
          <h2 id="leadership-heading" className="mb-4 font-display text-4xl font-black text-[var(--text)] md:text-5xl">Leadership & <span className="gradient-text-blue">Community</span></h2>
          <p className="mx-auto max-w-lg text-base text-[var(--muted)] md:text-lg">Formal roles, events I organized, and campus clubs I volunteer with.</p>
        </div>

        <ul className="grid gap-5 md:grid-cols-2">
          {roles.map((role, index) => (
            <LeadershipCard key={role.role} role={role} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
