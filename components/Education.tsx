"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const edu = [
  {degree:"Bachelor of Engineering in Information Technology",institution:"Chaitanya Bharathi Institute of Technology (A), Hyderabad",period:"Sept 2024 – June 2028",score:"9.61",scoreLabel:"CGPA · Through Semester IV",badge:"🏛️",highlight:"IT Department",courses:["Data Structures","Design & Analysis of Algorithms","DBMS","Probability & Queueing Theory","Exploratory Data Analysis & Visualization","Java Programming","Data Mining","Enterprise Application Development"],currentLabel:"Semester V · Currently Studying",currentCourses:["Software Engineering","Machine Learning","Computer Networks","Formal Languages and Automata Theory","Operating Systems","Software Project Management"],color:"#0ea5e9"},
  {degree:"Intermediate (MPC) — Class XI & XII",institution:"Bhashyam Junior College, Guntur, AP",period:"2022 – 2024",score:"929",scoreLabel:"/ 1000",badge:"📘",highlight:"Board of Intermediate Education, AP",courses:["Mathematics A & B","Physics","Chemistry","English","Sanskrit"],color:"#6366f1"},
  {degree:"Secondary School Certificate — Class X",institution:"Bhashyam Educational Institutions, Andhra Pradesh",period:"Passed April 2022",score:"561",scoreLabel:"/ 600",badge:"📗",highlight:"Board of Secondary Education, AP",courses:["Telugu","Hindi","English","Mathematics","General Science","Social Studies"],color:"#10b981"},
];

type EducationEntry = (typeof edu)[number];

function EducationCard({ entry, index }: { entry: EducationEntry; index: number }) {
  const cardRef = useRef(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: index % 2 === 0 ? -45 : 45 }}
      animate={cardInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay: index * 0.1 }}
      className="section-shell rounded-[28px] overflow-hidden hover:-translate-y-1 transition-all duration-500 border border-sky-500/10"
    >
      <div className="h-1" style={{ background: entry.color }} />
      <div className="p-6 md:p-7 grid md:grid-cols-[1fr_auto] gap-5 items-start">
        <div>
          <div className="flex items-start gap-3 mb-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm" style={{ background: entry.color + "14", border: `1px solid ${entry.color}28` }}>{entry.badge}</div>
            <div>
              <h3 className="font-[Poppins] font-bold text-[var(--text)] text-lg md:text-xl">{entry.degree}</h3>
              <p className="text-sm text-[var(--muted)] mt-1">{entry.institution}</p>
            </div>
          </div>

          <div className="inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-white uppercase shadow-sm mb-4" style={{ background: entry.color }}>{entry.highlight}</div>

          <div className="flex flex-wrap gap-2">
            {entry.courses.map((course) => (
              <span key={course} className="text-[11px] px-2.5 py-1.5 rounded-full border border-slate-200 font-medium text-[var(--text)]" style={{ background: "rgba(148,163,184,0.08)" }}>{course}</span>
            ))}
          </div>

          {entry.currentCourses && (
            <div className="mt-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--muted)] mb-2">{entry.currentLabel}</p>
              <div className="flex flex-wrap gap-2">
                {entry.currentCourses.map((course) => (
                  <span key={course} className="text-[11px] px-2.5 py-1.5 rounded-full border border-dashed border-slate-200 font-medium text-[var(--text)]" style={{ background: "rgba(148,163,184,0.08)" }}>{course}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="text-center md:min-w-[130px]">
          <div className="inline-flex flex-col items-center justify-center rounded-[22px] p-4 min-w-[110px] shadow-sm" style={{ background: entry.color + "12", border: `1px solid ${entry.color}28` }}>
            <div className="font-[Poppins] font-black text-3xl leading-none" style={{ color: entry.color }}>{entry.score}</div>
            <div className="text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mt-2">{entry.scoreLabel}</div>
          </div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--muted)] mt-3">{entry.period}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref,{once:true});
  return (
    <section id="education" className="py-24 px-6 overflow-x-clip">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} className="text-center mb-14">
          <span className="section-label mb-3">Academic Background</span>
          <h2 className="font-[Poppins] font-black text-4xl md:text-5xl text-[var(--text)] mb-4"><span className="gradient-text-blue">Education</span></h2>
        </motion.div>

        <div className="space-y-5">
          {edu.map((entry, index) => (
            <EducationCard key={entry.degree} entry={entry} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
