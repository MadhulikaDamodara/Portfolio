export const papers = [
  {type:"First Author · Accepted at ICCSCM 2026",caseStudy:"/projects/dynamic-task-scheduler/",title:"Dynamic Task Scheduler",venue:"International Conference on Computing, Science and Communications Management (ICCSCM 2026)",desc:"First author of an accepted research paper about the completed C++ task scheduling system. The system supports subtask hierarchies, dependency management, deadline reminders, reward points, persistent file storage, undo operations, and authentication. Publication and conference participation are pending.",tags:["C++","Task Scheduling","DSA","Systems Programming"],icon:"📄",color:"#8b5cf6",metrics:[{l:"Conference",v:"ICCSCM 2026"},{l:"Language",v:"C++"},{l:"Status",v:"Accepted · Publication Pending"}],links:[{label:"Acceptance Letter",href:"https://drive.google.com/file/d/1tryQXZF4ZvXj7tIwjYJj4yeERfxnwWon/preview",cls:"bg-violet-600 text-white hover:bg-violet-700"},{label:"GitHub",href:"https://github.com/MadhulikaDamodara/CPP_Project",cls:"bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"}]},
  {type:"Research Contribution · Final Draft Submitted",caseStudy:"",title:"Traffic Violation Detection",venue:"Faculty-led Research · YOLO Object Detection · CBIT",desc:"Contributed documentation support to a faculty-led research paper on YOLO-based object detection for real-time traffic monitoring. The final draft was submitted to faculty and has not been published.",tags:["YOLO","Computer Vision","Object Detection","Python"],icon:"🚗",color:"#0ea5e9",metrics:[{l:"Method",v:"YOLO"},{l:"Domain",v:"CV / AI"},{l:"Status",v:"Submitted · Not Published"}],links:[]},
];

type ResearchPaper = (typeof papers)[number];

function ResearchCard({ paper, index }: { paper: ResearchPaper; index: number }) {

  return (
    <div data-reveal style={{ "--reveal-delay": `${index * 0.12}s` } as React.CSSProperties}
      className={`section-shell rounded-[30px] overflow-hidden hover:-translate-y-1 transition-all duration-500 border ${index === 0 ? "border-violet-400/40 shadow-[0_24px_60px_rgba(139,92,246,0.18)]" : "border-sky-500/10"}`}
    >
      <div className="h-1" style={{ background: paper.color }} />
      <div className="p-6 md:p-7">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          <div className="flex-1">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 shadow-sm" style={{ background: paper.color + "14", border: `1px solid ${paper.color}25` }} aria-hidden="true">{paper.icon}</div>
              <div>
                {index === 0 ? (
                  <div className="mb-2 flex flex-wrap gap-2">
                    <span className="rounded-full border border-violet-400/50 bg-violet-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--text)]">First Author</span>
                    <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--text)]">Accepted · Publication Pending</span>
                    <span className="rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--text)]">ICCSCM 2026</span>
                  </div>
                ) : (
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] mb-1 text-[var(--muted)]">{paper.type}</p>
                )}
                <h3 className="font-display font-bold text-[var(--text)] text-xl mb-1">{paper.title}</h3>
                <p className="text-sm text-[var(--muted)]">{paper.venue}</p>
              </div>
            </div>

            <p className="text-[var(--muted)] text-sm leading-relaxed mb-4">{paper.desc}</p>

            <div className="flex flex-wrap gap-2 mb-5">
              {paper.tags.map((tag) => (
                <span key={tag} className="text-[11px] px-2.5 py-1.5 rounded-full font-medium text-[var(--text)]" style={{ background: paper.color + "12", border: `1px solid ${paper.color}25` }}>{tag}</span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {paper.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={`text-[11px] px-4 py-2 rounded-full font-semibold transition-all duration-200 ${link.cls}`}>{link.label}<span className="sr-only"> (opens in a new tab)</span></a>
              ))}
              {paper.caseStudy && (
                <a href={paper.caseStudy} className="text-[11px] px-4 py-2 rounded-full font-semibold border border-violet-400/40 text-[var(--text)] hover:bg-violet-500/15">Read the case study <span aria-hidden="true">→</span></a>
              )}
            </div>
          </div>

          <div className="flex flex-wrap lg:flex-col lg:flex-nowrap gap-3 lg:min-w-[150px]">
            {paper.metrics.map((metric) => (
              <div key={metric.l} className="flex-1 min-w-[6.5rem] lg:flex-none rounded-2xl p-3 text-center shadow-sm" style={{ background: paper.color + "10", border: `1px solid ${paper.color}18` }}>
                <div className="font-display font-bold text-sm text-[var(--text)]">{metric.v}</div>
                <div className="text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mt-1">{metric.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Research() {
  return (
    <section id="research" className="py-24 px-6 relative overflow-hidden" aria-labelledby="research-heading">
      <div className="absolute inset-0 opacity-[0.025]" style={{backgroundImage:"radial-gradient(circle at 1px 1px,#0ea5e9 1px,transparent 0)",backgroundSize:"40px 40px"}}/>
      <div className="max-w-5xl mx-auto relative">
        <div data-reveal className="text-center mb-14">
          <span className="section-label mb-3">Academic Contributions</span>
          <h2 id="research-heading" className="font-display font-black text-4xl md:text-5xl text-[var(--text)] mb-4">Research <span className="gradient-text-blue">Lab</span></h2>
          <p className="text-[var(--muted)] max-w-lg mx-auto text-base md:text-lg">Bridging theory and real-world systems through disciplined, application-focused research.</p>
        </div>

        <div className="space-y-5">
          {papers.map((paper, index) => (
            <ResearchCard key={paper.title} paper={paper} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
