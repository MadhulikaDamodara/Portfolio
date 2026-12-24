"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const internships = [
  {
    role: "AI Engineer Intern",
    organization: "eVallabs Infotech Private Limited",
    mode: "Hyderabad (Offline)",
    period: "08 June–12 July 2026",
    duration: "6 weeks, 150 hours",
    status: "Completed",
    icon: "🤖",
    description: [
      "Trained in Python, NumPy, Pandas, Machine Learning, Deep Learning, NLP (tokenization, TF-IDF), Large Language Models, Generative AI, Prompt Engineering and Retrieval-Augmented Generation (RAG).",
      "AI-Powered Student Query Assistant (Python, NLP, Generative AI): prepared the requirements analysis, architecture, workflow design, module and prompt design, and documentation as a design-phase deliverable. The application was not implemented or deployed.",
    ],
    skills: ["Python", "NLP", "Generative AI", "LLMs", "RAG", "Prompt Engineering", "Design Documentation"],
  },
  {
    role: "AI/ML Intern",
    organization: "Google for Developers · AICTE EduSkills",
    mode: "Virtual",
    period: "01 June–01 August 2026",
    status: "Completed",
    icon: "📊",
    description: "Applied Python, data preprocessing, exploratory data analysis, and machine learning techniques through hands-on projects.",
    skills: ["Python", "EDA", "Machine Learning", "Data Preprocessing", "Applied AI"],
  },
  {
    role: "Data Analytics Intern",
    organization: "Navodita Infotech",
    mode: "Virtual",
    period: "03 July–02 August 2026",
    status: "Completed",
    icon: "📈",
    description: "Completed five analytics projects covering customer segmentation, sales and revenue forecasting, market basket analysis, sentiment analysis, and Power BI dashboards.",
    skills: ["Customer Segmentation", "Forecasting", "Market Basket Analysis", "Sentiment Analysis", "Power BI"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref,{once:true});
  return (
    <section id="experience" className="py-24 px-6 section-shell">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} className="text-center mb-14">
          <span className="section-label mb-3">Work</span>
          <h2 className="font-[Poppins] font-black text-4xl md:text-5xl text-[var(--text)] mb-4"><span className="gradient-text-blue">Experience</span></h2>
        </motion.div>
        <div className="space-y-5">
          {internships.map((internship, index) => (
            <motion.div
              key={internship.role + internship.organization}
              initial={{opacity:0,y:40}}
              animate={inView?{opacity:1,y:0}:{}}
              transition={{delay:index * 0.12}}
              className="soft-panel rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(2,6,23,0.32)] hover:shadow-[0_18px_32px_rgba(14,165,233,0.15)] transition-all duration-500">
              <div className="h-1 bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500"/>
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-md bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 flex-shrink-0">{internship.icon}</div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-[Poppins] font-bold text-[var(--text)] text-xl">{internship.role}</h3>
                        <p className="text-[var(--primary-strong)] font-semibold text-sm">{internship.organization}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[var(--text)] text-xs font-bold">
                          {internship.status}
                        </span>
                        <span className="text-xs text-[var(--muted)] font-medium">{internship.period}</span>
                      </div>
                    </div>
                    {([] as string[]).concat(internship.description).map((line) => (
                      <p key={line} className="text-[var(--muted)] text-sm leading-relaxed mb-3">{line}</p>
                    ))}
                    <p className="text-xs text-[var(--muted)] mb-4">{internship.mode}{internship.duration ? ` · ${internship.duration}` : ""}</p>
                    <div className="flex flex-wrap gap-2">
                      {internship.skills.map(skill => (
                        <span key={skill} className="text-xs px-3 py-1 rounded-full soft-panel text-[var(--text)] border border-sky-200 font-medium">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
