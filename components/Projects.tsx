"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const projects = [
  {
    id: 1,
    name: "NutriSmart",
    tagline: "AI-Powered Nutrition & Recipe Intelligence",
    category: "AI/ML · Full Stack",
    status: "Ongoing",
    statusColor: "amber",
    description: "A comprehensive digital wellness platform combining AI-based recipe recommendation, health-aware filtering for conditions like diabetes, PCOS and hypertension, computer vision for ingredient recognition, meal planning, grocery cost estimation, calorie tracking dashboards, and an intelligent nutrition chatbot.",
    tech: ["Python", "AI/ML", "React", "Node.js", "Computer Vision"],
    github: "https://github.com/MadhulikaDamodara/NutriSmart",
    color: "#10b981",
    gradient: "from-emerald-50 to-teal-50",
    icon: "🍎",
    highlights: ["Health-aware filtering (Diabetes, PCOS, Hypertension)", "Computer vision ingredient recognition", "AI nutrition chatbot", "Calorie & meal tracking dashboard"],
  },
  {
    id: 2,
    name: "Visual Learning Platform",
    tagline: "Making CS Concepts Visually Intuitive",
    category: "Full Stack · EdTech",
    status: "Ongoing",
    statusColor: "blue",
    description: "An educational platform with animated, step-by-step simulations of computing concepts like DSA code execution and SQL query processing, with plans to expand across computer science topics. Bridges the gap between abstract theory and visual understanding.",
    tech: ["React", "Node.js", "Visualization Libraries"],
    github: "https://github.com/MadhulikaDamodara/Visual-Learning-Platform",
    color: "#6366f1",
    gradient: "from-indigo-50 to-purple-50",
    icon: "🎓",
    highlights: ["Animated DSA code execution", "Step-by-step SQL visualizations", "Expanding topic coverage", "Intuitive learning interface"],
  },
  {
    id: 3,
    name: "AgriField",
    tagline: "Smart Agriculture for Smart India",
    category: "Full Stack · AI/ML",
    status: "Completed",
    statusColor: "green",
    description: "Built for Smart India Hackathon — a comprehensive smart agriculture platform enabling farmers to purchase seeds and fertilizers, receive AI-based crop recommendations, interact with the farming community, and attract investors through a structured listing and pitching system.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/MadhulikaDamodara/AgriField",
    ppt: "https://drive.google.com/file/d/1UORIxxz0ZEQlGKbWWkWrDGi7IOFPv0UQ/preview",
    color: "#0ea5e9",
    gradient: "from-sky-50 to-blue-50",
    icon: "🌾",
    highlights: ["AI crop recommendation engine", "Farmer-investor marketplace", "Community interaction platform", "Smart India Hackathon project"],
  },
  {
    id: 4,
    name: "SmartRetailManager",
    tagline: "Retail Intelligence Platform",
    category: "Full Stack · Data Analytics",
    status: "Ongoing",
    statusColor: "amber",
    description: "Full-stack retail intelligence platform connecting Sellers, Buyers, and Customers in a unified ecosystem. Features automated inventory management, expiry monitoring, cron-based background jobs, tier-based loyalty programs, B2B bidding marketplace, and a supplier BNPL ledger.",
    tech: ["Node.js", "Express.js", "React", "MongoDB", "PostgreSQL"],
    github: "https://github.com/MadhulikaDamodara/Retail-Manager",
    report: "https://drive.google.com/file/d/1Op2MaGy2ViHgMt-LT7eK6tC--xwhywdZ/preview",
    arch: "https://drive.google.com/file/d/1i1pM8hE6Vk8ZV8-6onYGHXsA2lDmqaH9/preview",
    color: "#f59e0b",
    gradient: "from-amber-50 to-orange-50",
    icon: "🏪",
    highlights: ["Multi-role ecosystem (Seller/Buyer/Customer)", "Cron-based inventory automation", "B2B bidding marketplace", "Loyalty & BNPL systems"],
  },
  {
    id: 5,
    name: "Yojantha",
    tagline: "Government Scheme Discovery via AI",
    category: "AI/ML · Full Stack",
    status: "Completed",
    statusColor: "green",
    description: "AI-powered platform that matches users to relevant government welfare schemes based on their personal profile and needs. Multilingual, accessibility-first design targeting underserved populations with an intuitive interface.",
    tech: ["Python", "React", "Node.js", "Express.js"],
    github: "https://github.com/MadhulikaDamodara/Yojanta",
    ppt: "https://drive.google.com/file/d/1UORIxxz0ZEQlGKbWWkWrDGi7IOFPv0UQ/preview",
    report: "https://drive.google.com/file/d/1aWKZWH0r3NTXhHccdMBMurfR7oY6laIY/preview",
    color: "#ec4899",
    gradient: "from-pink-50 to-rose-50",
    icon: "🏛️",
    highlights: ["AI-based welfare scheme matching", "Multilingual accessibility", "Profile-based personalization", "Underserved population focus"],
  },
  {
    id: 6,
    name: "Dynamic Task Scheduler",
    tagline: "Research-Grade C++ Task Management",
    category: "Research · C++",
    status: "Accepted at ICCSCM 2026",
    statusColor: "purple",
    description: "A sophisticated C++ task scheduling system supporting subtask hierarchies, dependency management, deadline reminders, reward points, and persistent file storage. Research paper accepted at the International Conference on Computing, Science and Communications Management (ICCSCM 2026).",
    tech: ["C++", "File I/O", "DSA"],
    github: "https://github.com/MadhulikaDamodara/CPP_Project",
    paper: "https://drive.google.com/file/d/1tryQXZF4ZvXj7tIwjYJj4yeERfxnwWon/preview",
    report: "https://drive.google.com/file/d/17kQQl_T2-GVVGW7hCqgtTQen-EAyuEF0/preview",
    color: "#8b5cf6",
    gradient: "from-violet-50 to-purple-50",
    icon: "📋",
    highlights: ["Subtask hierarchy management", "Dependency graph engine", "Deadline & reward system", "ICCSCM 2026 accepted paper"],
  },
];

