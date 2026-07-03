"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

const ROLES = ["AI/ML Enthusiast", "Full-Stack Developer", "Research Author", "IEEE WIE Vice Chair", "Problem Solver"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 30 });
  const bgX = useTransform(springX, [0, 1], ["0%", "30%"]);
  const bgY = useTransform(springY, [0, 1], ["0%", "30%"]);

  // Typewriter
  useEffect(() => {
    const role = ROLES[roleIndex];
    let timeout: NodeJS.Timeout;
    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
      } else {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let mx = w / 2, my = h / 2;

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    const onMouse = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouse);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        const dx = mx - p.x, dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          p.vx += dx / dist * 0.015;
          p.vy += dy / dist * 0.015;
        }
        p.vx *= 0.97; p.vy *= 0.97;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(14,165,233,${p.alpha})`;
        ctx.fill();
      });

      // Connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(14,165,233,${0.08 * (1 - d / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient"
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Reactive gradient blob */}
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(14,165,233,0.12) 0%, rgba(99,102,241,0.06) 50%, transparent 70%)",
          left: bgX,
          top: bgY,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Floating blobs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-sky-100/60 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-32 left-16 w-48 h-48 bg-indigo-100/50 rounded-full blur-3xl animate-float-delay pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-32 h-32 bg-blue-100/40 rounded-full blur-2xl animate-float-slow pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 border border-sky-200 text-sky-600 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            B.E. Information Technology · CBIT · CGPA 9.71
          </motion.div>

          <h1 className="font-display font-black text-5xl lg:text-7xl leading-[1.05] tracking-tight text-slate-900 mb-4">
            Damodara<br />
            <span className="gradient-text-blue">Lakshmi</span><br />
            Madhulika
          </h1>

          <div className="h-12 mb-6">
            <p className="text-xl font-semibold text-slate-600">
              <span className="gradient-text-blue">{displayed}</span>
              <span className="animate-pulse text-sky-400">|</span>
            </p>
          </div>

          <p className="text-slate-500 text-lg leading-relaxed max-w-lg mb-8">
            Building intelligent solutions through AI, software engineering & research. IEEE WIE Vice Chair. Research paper accepted at ICCSCM 2026.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04, boxShadow: "0 20px 60px rgba(14,165,233,0.3)" }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 bg-slate-900 text-white font-semibold rounded-full text-sm hover:bg-sky-500 transition-all duration-300 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 bg-white text-slate-800 font-semibold rounded-full text-sm border border-slate-200 hover:border-sky-300 hover:text-sky-500 transition-all duration-300"
            >
              Get In Touch
            </motion.a>
          </div>

          {/* Socials */}
          <div className="flex gap-4">
            {[
              { href: "https://www.linkedin.com/in/damodara-lakshmi-madhulika-402532324/", icon: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" },
              { href: "https://github.com/MadhulikaDamodara", icon: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" },
              { href: "mailto:lakshmimadhulikadamodara@gmail.com", icon: "M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z", onclick: true },
            ].map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target={s.onclick ? undefined : "_blank"}
                onClick={s.onclick ? (e) => { e.preventDefault(); window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=lakshmimadhulikadamodara@gmail.com&su=Hello Madhulika`, '_blank'); } : undefined}
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-500 hover:border-sky-300 transition-all shadow-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d={s.icon} /></svg>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right: floating stat cards */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
          className="relative hidden lg:flex items-center justify-center"
        >
          <div className="relative w-80 h-80">
            {/* Center avatar */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                <img
                  src="https://i.ibb.co/bc2yPTK/Chat-GPT-Image-Jun-16-2026-12-50-42-AM.png"
                  alt="Madhulika"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-sky-200/40 animate-spin-slow" />
            </div>

            {/* Floating stat chips */}
            {[
              { label: "CGPA", value: "9.71", icon: "🎓", pos: "-top-4 -left-8" },
              { label: "Projects", value: "11+", icon: "💻", pos: "-top-4 -right-8" },
              { label: "IEEE WIE", value: "Vice Chair", icon: "⚡", pos: "-bottom-4 -left-8" },
              { label: "Research", value: "ICCSCM 2026", icon: "🔬", pos: "-bottom-4 -right-4" },
            ].map((chip, i) => (
              <motion.div
                key={i}
                className={`absolute ${chip.pos} glass rounded-2xl px-3 py-2 shadow-lg border border-sky-100`}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{chip.icon}</span>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">{chip.label}</div>
                    <div className="text-sm font-bold text-slate-800">{chip.value}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-400 font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-slate-300 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-sky-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
