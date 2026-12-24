"use client";
import { Fragment, useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

interface Project {
  id: number;
  name: string;
  tagline: string;
  cat: string;
  status: string;
  sc: "amber" | "blue" | "green" | "purple";
  desc: string;
  tech: string[];
  github?: string;
  color: string;
  icon: string;
  hi: string[];
  ppt?: string;
  report?: string;
  paper?: string;
  arch?: string;
}

const projects: Project[] = [
  {id:1,name:"SmartRetailManager",tagline:"Full-stack retail management platform",cat:"Full Stack · Business Systems",status:"Completed",sc:"amber",desc:"Developed a role-based platform for sellers, store buyers and customers with 17 role-specific modules and 27 REST API endpoints, covering POS billing, inventory, restocking, shrinkage tracking, B2B sourcing and bidding, and order tracking.",tech:["React","Node.js","Express.js","MongoDB","JWT","PWA"],github:"https://github.com/MadhulikaDamodara/Retail-Manager",color:"#f59e0b",icon:"🏪",hi:["Supplier ledgers for dues and payments","Expiry alerts for stock expiring within 30 days","Discount and local-offer pricing","Installable PWA with offline storage"]},
  {id:2,name:"NutriSmart",tagline:"Nutrition & recipe recommendation platform · AI features planned",cat:"Full Stack · Health Tech",status:"Ongoing",sc:"green",desc:"Developing a Spring Boot and React platform with ingredient-based recipe search, nutritional analysis across 150+ recipes, and health-condition-based recipe filtering (e.g., diabetes, hypertension, PCOS). Computer-vision ingredient recognition and a conversational nutrition chatbot are planned features.",tech:["Java","Spring Boot","MySQL","React","JWT"],github:"https://github.com/MadhulikaDamodara/NutriSmart",color:"#10b981",icon:"🍎",hi:["Ingredient-based recipe search","Nutritional analysis across 150+ recipes","Diabetes, hypertension and PCOS filtering","Computer vision and chatbot planned"]},
  {id:3,name:"Yojantha",tagline:"AI-powered government scheme discovery",cat:"AI/ML · Full Stack",status:"Completed",sc:"blue",desc:"Team-developed MERN application, built with Dokuparthi Shravista, for personalised government scheme recommendations, with semantic scheme discovery using text embeddings, a Gemini-powered chatbot, user authentication, scheme browsing and application tracking. Multilingual support is planned as future scope.",tech:["MongoDB","Express.js","React","Node.js","Google Gemini API","Text Embeddings"],github:"https://github.com/MadhulikaDamodara/Yojanta",color:"#0ea5e9",icon:"🏛️",hi:["Embedding-based semantic scheme discovery","Gemini-powered chatbot","Authentication, scheme browsing and application tracking","Team project · multilingual support planned"]},
  {id:4,name:"AgriField",tagline:"Smart agriculture platform · Smart India Hackathon",cat:"Web · Hackathon",status:"Team Project",sc:"green",desc:"Smart India Hackathon team project. Team (proposed): eight modules, including crop recommendation, disease prediction, an AI chatbot, price prediction and a marketplace, with role-based access for farmers, investors and administrators. Individual (implemented): built the web interface pages (registration, profile, cart, checkout) and an Express.js chatbot endpoint using the OpenAI Chat Completions API.",tech:["HTML","CSS","JavaScript","Express.js","OpenAI API"],github:"https://github.com/MadhulikaDamodara/AgriField",ppt:"https://drive.google.com/file/d/1UORIxxz0ZEQlGKbWWkWrDGi7IOFPv0UQ/preview",color:"#0ea5e9",icon:"🌾",hi:["Individual: web interface pages","Individual: Express.js chatbot endpoint (OpenAI API)","Team: eight proposed modules"]},
  {id:5,name:"Visual Learning Platform",tagline:"DSA concepts visualized interactively",cat:"Frontend · EdTech",status:"Ongoing",sc:"purple",desc:"Building an interactive platform for DSA algorithm visualisation, with step-by-step simulations, an in-browser code editor, quizzes, complexity tables and progress tracking. SQL query visualisation is planned.",tech:["React","Vite","JavaScript"],github:"https://github.com/MadhulikaDamodara/Visual-Learning-Platform",color:"#6366f1",icon:"🎓",hi:["Early-stage development","Step-by-step DSA simulations","In-browser code editor and quizzes","SQL visualisation planned"]},
  {id:6,name:"Dynamic Task Scheduler",tagline:"Completed C++ productivity system",cat:"Research · C++",status:"Completed",sc:"purple",desc:"Completed the C++ task scheduler with seven verified features, including subtask hierarchies, dependency tracking, reminders, file persistence, undo operations, reward tracking, and authentication. A first-author ICCSCM 2026 paper was accepted; publication and conference participation remain pending.",tech:["C++","File I/O","DSA"],github:"https://github.com/MadhulikaDamodara/CPP_Project",paper:"https://drive.google.com/file/d/1D1oekSG59eGjz8C6MnI38hQD9dvu-Hhk/preview",color:"#8b5cf6",icon:"📋",hi:["Seven verified features","Subtask and dependency management","Persistence and undo logic","Accepted first-author paper"]},
];

const SC: Record<Project["sc"],string> = {
  amber:"bg-amber-500/15 text-[var(--text)] border border-amber-400/30",
  blue:"bg-sky-500/15 text-[var(--text)] border border-sky-400/30",
  green:"bg-emerald-500/15 text-[var(--text)] border border-emerald-400/30",
  purple:"bg-violet-500/15 text-[var(--text)] border border-violet-400/30",
};

// Optional line-break points at camelCase joins, e.g. "SmartRetail<wbr>Manager", so long names wrap cleanly on narrow screens.
function withWordBreaks(name: string) {
  return name.replace(/([a-z])([A-Z])/g, "$1\n$2").split("\n").map((part, i) => (
    <Fragment key={i}>{i > 0 && <wbr />}{part}</Fragment>
  ));
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-12 text-center">
          <span className="section-label mb-3">Featured work</span>
          <h2 className="font-[Poppins] text-4xl font-black text-[var(--text)] md:text-5xl">
            Selected <span className="gradient-text-blue">projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const isOpen = openId === project.id;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="section-shell rounded-[30px] p-5 transition-transform duration-300 hover:-translate-y-1 border border-sky-500/10"
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3 max-sm:min-w-0 sm:flex-1">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl" style={{ background: `${project.color}18`, border: `1px solid ${project.color}35` }}>
                      {project.icon}
                    </div>
                    <div className="max-sm:min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">{project.cat}</div>
                      <h3 className="font-[Poppins] text-xl font-bold text-[var(--text)] max-sm:text-lg max-sm:break-words">{withWordBreaks(project.name)}</h3>
                    </div>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${SC[project.sc]}`}>
                    {project.status}
                  </span>
                </div>

                <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{project.tagline}</p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full border soft-panel px-2 py-1 text-[10px] font-medium text-[var(--muted)]">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 pb-3">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : project.id)}
                    className="text-sm font-semibold text-[var(--primary-strong)]"
                  >
                    {isOpen ? "Hide details" : "Explore project"}
                  </button>

                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-[var(--muted)] transition-colors hover:text-[var(--primary-strong)]">
                      GitHub ↗
                    </a>
                  )}
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden border-t border-white/5 pt-4"
                    >
                      <p className="mb-3 text-sm leading-relaxed text-[var(--muted)]">{project.desc}</p>

                      <div className="mb-4 space-y-2">
                        {project.hi.map((item) => (
                          <div key={item} className="flex items-start gap-2 text-sm text-[var(--muted)]">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full" style={{ background: project.color }} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="rounded-full soft-panel px-3 py-1.5 text-[10px] font-semibold text-[var(--text)]">GitHub</a>}
                        {project.ppt && <a href={project.ppt} target="_blank" rel="noopener noreferrer" className="rounded-full bg-amber-500/15 px-3 py-1.5 text-[10px] font-semibold text-[var(--text)]">PPT</a>}
                        {project.report && <a href={project.report} target="_blank" rel="noopener noreferrer" className="rounded-full bg-pink-500/15 px-3 py-1.5 text-[10px] font-semibold text-[var(--text)]">Report</a>}
                        {project.paper && <a href={project.paper} target="_blank" rel="noopener noreferrer" className="rounded-full bg-violet-500/15 px-3 py-1.5 text-[10px] font-semibold text-[var(--text)]">Paper</a>}
                        {project.arch && <a href={project.arch} target="_blank" rel="noopener noreferrer" className="rounded-full bg-emerald-500/15 px-3 py-1.5 text-[10px] font-semibold text-[var(--text)]">Architecture</a>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