const statusColors: Record<string, string> = {
  amber: "bg-amber-100 text-amber-700 border-amber-200",
  blue: "bg-blue-100 text-blue-700 border-blue-200",
  green: "bg-emerald-100 text-emerald-700 border-emerald-200",
  purple: "bg-violet-100 text-violet-700 border-violet-200",
};

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay: index * 0.08 }}
      className={`relative rounded-3xl bg-gradient-to-br ${project.gradient} border border-white/80 shadow-sm overflow-hidden project-card-inner cursor-pointer`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm" style={{ background: project.color + "20", border: `1px solid ${project.color}40` }}>
              {project.icon}
            </div>
            <div>
              <span className="section-label text-[10px]">{project.category}</span>
              <h3 className="font-display font-bold text-slate-800 text-lg leading-tight">{project.name}</h3>
            </div>
          </div>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${statusColors[project.statusColor]}`}>
            {project.status}
          </span>
        </div>

        <p className="text-slate-500 text-sm leading-relaxed mb-4">{project.tagline}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map(t => (
            <span key={t} className="text-xs px-2.5 py-1 rounded-lg font-medium text-slate-600" style={{ background: project.color + "15", border: `1px solid ${project.color}30` }}>
              {t}
            </span>
          ))}
        </div>

        {/* Expand toggle */}
        <div className="flex items-center justify-between">
          <button className="text-xs font-semibold text-sky-500 hover:text-sky-700 transition-colors">
            {expanded ? "Show less ↑" : "Explore project ↓"}
          </button>
          <div className="flex gap-2" onClick={e => e.stopPropagation()}>
            {project.github && (
              <a href={project.github} target="_blank" className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-sky-500 transition-all text-xs">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
              </a>
            )}
            {(project as any).paper && (
              <a href={(project as any).paper} target="_blank" className="w-7 h-7 rounded-full bg-violet-600 text-white flex items-center justify-center hover:bg-violet-700 transition-all text-xs">
                📄
              </a>
            )}
          </div>
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-white/60 mt-4">
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{project.description}</p>
                <div className="mb-4">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Key Highlights</p>
                  <ul className="space-y-1">
                    {project.highlights.map(h => (
                      <li key={h} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.color }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2" onClick={e => e.stopPropagation()}>
                  {project.github && <a href={project.github} target="_blank" className="text-xs px-3 py-1.5 rounded-full bg-slate-900 text-white font-semibold hover:bg-sky-500 transition-all">GitHub</a>}
                  {(project as any).ppt && <a href={(project as any).ppt} target="_blank" className="text-xs px-3 py-1.5 rounded-full bg-amber-100 text-amber-700 font-semibold border border-amber-200 hover:bg-amber-500 hover:text-white transition-all">PPT</a>}
                  {(project as any).report && <a href={(project as any).report} target="_blank" className="text-xs px-3 py-1.5 rounded-full bg-pink-100 text-pink-700 font-semibold border border-pink-200 hover:bg-pink-500 hover:text-white transition-all">Report</a>}
                  {(project as any).paper && <a href={(project as any).paper} target="_blank" className="text-xs px-3 py-1.5 rounded-full bg-violet-100 text-violet-700 font-semibold border border-violet-200 hover:bg-violet-500 hover:text-white transition-all">Research Paper</a>}
                  {(project as any).arch && <a href={(project as any).arch} target="_blank" className="text-xs px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold border border-emerald-200 hover:bg-emerald-500 hover:text-white transition-all">Architecture</a>}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Color accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: project.color }} />
    </motion.div>
  );
}

const supporting = [
  { name: "Smart Plant Monitoring", icon: "🌱", tech: "IoT · Arduino", report: "https://drive.google.com/file/d/1hbjdE4aBth7SpLT6UFKjKRBjjVAiCAXm/preview" },
  { name: "SPARK – Stock Portfolio Kit", icon: "📈", tech: "Python · ARIMAX", report: "https://drive.google.com/file/d/1MCA1_PE08XnlWostKIEvV5XpTWVFG8nw/preview" },
  { name: "Tip Analysis", icon: "🧾", tech: "Python · Pandas", report: "https://drive.google.com/file/d/1X62SxH9fTirYIrW1bYrSxPeK4SIS5kUs/preview" },
  { name: "Chess Game", icon: "♟️", tech: "C Programming", github: "https://github.com/MadhulikaDamodara/chess-game-c" },
  { name: "Portfolio Website", icon: "🌐", tech: "HTML · CSS · JS", github: "https://github.com/MadhulikaDamodara/PortfolioWebpage" },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="projects" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Featured Work</p>
          <h2 className="font-display font-black text-5xl text-slate-900 mb-4">
            <span className="gradient-text-blue">Projects</span> That Matter
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">Click any card to explore the full story — from concept to implementation.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-16">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>

        {/* Supporting projects */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }}>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Supporting Projects</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {supporting.map((p) => (
              <div key={p.name} className="glass rounded-2xl p-4 border border-slate-100 hover:border-sky-200 hover:shadow-md transition-all group">
                <div className="text-xl mb-2">{p.icon}</div>
                <div className="text-sm font-semibold text-slate-700 mb-1 leading-tight">{p.name}</div>
                <div className="text-xs text-slate-400 mb-3">{p.tech}</div>
                <div className="flex gap-1.5">
                  {p.github && <a href={p.github} target="_blank" className="text-xs px-2 py-1 bg-slate-900 text-white rounded-lg hover:bg-sky-500 transition-all">GitHub</a>}
                  {p.report && <a href={p.report} target="_blank" className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-lg hover:bg-sky-100 transition-all">Report</a>}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
