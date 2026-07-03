"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

const stats = [
  { label: "CGPA", value: 9.71, suffix: "", display: "9.71", icon: "🎓", color: "#0ea5e9", desc: "Top Academic Performer · IT Dept, CBIT", isFloat: true },
  { label: "Featured Projects", value: 6, suffix: "+", display: "6+", icon: "💻", color: "#6366f1", desc: "Spanning AI/ML, Full-Stack & Research", isFloat: false },
  { label: "Research Papers", value: 1, suffix: "", display: "1", icon: "🔬", color: "#8b5cf6", desc: "Accepted at ICCSCM 2026", isFloat: false },
  { label: "Certifications", value: 5, suffix: "+", display: "5+", icon: "🏆", color: "#10b981", desc: "Azure, IBM, NPTEL, Salesforce & more", isFloat: false },
  { label: "Leadership Roles", value: 4, suffix: "", display: "4", icon: "⚡", color: "#f59e0b", desc: "IEEE WIE, VMedha, CSI, Class Rep", isFloat: false },
  { label: "Internship", value: 1, suffix: "", display: "1", icon: "🚀", color: "#ec4899", desc: "Google for Developers · AICTE EduSkills", isFloat: false },
];

const achievements = [
  { title: "CGPA 9.71 / 10.0", sub: "Among Top Academic Performers · IT Dept, CBIT", icon: "🎓", color: "#0ea5e9" },
  { title: "Research Paper Accepted", sub: "ICCSCM 2026 · Dynamic Task Scheduler", icon: "📄", color: "#8b5cf6" },
  { title: "IEEE WIE Vice Chair", sub: "CBIT Student Branch · 2026", icon: "⚡", color: "#0ea5e9" },
  { title: "Google AI/ML Virtual Internship", sub: "EduSkills Program · 2026", icon: "🤖", color: "#10b981" },
  { title: "SIH Participant", sub: "Smart India Hackathon · AgriField Team", icon: "🌾", color: "#f59e0b" },
  { title: "Class Representative", sub: "CBIT · IT Department · Since 1st Semester", icon: "🎯", color: "#6366f1" },
];

const certs = [
  { name: "Azure Fundamentals (AZ-900)", issuer: "Microsoft", icon: "☁️", status: "Certified", link: "https://drive.google.com/file/d/1i8TV-Ovz3FwcriP0FQvkk9Wc7fpbikxG/preview" },
  { name: "Azure Administrator (AZ-104)", issuer: "Microsoft", icon: "☁️", status: "In Progress", link: null },
  { name: "Applied Artificial Intelligence", issuer: "IBM SkillsBuild", icon: "🤖", status: "Certified", link: "https://drive.google.com/file/d/1YO-DuK-TCs_nCWoF8EwJ1JlguHTFSvXW/preview" },
  { name: "Generative AI", issuer: "NPTEL", icon: "✨", status: "Certified", link: "https://drive.google.com/file/d/1CWqYDPmH0bSCEnYEWA08heC-pzqlNlyS/preview" },
  { name: "AI-Driven Autonomous Systems", issuer: "Intl. Short-Term Training", icon: "🎯", status: "Completed", link: "https://drive.google.com/file/d/17cIZly0JVlAoOZwMSF-JvCFuKRJQzIGP/preview" },
  { name: "Agent Blazer – Innovator & Champion", issuer: "Salesforce", icon: "⚡", status: "Earned", link: "https://drive.google.com/file/d/1P3EU3Cag10oh0MqdFYwvdioyG0-0rWVf/preview" },
];

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="achievements" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <p className="section-label mb-3">Milestones</p>
          <h2 className="font-display font-black text-5xl text-slate-900 mb-4">
            <span className="gradient-text-blue">Achievements</span> & Credentials
          </h2>
        </motion.div>

        {/* Animated stat counters */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="relative rounded-2xl p-4 text-center overflow-hidden border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all group"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `linear-gradient(135deg, ${s.color}08, ${s.color}04)` }} />
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="font-display font-black text-2xl mb-0.5" style={{ color: s.color }}>
                {s.isFloat ? s.display : <Counter target={s.value} suffix={s.suffix} />}
              </div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">{s.label}</div>
              <div className="text-xs text-slate-400 leading-tight">{s.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Achievement cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {achievements.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.07 }}
              className="flex items-start gap-4 p-4 rounded-2xl border border-slate-100 bg-white hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: a.color + "15", border: `1px solid ${a.color}30` }}>
                {a.icon}
              </div>
              <div>
                <div className="font-semibold text-slate-800 text-sm">{a.title}</div>
                <div className="text-xs text-slate-400 mt-0.5">{a.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }}>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Certifications</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {certs.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.55 + i * 0.06 }}
                className="flex items-center gap-3 p-3 rounded-2xl border border-slate-100 bg-white hover:border-sky-200 hover:shadow-sm transition-all"
              >
                <span className="text-xl">{c.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-slate-700 truncate">{c.name}</div>
                  <div className="text-xs text-slate-400">{c.issuer}</div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${c.status === "In Progress" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>
                    {c.status}
                  </span>
                  {c.link && (
                    <a href={c.link} target="_blank" className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs hover:bg-sky-500 transition-all">
                      ↗
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
