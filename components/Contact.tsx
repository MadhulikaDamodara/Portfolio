"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

declare global { interface Window { emailjs: any; } }

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ from_name: "", from_email: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send("service_n8m7mjk", "template_5jduugb", {
        ...form,
        to_email: "lakshmimadhulikadamodara@gmail.com",
      }, "HXh2frnk3idSfD9um");
      setStatus("sent");
      setForm({ from_name: "", from_email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const openGmail = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open("https://mail.google.com/mail/?view=cm&fs=1&to=lakshmimadhulikadamodara@gmail.com&su=Hello Madhulika", "_blank");
  };

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-sky-50/50 to-transparent pointer-events-none" />
      <div className="absolute top-20 left-20 w-64 h-64 bg-sky-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-48 h-48 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <p className="section-label mb-3">Let's Connect</p>
          <h2 className="font-display font-black text-5xl text-slate-900 mb-4">
            Get In <span className="gradient-text-blue">Touch</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">Open to internships, research collaborations, technical projects, and community initiatives.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            {/* Open to */}
            <div className="bg-gradient-to-br from-sky-50 to-indigo-50 rounded-3xl p-6 border border-sky-100 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-bold text-slate-700">Open To Opportunities</span>
              </div>
              <ul className="space-y-2">
                {["Internships", "Research Collaborations", "Technical Projects", "Community Initiatives"].map(item => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact details */}
            <div className="space-y-3 mb-6">
              {[
                { icon: "✉️", label: "Email", value: "lakshmimadhulikadamodara@gmail.com", action: openGmail, href: "#" },
                { icon: "📞", label: "Phone", value: "+91 9949619556", action: null, href: "tel:+919949619556" },
                { icon: "📍", label: "Location", value: "Hyderabad, Telangana, India", action: null, href: null },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-sky-200 hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-xl flex-shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} onClick={c.action || undefined} className="text-sm font-semibold text-slate-700 hover:text-sky-500 transition-colors">
                        {c.value}
                      </a>
                    ) : (
                      <span className="text-sm font-semibold text-slate-700">{c.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/in/damodara-lakshmi-madhulika-402532324/", icon: "in", bg: "bg-blue-600" },
                { label: "GitHub", href: "https://github.com/MadhulikaDamodara", icon: "gh", bg: "bg-slate-900" },
                { label: "Gmail", href: "#", icon: "✉", bg: "bg-red-500", onClick: openGmail },
              ].map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target={s.href !== "#" ? "_blank" : undefined}
                  onClick={s.onClick}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className={`flex items-center gap-2 px-4 py-2 ${s.bg} text-white text-sm font-semibold rounded-full hover:opacity-90 transition-all`}
                >
                  <span>{s.icon}</span>
                  {s.label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Your Name</label>
                  <input
                    type="text"
                    name="from_name"
                    value={form.from_name}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Email Address</label>
                  <input
                    type="email"
                    name="from_email"
                    value={form.from_email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship / Research Collaboration"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Hello Madhulika, I came across your portfolio..."
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all resize-none"
                />
              </div>
              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                  status === "sent" ? "bg-emerald-500 text-white" :
                  status === "error" ? "bg-red-500 text-white" :
                  "bg-slate-900 text-white hover:bg-sky-500"
                }`}
              >
                {status === "sending" && <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
                {status === "idle" && "✈ Send Message"}
                {status === "sending" && "Sending..."}
                {status === "sent" && "✓ Message Sent!"}
                {status === "error" && "✕ Failed — Try Again"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
