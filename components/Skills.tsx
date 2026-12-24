"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// Mirrors the Technical Skills section of the approved resume (/resume.pdf).
const skillGroups = [
  {
    name: "Programming Languages",
    color: "#7dd3fc",
    items: ["C", "C++", "Java", "Python", "JavaScript", "SQL"],
  },
  {
    name: "Frontend",
    color: "#34d399",
    items: ["React", "Vite", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    name: "Backend",
    color: "#2dd4bf",
    items: ["Node.js", "Express.js", "Spring Boot", "REST APIs", "JWT Authentication"],
  },
  {
    name: "Databases",
    color: "#f59e0b",
    items: ["MongoDB (Mongoose)", "MySQL"],
  },
  {
    name: "AI/ML & Data",
    color: "#60a5fa",
    items: ["Google Gemini API", "Text Embeddings & Semantic Search", "Machine Learning", "Pandas", "NumPy", "EDA", "Data Visualization", "Power BI"],
  },
  {
    name: "AI/ML (Training Exposure)",
    color: "#a78bfa",
    items: ["Generative AI", "Deep Learning", "NLP", "LLMs", "RAG", "Prompt Engineering"],
  },
  {
    name: "Embedded Systems",
    color: "#fb923c",
    items: ["Arduino (C/C++)", "Sensor Integration"],
  },
  {
    name: "Core CS & Coursework",
    color: "#f472b6",
    items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "FLAT", "Software Engineering"],
  },
  {
    name: "Developer Tools",
    color: "#c084fc",
    items: ["Git", "GitHub", "VS Code", "Microsoft Azure (Fundamentals)"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-12 text-center">
          <span className="section-label mb-3">Technical stack</span>
          <h2 className="font-[Poppins] text-4xl font-black text-[var(--text)] md:text-5xl">
            Skill <span className="gradient-text-blue">portfolio</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.name}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="section-shell rounded-[28px] p-5"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-block h-3 w-3 rounded-full" style={{ background: group.color }} />
                <h3 className="font-[Poppins] text-xl font-bold text-[var(--text)]">{group.name}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border px-3 py-1.5 text-xs font-medium text-[var(--muted)]"
                    style={{ borderColor: `${group.color}40`, background: `${group.color}12` }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
