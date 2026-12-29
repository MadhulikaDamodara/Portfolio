import Counter from "@/components/Counter";
import { projects } from "@/lib/projects";
import { roles } from "@/components/Leadership";
import { papers } from "@/components/Research";
import { internships } from "@/components/Experience";

const achievements=[
  {title:"CGPA 9.61 / 10.0",sub:"Information Technology · CBIT",icon:"🎓",color:"#0ea5e9"},
  {title:"Research Paper Accepted",sub:"ICCSCM 2026 · Publication Pending",icon:"📄",color:"#8b5cf6"},
  {title:"AI Engineer Internship",sub:"eVallabs Infotech · 150 Hours",icon:"🤖",color:"#0ea5e9"},
  {title:"AI/ML Internship",sub:"Google for Developers · AICTE EduSkills",icon:"🤖",color:"#10b981"},
  {title:"Smart India Hackathon Participant",sub:"AgriField Team Project",icon:"🌾",color:"#f59e0b"},
  {title:"Smallest AI Hackathon — Participant",icon:"🧠",color:"#ec4899"},
  {title:"Class Representative",sub:"CBIT · IT Department · Since 1st Semester",icon:"🎯",color:"#6366f1"},
];

// Both Agentblazer entries link to one Trailhead profile screenshot that shows both badges.
const certs=[
  {name:"Azure Fundamentals (AZ-900)",issuer:"Microsoft · 23 April 2026",icon:"☁️",status:"Completed",link:"https://drive.google.com/file/d/1i8TV-Ovz3FwcriP0FQvkk9Wc7fpbikxG/preview"},
  {name:"Azure AI Fundamentals (AI-901)",issuer:"Microsoft",icon:"☁️",status:"In Progress",link:null},
  {name:"Applied Artificial Intelligence",issuer:"IBM SkillsBuild · 15–30 Dec 2025",icon:"🤖",status:"Completed",link:"https://drive.google.com/file/d/1YO-DuK-TCs_nCWoF8EwJ1JlguHTFSvXW/preview"},
  {name:"Programming with Generative AI",issuer:"NPTEL · Aug–Oct 2025",icon:"✨",status:"Completed",link:"https://drive.google.com/file/d/1CWqYDPmH0bSCEnYEWA08heC-pzqlNlyS/preview"},
  {name:"Exploring Networking with Packet Tracer",issuer:"Cisco · 03 Nov 2026",icon:"🌐",status:"Completed",link:null},
  {name:"Agentblazer Innovator",issuer:"Salesforce · 2026",icon:"⚡",status:"Completed",link:"https://drive.google.com/file/d/1P3EU3Cag10oh0MqdFYwvdioyG0-0rWVf/preview"},
  {name:"Agentblazer Champion",issuer:"Salesforce · 2025",icon:"⚡",status:"Completed",link:"https://drive.google.com/file/d/1P3EU3Cag10oh0MqdFYwvdioyG0-0rWVf/preview"},
  {name:"AI-Driven Autonomous Systems Training",issuer:"International Short-Term Training · Two weeks",icon:"🎯",status:"Completed",link:"https://drive.google.com/file/d/17cIZly0JVlAoOZwMSF-JvCFuKRJQzIGP/preview"},
];

// Counts come from the data they summarise, so they cannot drift.
const completedCerts=certs.filter(c=>c.status==="Completed").length;
const inProgressCerts=certs.filter(c=>c.status==="In Progress").length;

