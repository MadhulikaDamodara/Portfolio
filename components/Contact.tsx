"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function Contact() {
  const ref=useRef(null);
  const inView=useInView(ref,{once:true});
  const [status,setStatus]=useState<"idle"|"sending"|"sent"|"error">("idle");
  const [form,setForm]=useState({from_name:"",from_email:"",subject:"",message:""});
  const onChange=(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>setForm({...form,[e.target.name]:e.target.value});

  const onSubmit=async(e:React.FormEvent)=>{
    e.preventDefault();setStatus("sending");
    try {
      const ejs=(await import("@emailjs/browser")).default;
      await ejs.send("service_n8m7mjk","template_5jduugb",{...form,to_email:"lakshmimadhulikadamodara@gmail.com"},"HXh2frnk3idSfD9um");
      setStatus("sent");setForm({from_name:"",from_email:"",subject:"",message:""});
      setTimeout(()=>setStatus("idle"),4000);
    } catch {setStatus("error");setTimeout(()=>setStatus("idle"),3000);}
  };

  const mailto="mailto:lakshmimadhulikadamodara@gmail.com?subject=Hello%20Madhulika";

  return (
    <section id="contact" className="py-24 px-6 section-shell relative overflow-hidden">
      <div className="absolute top-20 left-20 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"/>
      <div className="absolute bottom-20 right-20 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"/>
      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}} className="text-center mb-14">
          <span className="section-label mb-3">Let&apos;s Connect</span>
          <h2 className="font-[Poppins] font-black text-4xl md:text-5xl text-[var(--text)] mb-4">Get In <span className="gradient-text-blue">Touch</span></h2>
          <p className="text-[var(--muted)] max-w-lg mx-auto text-base md:text-lg">Open to internships, research collaborations, technical projects, and community initiatives.</p>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <motion.div initial={{opacity:0,x:-40}} animate={inView?{opacity:1,x:0}:{}} transition={{delay:.2}}>
            <div className="soft-panel rounded-3xl p-6 mb-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"/>
                <span className="text-sm font-bold text-[var(--text)]">Open To Opportunities</span>
              </div>
              <ul className="space-y-2">
                {["Internships","Research Collaborations","Technical Projects","Community Initiatives"].map(item=>(
                  <li key={item} className="flex items-center gap-2.5 text-sm text-[var(--muted)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0"/>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-4 p-4 soft-panel rounded-2xl border shadow-sm hover:border-sky-400/60 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-xl flex-shrink-0">✉️</div>
                <div>
                  <div className="text-xs text-[var(--muted)] font-medium">Email</div>
                  <a href={mailto} className="text-sm font-semibold text-[var(--text)] hover:text-sky-500 transition-colors">lakshmimadhulikadamodara@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 soft-panel rounded-2xl border shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-xl flex-shrink-0">📍</div>
                <div>
                  <div className="text-xs text-[var(--muted)] font-medium">Location</div>
                  <span className="text-sm font-semibold text-[var(--text)]">Hyderabad, Telangana, India</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              <a href="https://www.linkedin.com/in/damodara-lakshmi-madhulika-402532324/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-full hover:opacity-90 transition-all">
                LinkedIn
              </a>
              <a href="https://github.com/MadhulikaDamodara" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 soft-panel text-[var(--text)] text-sm font-semibold rounded-full hover:opacity-90 transition-all">
                GitHub
              </a>
              <a href={mailto}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-full hover:opacity-90 transition-all">
                Email
              </a>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0,x:40}} animate={inView?{opacity:1,x:0}:{}} transition={{delay:.3}}
            className="soft-panel rounded-3xl p-8 shadow-sm">
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider block mb-1.5">Your Name</label>
                  <input id="contact-name" type="text" name="from_name" value={form.from_name} onChange={onChange} placeholder="Jane Smith" required
                    className="w-full px-4 py-3 soft-panel border rounded-xl text-sm text-[var(--text)] placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all"/>
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider block mb-1.5">Email Address</label>
                  <input id="contact-email" type="email" name="from_email" value={form.from_email} onChange={onChange} placeholder="jane@example.com" required
                    className="w-full px-4 py-3 soft-panel border rounded-xl text-sm text-[var(--text)] placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all"/>
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider block mb-1.5">Subject</label>
                <input id="contact-subject" type="text" name="subject" value={form.subject} onChange={onChange} placeholder="Internship / Research Collaboration"
                  className="w-full px-4 py-3 soft-panel border rounded-xl text-sm text-[var(--text)] placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all"/>
              </div>
              <div>
                <label htmlFor="contact-message" className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider block mb-1.5">Message</label>
                <textarea id="contact-message" name="message" value={form.message} onChange={onChange} rows={5} placeholder="Hello Madhulika..." required
                  className="w-full px-4 py-3 soft-panel border rounded-xl text-sm text-[var(--text)] placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all resize-none"/>
              </div>
              <motion.button type="submit" disabled={status==="sending"} whileHover={{scale:1.02}} whileTap={{scale:.98}}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                  status==="sent"?"bg-emerald-500 text-white":status==="error"?"bg-red-500 text-white":"bg-sky-400 text-slate-950 hover:bg-sky-300"}`}>
                {status==="idle"&&"✈ Send Message"}
                {status==="sending"&&<><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Sending...</>}
                {status==="sent"&&"✓ Message Sent!"}
                {status==="error"&&"✕ Failed — Try Again"}
              </motion.button>
              <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
                {status === "sending" && "Sending message."}
                {status === "sent" && "Message sent successfully."}
                {status === "error" && "Message failed to send. Please try again."}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
