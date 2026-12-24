"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const roles = ["Full-Stack Developer", "AI/ML Enthusiast", "Researcher", "Community Leader"];
const metrics = [
  { label: "CGPA", value: "9.61" },
  { label: "Projects", value: "6+" },
  { label: "Research", value: "2" },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden animated-gradient">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(125,211,252,0.12),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(96,165,250,0.12),transparent_28%)]" />
      <div className="absolute left-16 top-28 h-52 w-52 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="absolute bottom-16 right-14 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-14 pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/20 glass px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              B.E. Information Technology · CBIT
            </div>

            <h1 className="font-[Poppins] text-5xl font-black leading-[0.92] tracking-[-0.06em] text-[var(--text)] md:text-6xl xl:text-[5.5rem]">
              Damodara
              <span className="mt-2 block gradient-text-blue">Lakshmi</span>
              <span className="mt-1 block text-[var(--muted)]">Madhulika</span>
            </h1>

            <div className="mt-6 flex min-h-[52px] items-center">
              <div className="flex items-center gap-2 text-lg font-semibold text-[var(--muted)] md:text-2xl">
                <div className="relative overflow-hidden rounded-md soft-panel px-3 py-1 shadow-inner shadow-sky-400/10">
                  <div className="animate-[pulse-soft_1.8s_ease-in-out_infinite] text-[var(--primary-strong)]">
                    {roles.slice(0, 2).join(" · ")}
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
              I am an Information Technology undergraduate building full-stack and AI/GenAI-powered platforms with a strong focus on practical impact, research-driven thinking, and user-centric product design.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="brand-button brand-button-primary px-6 py-3.5 text-sm md:text-base">
                View Projects
              </a>
              <a href="#contact" className="brand-button brand-button-secondary px-6 py-3.5 text-sm md:text-base">
                Get In Touch
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[var(--muted)]">
              <a href="https://www.linkedin.com/in/damodara-lakshmi-madhulika-402532324/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--primary-strong)]">LinkedIn</a>
              <a href="https://github.com/MadhulikaDamodara" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--primary-strong)]">GitHub</a>
              <a href="mailto:lakshmimadhulikadamodara@gmail.com" className="hover:text-[var(--primary-strong)]">Email</a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
            <div className="relative mx-auto max-w-[520px] rounded-[32px] glass p-4 shadow-[0_40px_100px_rgba(2,6,23,0.72)]">
              <div className="rounded-[26px] border border-sky-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text)]">
                    Portfolio
                  </span>
                </div>

                <div className="mb-5 overflow-hidden rounded-2xl border glass p-4">
                  <Image
                    src="https://i.ibb.co/bc2yPTK/Chat-GPT-Image-Jun-16-2026-12-50-42-AM.png"
                    alt="Madhulika portrait"
                    width={520}
                    height={360}
                    sizes="(max-width: 520px) 100vw, 520px"
                    loading="eager"
                    className="h-[360px] w-full rounded-xl object-cover object-center"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {metrics.map((item) => (
                    <div key={item.label} className="rounded-2xl soft-panel p-3 text-center">
                      <div className="font-[Poppins] text-xl font-black text-[var(--primary-strong)]">{item.value}</div>
                      <div className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
