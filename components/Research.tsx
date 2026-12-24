"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const papers = [
  {type:"First Author · Accepted at ICCSCM 2026",title:"Dynamic Task Scheduler",venue:"International Conference on Computing, Science and Communications Management (ICCSCM 2026)",desc:"First author of an accepted research paper about the completed C++ task scheduling system. The system supports subtask hierarchies, dependency management, deadline reminders, reward points, persistent file storage, undo operations, and authentication. Publication and conference participation are pending.",tags:["C++","Task Scheduling","DSA","Systems Programming"],icon:"📄",color:"#8b5cf6",metrics:[{l:"Conference",v:"ICCSCM 2026"},{l:"Language",v:"C++"},{l:"Status",v:"Accepted · Publication Pending"}],links:[{label:"Acceptance Letter",href:"https://drive.google.com/file/d/1tryQXZF4ZvXj7tIwjYJj4yeERfxnwWon/preview",cls:"bg-violet-600 text-white hover:bg-violet-700"},{label:"Research Paper",href:"https://drive.google.com/file/d/1D1oekSG59eGjz8C6MnI38hQD9dvu-Hhk/preview",cls:"bg-sky-600 text-white hover:bg-sky-700"},{label:"GitHub",href:"https://github.com/MadhulikaDamodara/CPP_Project",cls:"bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"}]},
  {type:"Research Contribution · Final Draft Submitted",title:"Traffic Violation Detection",venue:"Faculty-led Research · YOLO Object Detection · CBIT",desc:"Contributed documentation support to a faculty-led research paper on YOLO-based object detection for real-time traffic monitoring. The final draft was submitted to faculty and has not been published.",tags:["YOLO","Computer Vision","Object Detection","Python"],icon:"🚗",color:"#0ea5e9",metrics:[{l:"Method",v:"YOLO"},{l:"Domain",v:"CV / AI"},{l:"Status",v:"Submitted · Not Published"}],links:[{label:"Documentation",href:"https://drive.google.com/file/d/1eGzGtTnRGPDN3EMQtvS9ieJVgEVpkZ0i/preview",cls:"bg-sky-500 text-white hover:bg-sky-600"}]},
];

type ResearchPaper = (typeof papers)[number];

function ResearchCard({ paper, index }: { paper: ResearchPaper; index: number }) {
  const cardRef = useRef(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={cardInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay: index * 0.12 }}
      className="section-shell rounded-[30px] overflow-hidden hover:-translate-y-1 transition-all duration-500 border border-sky-500/10"
    >
      <div className="h-1" style={{ background: paper.color }} />
      <div className="p-6 md:p-7">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          <div className="flex-1">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 shadow-sm" style={{ background: paper.color + "14", border: `1px solid ${paper.color}25` }}>{paper.icon}</div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] mb-1" style={{ color: paper.color }}>{paper.type}</p>
                <h3 className="font-[Poppins] font-bold text-[var(--text)] text-xl mb-1">{paper.title}</h3>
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
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={`text-[11px] px-4 py-2 rounded-full font-semibold transition-all duration-200 ${link.cls}`}>{link.label}</a>
              ))}
            </div>
          </div>

          <div className="flex lg:flex-col gap-3 lg:min-w-[150px]">
            {paper.metrics.map((metric) => (
              <div key={metric.l} className="flex-1 lg:flex-none rounded-2xl p-3 text-center shadow-sm" style={{ background: paper.color + "10", border: `1px solid ${paper.color}18` }}>
                <div className="font-[Poppins] font-bold text-sm text-[var(--text)]">{metric.v}</div>
                <div className="text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mt-1">{metric.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Research() {
  const ref = useRef(null);
  const inView = useInView(ref,{once:true});
  return (
    <section id="research" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.025]" style={{backgroundImage:"radial-gradient(circle at 1px 1px,#0ea5e9 1px,transparent 0)",backgroundSize:"40px 40px"}}/>
      <div className="max-w-5xl mx-auto relative" ref={ref}>
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} className="text-center mb-14">
          <span className="section-label mb-3">Academic Contributions</span>
          <h2 className="font-[Poppins] font-black text-4xl md:text-5xl text-[var(--text)] mb-4">Research <span className="gradient-text-blue">Lab</span></h2>
          <p className="text-[var(--muted)] max-w-lg mx-auto text-base md:text-lg">Bridging theory and real-world systems through disciplined, application-focused research.</p>
        </motion.div>

        <div className="space-y-5">
          {papers.map((paper, index) => (
            <ResearchCard key={paper.title} paper={paper} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
