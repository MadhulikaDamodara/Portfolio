"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const roles = [
  {
    org: "IEEE Women in Engineering · CBIT Student Branch",
    role: "Vice Chair",
    period: "2026 – Present",
    icon: "⚡",
    color: "#0ea5e9",
    gradient: "from-sky-50 to-blue-50",
    desc: "Elected Vice Chair of the IEEE WIE chapter at CBIT, leading initiatives to promote women in technology through events, mentorship programs, and community outreach. Co-organized the IEEE WIE Women Ideathon.",
    links: [
      { label: "LinkedIn Post", href: "https://www.linkedin.com/posts/dr-s-siva-priyanka-phd-nitw-8713b755_cbit-activity-7429224941289488384-vew5?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFHyvsIBCNur797_Be8e1EFvF7CJfHs1-nI", icon: "🔗" },
      { label: "Certificate", href: "#", cert: true, icon: "🏆" },
    ],
  },
  {
    org: "VMedha – Tech for Social Good · CBIT",
    role: "Executive Board Member",
    period: "2025 – Present",
    icon: "💡",
    color: "#10b981",
    gradient: "from-emerald-50 to-teal-50",
    desc: "Supported event planning and cross-team collaboration for tech-for-social-good initiatives. Conducted sessions and workshops to drive real learning and community impact, guided by purpose-driven innovation and collaboration.",
    links: [
      { label: "LinkedIn Post", href: "https://www.linkedin.com/posts/vmedha-cbit_techforgood-vmedhainnovation-buildingsolutions-ugcPost-7391123814522343424-lWLA?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFHyvsIBCNur797_Be8e1EFvF7CJfHs1-nI", icon: "🔗" },
    ],
  },
  {
    org: "RMC Mathematical Club · Srujana Art & Design Club · CSI CBIT",
    role: "Student Volunteer",
    period: "2024 – Present",
    icon: "🤝",
    color: "#f59e0b",
    gradient: "from-amber-50 to-orange-50",
    desc: "Active volunteer across RMC Mathematical Club, Chaitanya Srujana Art and Design Club, and CSI CBIT, organizing student events and promoting interdisciplinary engagement across mathematics, design, and computing communities.",
    links: [],
  },
  {
    org: "IT Department · CBIT",
    role: "Class Representative",
    period: "2024 – Present",
    icon: "🎓",
    color: "#8b5cf6",
    gradient: "from-violet-50 to-purple-50",
    desc: "Serving as Class Representative since the 1st semester, acting as a liaison between students and faculty, coordinating academic communication and representing peer interests.",
    links: [],
  },
];

export default function Leadership() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="leadership" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <p className="section-label mb-3">Roles & Impact</p>
          <h2 className="font-display font-black text-5xl text-slate-900 mb-4">
            Leadership & <span className="gradient-text-blue">Community</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">Beyond code — building communities, driving inclusion, and creating impact.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {roles.map((role, i) => {
            const cardRef = useRef(null);
            const cardInView = useInView(cardRef, { once: true, margin: "-60px" });
            return (
              <motion.div
                key={i}
                ref={cardRef}
                initial={{ opacity: 0, y: 40 }}
                animate={cardInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: i * 0.1 }}
                className={`relative bg-gradient-to-br ${role.gradient} rounded-3xl border border-white/80 shadow-sm p-6 hover:shadow-lg transition-all duration-500 overflow-hidden`}
              >
                <div className="absolute top-0 left-0 right-0 h-1" style={{ background: role.color }} />

                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm flex-shrink-0" style={{ background: role.color + "20", border: `1px solid ${role.color}40` }}>
                    {role.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: role.color }}>{role.org}</p>
                    <h3 className="font-display font-bold text-slate-800 text-lg leading-tight">{role.role}</h3>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">{role.period}</p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">{role.desc}</p>

                {role.links.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {role.links.map((link, j) => (
                      <a
                        key={j}
                        href={link.href}
                        target={link.href !== "#" ? "_blank" : undefined}
                        className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-semibold border transition-all duration-200"
                        style={{ background: role.color + "15", borderColor: role.color + "40", color: role.color }}
                      >
                        <span>{link.icon}</span>
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
