"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const papers = [
  {
    type: "Research Paper · Accepted at ICCSCM 2026",
    title: "Dynamic Task Scheduler",
    venue: "International Conference on Computing, Science and Communications Management (ICCSCM 2026) · 2025",
    desc: "Engineered a C++ task scheduling system supporting subtask hierarchies, dependency management, deadline reminders, reward points, and persistent file storage. Accepted at ICCSCM 2026.",
    tags: ["C++", "Task Scheduling", "DSA", "Systems Programming"],
    icon: "📄",
    color: "#8b5cf6",
    status: "Accepted",
    statusBg: "bg-violet-100 text-violet-700 border-violet-200",
    links: [
      { label: "Acceptance Letter", href: "https://drive.google.com/file/d/1tryQXZF4ZvXj7tIwjYJj4yeERfxnwWon/preview", style: "bg-violet-600 text-white hover:bg-violet-700" },
      { label: "Research Paper", href: "https://drive.google.com/file/d/1D1oekSG59eGjz8C6MnI38hQD9dvu-Hhk/preview", style: "bg-slate-900 text-white hover:bg-sky-500" },
      { label: "GitHub", href: "https://github.com/MadhulikaDamodara/CPP_Project", style: "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200" },
    ],
    metrics: [
      { label: "Conference", value: "ICCSCM 2026" },
      { label: "Language", value: "C++" },
      { label: "Status", value: "Accepted" },
    ],
  },
  {
    type: "Research Contribution · 2024",
    title: "Traffic Violation Detection",
    venue: "Faculty Research Paper · YOLO Object Detection · CBIT",
    desc: "Contributed to documentation for a faculty-led research paper on automated Traffic Violation Detection using YOLO-based computer vision models for road safety enforcement.",
    tags: ["YOLO", "Computer Vision", "Object Detection", "Python"],
    icon: "🚗",
    color: "#0ea5e9",
    status: "Contributor",
    statusBg: "bg-sky-100 text-sky-700 border-sky-200",
    links: [
      { label: "Documentation", href: "https://drive.google.com/file/d/1eGzGtTnRGPDN3EMQtvS9ieJVgEVpkZ0i/preview", style: "bg-sky-500 text-white hover:bg-sky-600" },
    ],
    metrics: [
      { label: "Method", value: "YOLO" },
      { label: "Domain", value: "CV / AI" },
      { label: "Role", value: "Contributor" },
    ],
  },
];

export default function Research() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="research" className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Lab background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #0ea5e9 1px, transparent 0)`,
        backgroundSize: "40px 40px"
      }} />

      <div className="max-w-5xl mx-auto relative" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <p className="section-label mb-3">Academic Contributions</p>
          <h2 className="font-display font-black text-5xl text-slate-900 mb-4">
            Research <span className="gradient-text-blue">Lab</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">Where curiosity meets contribution — bridging theory and real-world systems.</p>
        </motion.div>

        <div className="space-y-6">
          {papers.map((paper, i) => {
            const cardRef = useRef(null);
            const cardInView = useInView(cardRef, { once: true, margin: "-60px" });
            return (
              <motion.div
                key={i}
                ref={cardRef}
                initial={{ opacity: 0, y: 40 }}
                animate={cardInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay: i * 0.15 }}
                className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-500"
              >
                <div className="h-1" style={{ background: paper.color }} />
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 shadow-sm" style={{ background: paper.color + "15", border: `1px solid ${paper.color}30` }}>
                          {paper.icon}
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: paper.color }}>{paper.type}</p>
                          <h3 className="font-display font-bold text-slate-800 text-xl mb-1">{paper.title}</h3>
                          <p className="text-sm text-slate-400">{paper.venue}</p>
                        </div>
                      </div>

                      <p className="text-slate-500 text-sm leading-relaxed mb-4">{paper.desc}</p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {paper.tags.map(t => (
                          <span key={t} className="text-xs px-2.5 py-1 rounded-lg font-medium text-slate-600" style={{ background: paper.color + "12", border: `1px solid ${paper.color}25` }}>{t}</span>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {paper.links.map((link, j) => (
                          <a key={j} href={link.href} target="_blank" className={`text-xs px-4 py-2 rounded-full font-semibold transition-all duration-200 ${link.style}`}>
                            {link.label}
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Metrics sidebar */}
                    <div className="flex lg:flex-col gap-3 lg:min-w-[140px]">
                      {paper.metrics.map((m, j) => (
                        <div key={j} className="flex-1 lg:flex-none rounded-2xl p-3 text-center" style={{ background: paper.color + "10", border: `1px solid ${paper.color}20` }}>
                          <div className="font-bold text-sm text-slate-700">{m.value}</div>
                          <div className="text-xs text-slate-400 font-medium">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
