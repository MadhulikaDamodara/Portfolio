"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const milestones = [
  { year: "2007", title: "Born in Guntur, AP", desc: "Started the journey in Andhra Pradesh, India.", icon: "🌱" },
  { year: "2022", title: "SSC — First Division", desc: "Completed Class X at Bhashyam High School, Guntur with 561/600.", icon: "📚" },
  { year: "2024", title: "Intermediate — A Grade", desc: "Completed MPC at Bhashyam Junior College, Guntur with 929/1000.", icon: "🎯" },
  { year: "2024", title: "Joined CBIT", desc: "Started B.E. Information Technology at CBIT (A), Hyderabad. Now maintaining 9.71 CGPA — among top performers.", icon: "🏛️" },
  { year: "2024", title: "Class Representative", desc: "Elected Class Representative since Semester 1, bridging students and faculty.", icon: "🤝" },
  { year: "2025", title: "Research Published", desc: "Authored paper on Dynamic Task Scheduler accepted at ICCSCM 2026.", icon: "🔬" },
  { year: "2025", title: "VMedha EB Member", desc: "Joined executive board of VMedha — Tech for Social Good, driving impactful student initiatives.", icon: "⚡" },
  { year: "2026", title: "IEEE WIE Vice Chair", desc: "Elected Vice Chair of IEEE Women in Engineering, CBIT — leading tech inclusion initiatives.", icon: "🏆" },
  { year: "2026", title: "Google AI/ML Intern", desc: "Currently undertaking AI/ML internship via Google for Developers, AICTE EduSkills.", icon: "🚀" },
];

function TimelineCard({ item, index }: { item: typeof milestones[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className={`flex items-center gap-4 ${isLeft ? "flex-row" : "flex-row-reverse"} mb-8`}>
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
        className={`flex-1 ${isLeft ? "text-right" : "text-left"}`}
      >
        <div className={`inline-block glass rounded-2xl p-4 shadow-sm border border-sky-100 max-w-xs ${isLeft ? "ml-auto" : "mr-auto"}`}>
          <div className={`flex items-center gap-2 mb-1 ${isLeft ? "justify-end" : "justify-start"}`}>
            <span className="text-2xl">{item.icon}</span>
            <span className="text-xs font-bold text-sky-500 tracking-widest uppercase">{item.year}</span>
          </div>
          <h3 className="font-display font-bold text-slate-800 text-sm mb-1">{item.title}</h3>
          <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
        </div>
      </motion.div>

      {/* Center dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex-shrink-0 w-4 h-4 rounded-full bg-sky-500 border-4 border-white shadow-md z-10"
      />

      <div className="flex-1" />
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="about" className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-sky-50/30 to-white pointer-events-none" />
      <div className="max-w-5xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">My Story</p>
          <h2 className="font-display font-black text-5xl text-slate-900 mb-4">
            The <span className="gradient-text-blue">Journey</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto leading-relaxed">
            From Guntur to Hyderabad — a journey of curiosity, code, and community impact.
          </p>
        </motion.div>

        {/* Interests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center mb-16"
        >
          {["AI / ML", "Full-Stack Engineering", "Data Analytics", "Research", "Leadership", "Problem Solving"].map((tag) => (
            <span key={tag} className="px-4 py-2 bg-sky-50 border border-sky-200 text-sky-700 rounded-full text-sm font-semibold hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all duration-300 cursor-default">
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 timeline-line transform -translate-x-1/2" />
          {milestones.map((m, i) => <TimelineCard key={i} item={m} index={i} />)}
        </div>
      </div>
    </section>
  );
}
