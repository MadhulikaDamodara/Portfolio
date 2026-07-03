"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="experience" className="py-24 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <p className="section-label mb-3">Work</p>
          <h2 className="font-display font-black text-5xl text-slate-900 mb-4">
            <span className="gradient-text-blue">Experience</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="relative bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden group hover:shadow-xl transition-all duration-500"
        >
          {/* Top gradient bar */}
          <div className="h-1 bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500" />

          <div className="p-8">
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-md bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100">
                  🤖
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display font-bold text-slate-800 text-xl">AI / ML Virtual Intern</h3>
                    <p className="text-sky-500 font-semibold text-sm">Google for Developers – AICTE EduSkills Program</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-600 text-xs font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                      Virtual Internship
                    </span>
                    <span className="text-xs text-slate-400 font-medium">2026 – Ongoing</span>
                  </div>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  Undertaking a structured AI/ML virtual internship through the AICTE EduSkills program in collaboration with Google for Developers, gaining hands-on experience with machine learning concepts, model development, and applied AI techniques aligned with industry practices.
                </p>

                {/* Skills gained */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {["Machine Learning", "Model Development", "Applied AI", "Python", "Data Analysis"].map(s => (
                    <span key={s} className="text-xs px-3 py-1 rounded-full bg-sky-50 text-sky-600 border border-sky-100 font-medium">{s}</span>
                  ))}
                </div>

                {/* Offer letter */}
                <a
                  href="https://drive.google.com/file/d/1AJxgrdzsoEH59YPVUJWPKSnSTQdLMTDQ/preview"
                  target="_blank"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-sky-500 transition-all duration-300"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  View Offer Letter
                </a>
              </div>
            </div>
          </div>

          {/* Side accent */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-sky-400 to-indigo-500" />
        </motion.div>

        {/* Currently working on */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-6 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm"
        >
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-bold text-slate-700">Currently Working On</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Advanced Prompt Engineering for LLM Applications", "Data Structures & Algorithms", "AI-Powered Product Development"].map(item => (
                <span key={item} className="text-xs px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 font-semibold">{item}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
