"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const roles = [
  {org:"VMedha – Tech for Social Good · CBIT",role:"Executive Board Member – Technical Team",period:"2025–2026 · Concluded",icon:"💡",color:"#10b981",grad:"from-emerald-50 to-teal-50",desc:"Coordinated cross-team planning and on-ground execution for technical club events and outreach activities focused on social impact and innovation.",links:[{label:"LinkedIn Post",href:"https://www.linkedin.com/posts/vmedha-cbit_techforgood-vmedhainnovation-buildingsolutions-ugcPost-7391123814522343424-lWLA?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFHyvsIBCNur797_Be8e1EFvF7CJfHs1-nI"}]},
  {org:"CSI Student Chapter · RMC Mathematical Club · Chaitanya Srujana Art & Design Club",role:"Student Volunteer",period:"",icon:"🤝",color:"#f59e0b",grad:"from-amber-50 to-orange-50",desc:"Active in organizing and supporting interdisciplinary technical and cultural events that connect students across mathematics, creativity, and computing communities.",links:[]},
  {org:"IT Department · CBIT",role:"Class Representative",period:"Since Semester I",icon:"🎓",color:"#8b5cf6",grad:"from-violet-50 to-purple-50",desc:"Serving as Class Representative for the IT Department, CBIT, since Semester I and facilitating communication between students and faculty.",links:[]},
  {org:"IEEE Women in Engineering (WIE)",role:"Organizer – IEEE WIE Women Ideathon",period:"",icon:"🚀",color:"#ec4899",grad:"from-pink-50 to-rose-50",desc:"",links:[]},
];

type LeadershipRole = (typeof roles)[number];

function LeadershipCard({ role, index }: { role: LeadershipRole; index: number }) {
  const cardRef = useRef(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={cardInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: index * 0.09 }}
      className="section-shell rounded-[28px] p-6 hover:-translate-y-1 transition-all duration-500 relative overflow-hidden border border-sky-500/10"
    >
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: role.color }} />
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm flex-shrink-0" style={{ background: role.color + "18", border: `1px solid ${role.color}32` }}>{role.icon}</div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] mb-1" style={{ color: role.color }}>{role.org}</p>
          <h3 className="font-[Poppins] font-bold text-[var(--text)] text-lg leading-tight">{role.role}</h3>
          {role.period && <p className="text-[11px] text-[var(--muted)] font-medium mt-1 uppercase tracking-[0.12em]">{role.period}</p>}
        </div>
      </div>
      {role.desc && <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">{role.desc}</p>}
      {role.links.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {role.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full font-semibold border transition-all duration-200"
              style={{ background: role.color + "14", borderColor: role.color + "32", color: role.color }}
            >
              ↗ {link.label}
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function Leadership() {
  const ref = useRef(null);
  const inView = useInView(ref,{once:true});
  return (
    <section id="leadership" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} className="text-center mb-14">
          <span className="section-label mb-3">Roles & Impact</span>
          <h2 className="font-[Poppins] font-black text-4xl md:text-5xl text-[var(--text)] mb-4">Leadership & <span className="gradient-text-blue">Community</span></h2>
          <p className="text-[var(--muted)] max-w-lg mx-auto text-base md:text-lg">Beyond code — building communities, driving inclusion, and creating meaningful impact.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {roles.map((role, index) => (
            <LeadershipCard key={role.role} role={role} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
