"use client";
import { useRef, useState } from "react";

// Client-side abuse deterrents for the EmailJS SDK. They only stop casual misuse in a real browser: anyone can
// call the EmailJS API directly, so the real protection is the fixed recipient in the EmailJS template.
const THROTTLE_ID="contact-form";
const THROTTLE_MS=10_000;
// localStorage-backed store for the SDK rate limit, falling back to memory when storage is unavailable.
const memory=new Map<string,string>();
const throttleStore={
  get:async(k:string)=>{try{return localStorage.getItem(k);}catch{return memory.get(k)??null;}},
  set:async(k:string,v:string)=>{try{localStorage.setItem(k,v);}catch{memory.set(k,v);}},
  remove:async(k:string)=>{try{localStorage.removeItem(k);}catch{} memory.delete(k);},
};

export default function Contact() {
  const [status,setStatus]=useState<"idle"|"sending"|"sent"|"error">("idle");
  // True when the error came from the rate limit (a message was sent moments ago), not from a failed request.
  const [throttled,setThrottled]=useState(false);
  const [form,setForm]=useState({from_name:"",from_email:"",subject:"",message:""});
  const onChange=(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{const {name,value}=e.target;setForm((f)=>({...f,[name]:value}));};
  // Honeypot: an off-screen field people never see or reach by keyboard; simple bots fill every field.
  const honeypot=useRef<HTMLInputElement>(null);

  // Guards against double-clicks / repeated Enter presses before React re-renders the disabled button.
  const inFlight=useRef(false);

  const onSubmit=async(e:React.FormEvent)=>{
    e.preventDefault();
    if(inFlight.current) return;
    inFlight.current=true;
    setStatus("sending");
    // A filled honeypot means a bot: show the normal confirmation but send nothing.
    if(honeypot.current?.value){setStatus("sent");setForm({from_name:"",from_email:"",subject:"",message:""});inFlight.current=false;return;}
    try {
      const ejs=(await import("@emailjs/browser")).default;
      // The recipient is fixed in the EmailJS template, never supplied by the browser. Only the visitor's own
      // fields are sent. (Service ID, template ID and public key are public by design in EmailJS.)
      // blockHeadless rejects automated browsers; limitRate allows one send per THROTTLE_MS per browser.
      await ejs.send("service_n8m7mjk","template_5jduugb",{...form},{publicKey:"HXh2frnk3idSfD9um",blockHeadless:true,limitRate:{id:THROTTLE_ID,throttle:THROTTLE_MS},storageProvider:throttleStore});
      setStatus("sent");setForm({from_name:"",from_email:"",subject:"",message:""});
      setTimeout(()=>setStatus("idle"),6000);
    } catch (err) {
      const limited=(err as {status?:number})?.status===429;
      // The SDK starts the throttle before sending, so clear it after a failed attempt to allow an immediate retry.
      if(!limited) void throttleStore.remove(THROTTLE_ID);
      setThrottled(limited);setStatus("error");
    }
    finally {inFlight.current=false;}
  };

  const mailto="mailto:lakshmimadhulikadamodara@gmail.com?subject=Hello%20Madhulika";

  return (
    <section id="contact" className="py-24 px-6 section-shell relative overflow-hidden" aria-labelledby="contact-heading">
      <div className="absolute top-20 left-20 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"/>
      <div className="absolute bottom-20 right-20 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"/>
      <div className="max-w-6xl mx-auto relative">
        <div data-reveal className="text-center mb-14">
          <span className="section-label mb-3">Let&apos;s Connect</span>
          <h2 id="contact-heading" className="font-display font-black text-4xl md:text-5xl text-[var(--text)] mb-4">Get In <span className="gradient-text-blue">Touch</span></h2>
          <p className="text-[var(--muted)] max-w-lg mx-auto text-base md:text-lg">Open to internships, research collaborations, technical projects, and community initiatives.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div data-reveal="left" className="min-w-0">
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
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-xl flex-shrink-0" aria-hidden="true">✉️</div>
                <div className="min-w-0">
                  <div className="text-xs text-[var(--muted)] font-medium">Email</div>
                  <a href={mailto} className="text-sm font-semibold text-[var(--text)] hover:text-sky-500 transition-colors [overflow-wrap:anywhere]">lakshmimadhulikadamodara@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 soft-panel rounded-2xl border shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-xl flex-shrink-0" aria-hidden="true">📍</div>
                <div>
                  <div className="text-xs text-[var(--muted)] font-medium">Location</div>
                  <span className="text-sm font-semibold text-[var(--text)]">Hyderabad, Telangana, India</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              <a href="https://www.linkedin.com/in/damodara-lakshmi-madhulika-402532324/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-full hover:opacity-90 transition-all">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href="https://github.com/MadhulikaDamodara" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 soft-panel text-[var(--text)] text-sm font-semibold rounded-full hover:opacity-90 transition-all">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={mailto}
                className="flex items-center gap-2 px-4 py-2 bg-red-700 text-white text-sm font-semibold rounded-full hover:opacity-90 transition-all">
                Email
              </a>
            </div>
          </div>
          <div data-reveal="right" style={{ "--reveal-delay": "0.1s" } as React.CSSProperties}
            className="min-w-0 soft-panel rounded-3xl p-8 shadow-sm">
            <form onSubmit={onSubmit} className="space-y-4" aria-busy={status==="sending"}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider block mb-1.5">Your Name</label>
                  <input id="contact-name" type="text" name="from_name" maxLength={100} autoComplete="name" value={form.from_name} onChange={onChange} placeholder="Jane Smith" required
                    className="w-full px-4 py-3 soft-panel border rounded-xl text-sm text-[var(--text)] placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all"/>
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider block mb-1.5">Email Address</label>
                  <input id="contact-email" type="email" name="from_email" maxLength={254} autoComplete="email" value={form.from_email} onChange={onChange} placeholder="jane@example.com" required
                    className="w-full px-4 py-3 soft-panel border rounded-xl text-sm text-[var(--text)] placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all"/>
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider block mb-1.5">Subject</label>
                <input id="contact-subject" type="text" name="subject" maxLength={150} value={form.subject} onChange={onChange} placeholder="Internship / Research Collaboration"
                  className="w-full px-4 py-3 soft-panel border rounded-xl text-sm text-[var(--text)] placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all"/>
              </div>
              <div>
                <label htmlFor="contact-message" className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider block mb-1.5">Message</label>
                <textarea id="contact-message" name="message" maxLength={5000} value={form.message} onChange={onChange} rows={5} placeholder="Hello Madhulika..." required
                  className="w-full px-4 py-3 soft-panel border rounded-xl text-sm text-[var(--text)] placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all resize-none"/>
              </div>
              <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company (leave empty)</label>
                <input id="contact-company" ref={honeypot} type="text" name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>
              <button type="submit" disabled={status==="sending"}
                className={`w-full py-3.5 rounded-xl hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100 font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                  status==="sent"?"bg-emerald-700 text-white":status==="error"?"bg-red-700 text-white":"bg-sky-400 text-slate-950 hover:bg-sky-300"}`}>
                {status==="idle"&&<><span aria-hidden="true">✈</span> Send Message</>}
                {status==="sending"&&<><svg className="w-4 h-4 animate-spin" aria-hidden="true" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Sending...</>}
                {status==="sent"&&<><span aria-hidden="true">✓</span> Message Sent!</>}
                {status==="error"&&<><span aria-hidden="true">✕</span> Failed — Try Again</>}
              </button>
              <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
                {status === "sending" && "Sending message."}
                {status === "sent" && "Message sent successfully."}
                {status === "error" && (throttled ? "Please wait a few seconds before sending another message, or email me directly." : "Message failed to send. Please try again or email me directly.")}
              </p>
              {status === "sent" && (
                <p className="text-sm text-center font-medium text-[var(--text)]">Thanks — your message is on its way. I&apos;ll reply by email.</p>
              )}
              {status === "error" && (
                <p className="text-sm text-center text-[var(--text)]">
                  {throttled ? "You sent a message moments ago. Please wait a few seconds before sending another, or" : "The message couldn't be sent. Your text is still here — try again, or"}{" "}
                  <a href={mailto} className="font-semibold text-[var(--primary-strong)] underline">email me directly</a>.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
