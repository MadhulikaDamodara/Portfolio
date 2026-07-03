"use client";
import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const nodes = [
  { id: "Python", group: "lang", x: 50, y: 50 },
  { id: "C++", group: "lang", x: 20, y: 30 },
  { id: "JavaScript", group: "lang", x: 80, y: 25 },
  { id: "Java", group: "lang", x: 15, y: 65 },
  { id: "C", group: "lang", x: 35, y: 15 },
  { id: "React", group: "web", x: 70, y: 55 },
  { id: "Node.js", group: "web", x: 60, y: 75 },
  { id: "Express", group: "web", x: 85, y: 70 },
  { id: "HTML/CSS", group: "web", x: 90, y: 45 },
  { id: "MongoDB", group: "db", x: 40, y: 80 },
  { id: "PostgreSQL", group: "db", x: 20, y: 80 },
  { id: "SQL", group: "db", x: 10, y: 50 },
  { id: "AI/ML", group: "ai", x: 50, y: 25 },
  { id: "Pandas", group: "ai", x: 65, y: 15 },
  { id: "NumPy", group: "ai", x: 75, y: 35 },
  { id: "Computer Vision", group: "ai", x: 30, y: 45 },
  { id: "Azure", group: "tools", x: 80, y: 85 },
  { id: "Git", group: "tools", x: 55, y: 90 },
  { id: "Arduino", group: "tools", x: 25, y: 90 },
];

const groupColors: Record<string, string> = {
  lang: "#0ea5e9",
  web: "#6366f1",
  db: "#10b981",
  ai: "#f59e0b",
  tools: "#ec4899",
};

const groupLabels: Record<string, string> = {
  lang: "Languages",
  web: "Web Dev",
  db: "Databases",
  ai: "AI & Data",
  tools: "Tools",
};

const edges = [
  [0, 1], [0, 2], [0, 4], [0, 12], [0, 15],
  [2, 5], [2, 6], [2, 7], [2, 8],
  [6, 9], [6, 10], [6, 11],
  [12, 13], [12, 14], [12, 15],
  [5, 16], [5, 17], [9, 18], [1, 15],
  [3, 11], [4, 1], [7, 8], [16, 17],
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      t += 0.005;

      // Animated node positions (gentle float)
      const animated = nodes.map((n, i) => ({
        ...n,
        ax: (n.x / 100) * w + Math.sin(t + i * 0.7) * 4,
        ay: (n.y / 100) * h + Math.cos(t + i * 0.5) * 4,
      }));

      // Draw edges
      edges.forEach(([a, b]) => {
        const na = animated[a], nb = animated[b];
        const grad = ctx.createLinearGradient(na.ax, na.ay, nb.ax, nb.ay);
        grad.addColorStop(0, groupColors[na.group] + "33");
        grad.addColorStop(1, groupColors[nb.group] + "33");
        ctx.beginPath();
        ctx.moveTo(na.ax, na.ay);
        ctx.lineTo(nb.ax, nb.ay);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Draw nodes
      animated.forEach((n, i) => {
        const color = groupColors[n.group];
        const r = n.id === "Python" || n.id === "React" || n.id === "AI/ML" ? 22 : 16;

        // Glow
        const glow = ctx.createRadialGradient(n.ax, n.ay, 0, n.ax, n.ay, r * 2);
        glow.addColorStop(0, color + "40");
        glow.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(n.ax, n.ay, r * 2, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Node circle
        ctx.beginPath();
        ctx.arc(n.ax, n.ay, r, 0, Math.PI * 2);
        ctx.fillStyle = color + "22";
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Label
        ctx.fillStyle = "#1e293b";
        ctx.font = `${r > 18 ? "bold " : ""}${r > 18 ? 11 : 9}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.id, n.ax, n.ay);
      });

      animId = requestAnimationFrame(draw);
    };

    const resize = () => {
      if (!canvas.parentElement) return;
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, [inView]);

  return (
    <section id="skills" className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <p className="section-label mb-3">Technical Expertise</p>
          <h2 className="font-display font-black text-5xl text-slate-900 mb-4">
            Skill <span className="gradient-text-blue">Constellation</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">An interactive map of my technical universe — hover to explore connections.</p>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-8"
        >
          {Object.entries(groupLabels).map(([key, label]) => (
            <div key={key} className="flex items-center gap-2 text-sm text-slate-600">
              <div className="w-3 h-3 rounded-full" style={{ background: groupColors[key] }} />
              {label}
            </div>
          ))}
        </motion.div>

        {/* Canvas constellation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="relative w-full h-[500px] bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden"
        >
          <canvas ref={canvasRef} className="w-full h-full" />
        </motion.div>

        {/* Skill tags grouped */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {Object.entries(groupLabels).map(([key, label]) => (
            <div key={key} className="glass rounded-2xl p-4 border border-slate-100">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full" style={{ background: groupColors[key] }} />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {nodes.filter(n => n.group === key).map(n => (
                  <span key={n.id} className="text-xs px-2 py-1 rounded-lg text-slate-700 font-medium" style={{ background: groupColors[key] + "15", border: `1px solid ${groupColors[key]}33` }}>
                    {n.id}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