const stats=[
  {label:"CGPA",val:"9.61",icon:"🎓",color:"#0ea5e9",desc:"IT Undergraduate",isStr:true},
  {label:"Projects",val:projects.length,suffix:"",icon:"💻",color:"#6366f1",desc:"Case studies on this site",isStr:false},
  {label:"Research",val:papers.length,suffix:"",icon:"🔬",color:"#8b5cf6",desc:"Accepted + Contributed",isStr:false},
  {label:"Certifications",val:completedCerts,suffix:"",icon:"🏆",color:"#10b981",desc:`Completed · ${inProgressCerts} in progress`,isStr:false},
  {label:"Leadership",val:roles.length,suffix:"",icon:"⚡",color:"#f59e0b",desc:"VMedha, WIE Ideathon, CR, CSI/RMC/Srujana",isStr:false},
  {label:"Internships",val:internships.length,suffix:"",icon:"🚀",color:"#ec4899",desc:"AI/ML and data analytics",isStr:false},
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6" aria-labelledby="achievements-heading">
      <div className="max-w-6xl mx-auto">
        <div data-reveal className="text-center mb-14">
          <span className="section-label mb-3">Milestones</span>
          <h2 id="achievements-heading" className="font-display font-black text-4xl md:text-5xl text-[var(--text)] mb-4"><span className="gradient-text-blue">Achievements</span> & Credentials</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {stats.map((s,i)=>(
            <div data-reveal style={{ "--reveal-delay": `${i*.07}s` } as React.CSSProperties} key={i}
              className="section-shell rounded-[22px] p-4 text-center hover:-translate-y-1 transition-all duration-300 border border-sky-500/10">
              <div className="text-2xl mb-2" aria-hidden="true">{s.icon}</div>
              <div className="font-display font-black text-2xl mb-0.5 accent-text" style={{"--accent":s.color} as React.CSSProperties}>
                {s.isStr?s.val:<Counter target={s.val as number} suffix={s.suffix}/>}
              </div>
              <div className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-[0.14em] mb-1">{s.label}</div>
              <div className="text-[11px] text-[var(--muted)] leading-tight">{s.desc}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {achievements.map((a,i)=>(
            <div data-reveal style={{ "--reveal-delay": `${i*.06}s` } as React.CSSProperties} key={i}
              className="section-shell rounded-[22px] p-4 flex items-start gap-4 hover:-translate-y-1 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 shadow-sm" style={{background:a.color+"16", border:`1px solid ${a.color}26`}} aria-hidden="true">{a.icon}</div>
              <div>
                <div className="font-semibold text-[var(--text)] text-sm">{a.title}</div>
                {a.sub && <div className="text-xs text-[var(--muted)] mt-0.5">{a.sub}</div>}
              </div>
            </div>
          ))}
        </div>

        <div>
          {(["Completed", "In Progress"] as const).map((group) => (
          <div key={group} className="mb-8">
          <div className="flex items-center gap-4 mb-5">
            <h3 className="text-[11px] font-bold text-[var(--muted)] uppercase tracking-[0.18em]">{group === "Completed" ? `Certifications · Completed (${certs.filter(c=>c.status==="Completed").length})` : `In progress (${certs.filter(c=>c.status==="In Progress").length})`}</h3>
            <div className="flex-1 h-px bg-slate-200" aria-hidden="true"/>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {certs.filter(c=>c.status===group).map((c,i)=>(
              <li data-reveal="scale" style={{ "--reveal-delay": `${i*.05}s` } as React.CSSProperties} key={c.name}
                className="cert-card flex items-center gap-3 p-3 rounded-[20px] transition-all max-sm:flex-wrap">
                <span className="text-xl" aria-hidden="true">{c.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[var(--text)]">{c.name}</div>
                  <div className="text-xs text-[var(--muted)]">{c.issuer}</div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 max-sm:basis-full max-sm:pl-8">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${c.status==="In Progress"?"bg-amber-500/15 cert-status-progress border border-amber-500/30":"bg-emerald-500/15 cert-status-done border border-emerald-500/30"}`}>{c.status}</span>
                  {c.link&&<a href={c.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${c.name} credential (opens in a new tab)`} className="relative w-8 h-8 rounded-full soft-panel text-[var(--text)] flex items-center justify-center text-xs hover:bg-blue-600 hover:text-white transition-all after:absolute after:-inset-1.5 after:rounded-full">↗</a>}
                </div>
              </li>
            ))}
          </ul>
          </div>
          ))}
        </div>
      </div>
    </section>
  );
}
