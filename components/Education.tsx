"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const education = [
  {
    degree: "B.E. in Information Technology",
    institution: "Chaitanya Bharathi Institute of Technology (A)",
    location: "Hyderabad, Telangana",
    period: "Sept 2024 – June 2028",
    score: "9.71",
    scoreLabel: "CGPA",
    badge: "🏛️",
    highlight: "Among Top Academic Performers · Top 10, IT Dept",
    courses: ["Data Structures", "DAA", "DBMS", "Digital Logic", "Discrete Math", "PQT", "EDA", "Java", "Data Mining", "Enterprise App Dev"],
    color: "#0ea5e9",
  },
  {
    degree: "Intermediate (MPC) — Class XI & XII",
    institution: "Bhashyam Junior College",
    location: "Guntur, Andhra Pradesh",
    period: "2022 – 2024",
    score: "929",
    scoreLabel: "/ 1000",
    badge: "📘",
    highlight: "A Grade · Board of Intermediate Education, AP",
    courses: ["Mathematics A & B", "Physics", "Chemistry", "English", "Sanskrit"],
    color: "#6366f1",
  },
  {
    degree: "Secondary School Certificate — Class X",
    institution: "Bhashyam High School",
    location: "Guntur District, AP",
    period: "Passed April 2022",
    score: "561",
    scoreLabel: "/ 600",
    badge: "📗",
    highlight: "First Division · Board of Secondary Education, AP",
    courses: ["Telugu", "Hindi", "English", "Mathematics", "General Science", "Social Studies"],
    color: "#10b981",
  },
];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="education" className="py-24 px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <p className="section-label mb-3">Academic Background</p>
          <h2 className="font-display font-black text-5xl text-slate-900 mb-4">
            <span className="gradient-text-blue">Education</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {education.map((edu, i) => {
            const cardRef = useRef(null);
            const cardInView = useInView(cardRef, { once: true, margin: "-80px" });
            return (
              <motion.div
                key={i}
                ref={cardRef}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                animate={cardInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay: i * 0.1 }}
                className="relative bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg transition-all duration-500 group"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: edu.color }} />
                <div className="p-6 pl-8 grid md:grid-cols-[1fr_auto] gap-4 items-start">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{edu.badge}</span>
                      <div>
                        <h3 className="font-display font-bold text-slate-800 text-lg">{edu.degree}</h3>
                        <p className="text-sm text-slate-500">{edu.institution} · {edu.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ background: edu.color }}>
                        {edu.highlight}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.courses.map(c => (
                        <span key={c} className="text-xs px-2 py-1 bg-slate-50 border border-slate-100 rounded-lg text-slate-500 font-medium">{c}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="inline-block rounded-2xl p-4 min-w-[90px]" style={{ background: edu.color + "15", border: `1px solid ${edu.color}30` }}>
                      <div className="font-display font-black text-3xl" style={{ color: edu.color }}>{edu.score}</div>
                      <div className="text-xs text-slate-500 font-semibold">{edu.scoreLabel}</div>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">{edu.period}</p>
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
