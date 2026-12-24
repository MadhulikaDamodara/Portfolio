"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const strengths = [
  "Full-stack product development",
  "AI/ML and GenAI workflows",
  "Research-backed problem solving",
  "Leadership & mentoring",
];

const milestones = [
  { id: "cbit-education", year: "2024", title: "B.E. IT at CBIT", detail: "CGPA 9.61 (through Semester IV) with a strong foundation in data structures, DBMS, algorithms, and intelligent systems." },
  { id: "research-contribution", year: "2025", title: "Research contribution", detail: "Built and documented a Dynamic Task Scheduler project and contributed to a faculty-led traffic violation detection research effort." },
  { id: "internships-2026", year: "2026", title: "AI and analytics internships", detail: "Completed Google for Developers / AICTE EduSkills and Navodita Infotech internships, and the 150-hour offline eVallabs AI Engineer internship." },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="about" className="px-6 py-24 overflow-x-clip">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-14 text-center">
          <span className="section-label mb-3">About Me</span>
          <h2 className="font-[Poppins] text-4xl font-black text-[var(--text)] md:text-5xl">
            Building <span className="gradient-text-blue">practical impact</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }} className="soft-panel rounded-[30px] p-7 md:p-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text)]">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Profile
            </div>
            <p className="text-lg leading-relaxed text-[var(--muted)] md:text-xl">
              I am an <span className="text-[var(--primary-strong)]">Information Technology undergraduate</span> focused on full-stack development, AI/ML, and GenAI-driven product design. Through projects, research, and leadership roles, I build practical systems that combine technical depth with real-world utility and measurable impact.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {strengths.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl soft-panel p-3 text-sm text-[var(--muted)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 }} className="space-y-4">
            {milestones.map((item) => (
              <div key={item.id} className="floating-card rounded-[24px] p-5">
                <div className="mb-2 flex items-center justify-between gap-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--primary-strong)]">{item.year}</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <h3 className="font-[Poppins] text-lg font-bold text-[var(--text)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.detail}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
