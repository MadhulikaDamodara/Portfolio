import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PERSON, pageMetadata } from "@/lib/site";

const description = "ATS-friendly resume of Damodara Lakshmi Madhulika — Information Technology undergraduate at CBIT seeking Software Engineering, Full-Stack Development and Applied/Generative AI internships.";

// "Resume" renders as "Resume | D.L. Madhulika" through the root layout's title template.
export const metadata: Metadata = {
  title: "Resume",
  description,
  ...pageMetadata({ title: `Resume | ${PERSON.shortName}`, description, path: "/resume/", type: "profile" }),
};

// Content mirrors the approved resume PDF served at /resume.pdf; keep both in sync.
const GH = "https://github.com/MadhulikaDamodara/";

const h2Style: React.CSSProperties = { fontSize: "1.1rem", marginTop: "1.25rem", marginBottom: "0.5rem", paddingBottom: "0.25rem", borderBottom: "1px solid var(--line-strong)" };
const soft: React.CSSProperties = { color: "var(--soft)" };
const listStyle: React.CSSProperties = { marginTop: "0.25rem", marginBottom: "0.5rem", paddingLeft: "1.25rem", listStyle: "disc" };
const linkStyle: React.CSSProperties = { color: "var(--primary)", textDecoration: "underline", textUnderlineOffset: "2px" };

function EntryTitle({ title, meta }: { title: React.ReactNode; meta?: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4" style={{ marginTop: "0.75rem" }}>
      <h3 style={{ margin: 0, fontWeight: 700, fontSize: "1rem" }}>{title}</h3>
      {meta && <span style={{ ...soft, fontSize: "0.9rem" }}>{meta}</span>}
    </div>
  );
}

const skills: [string, string][] = [
  ["Programming Languages", "C, C++, Java, Python, JavaScript, SQL"],
  ["Frontend", "React, Vite, HTML, CSS, Tailwind CSS, Bootstrap"],
  ["Backend", "Node.js, Express.js, Spring Boot, REST APIs, JWT Authentication"],
  ["Databases", "MongoDB (Mongoose), MySQL"],
  ["AI/ML & Data", "Google Gemini API, Text Embeddings & Semantic Search, Machine Learning, Pandas, NumPy, EDA, Data Visualization, Power BI"],
  ["AI/ML (Training Exposure)", "Generative AI, Deep Learning, NLP, LLMs, RAG, Prompt Engineering"],
  ["Embedded Systems", "Arduino (C/C++), Sensor Integration"],
  ["Core CS & Coursework", "Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, FLAT, Software Engineering"],
  ["Developer Tools", "Git, GitHub, VS Code, Microsoft Azure (Fundamentals)"],
];

const experience: { title: string; dates: string; detail: string; points: React.ReactNode[] }[] = [
  {
    title: "Data Analytics Virtual Intern – Navodita Infotech", dates: "3 Jul 2026 – 2 Aug 2026", detail: "Completed",
    points: ["Delivered five analytics projects in Python and Power BI: customer segmentation (RFM analysis), sales and revenue forecasting, market basket analysis, sentiment analysis, and an interactive sales dashboard."],
  },
  {
    title: "AI/ML Virtual Intern – Google for Developers, AICTE EduSkills", dates: "1 Jun 2026 – 1 Aug 2026", detail: "Completed",
    points: ["Applied Python, data preprocessing, exploratory data analysis and machine learning techniques through hands-on projects."],
  },
  {
    title: "AI Engineer Intern – eVallabs Infotech Private Limited", dates: "8 Jun 2026 – 12 Jul 2026", detail: "Hyderabad (Offline) · 6 weeks, 150 hours · Completed",
    points: [
      "Trained in Python, NumPy, Pandas, Machine Learning, Deep Learning, NLP (tokenization, TF-IDF), Large Language Models, Generative AI, Prompt Engineering and Retrieval-Augmented Generation (RAG).",
      <><strong>AI-Powered Student Query Assistant (Python, NLP, Generative AI):</strong> prepared the requirements analysis, architecture, workflow design, module and prompt design, and documentation as a design-phase deliverable. The application was not implemented or deployed.</>,
    ],
  },
];

const projects: { title: string; status: string; stack: string; label?: string; repo?: string; points: React.ReactNode[] }[] = [
  {
    title: "Yojantha – AI-Powered Government Scheme Discovery Platform", status: "Team Project · Completed", repo: "Yojanta",
    stack: "MongoDB, Express.js, React, Node.js, Google Gemini API",
    points: [
      "Co-developed with Dokuparthi Shravista: a MERN application for personalised government scheme recommendations, with semantic scheme discovery using text embeddings.",
      "Features a Gemini-powered chatbot, user authentication, scheme browsing and application tracking. Multilingual support is planned as future scope.",
    ],
  },
  {
    title: "SmartRetailManager – Full-Stack Retail Management Platform", status: "Completed", repo: "Retail-Manager",
    stack: "React, Node.js, Express.js, MongoDB, JWT, PWA",
    points: [
      "Developed a role-based platform for sellers, store buyers and customers with 17 role-specific modules and 27 REST API endpoints, covering POS billing, inventory, restocking, shrinkage tracking, B2B sourcing and bidding, and order tracking.",
      "Implemented supplier ledgers for dues and payments, expiry alerts for stock expiring within 30 days, discount and local-offer pricing, and an installable PWA with offline storage.",
    ],
  },
  {
    title: "NutriSmart – Nutrition & Recipe Recommendation Platform", status: "In Progress", repo: "NutriSmart",
    stack: "Java, Spring Boot, MySQL, React, JWT",
    points: [
      "Developing a Spring Boot and React platform with ingredient-based recipe search, nutritional analysis across 150+ recipes, and health-condition-based recipe filtering (e.g., diabetes, hypertension, PCOS).",
      "Planned features: computer-vision ingredient recognition and a conversational nutrition chatbot.",
    ],
  },
  {
    title: "Dynamic Task Scheduler", status: "ICCSCM 2026 Paper (First Author)", repo: "CPP_Project",
    stack: "C++, STL, File I/O",
    points: ["Console-based C++ scheduler with subtasks, task dependencies, recurring tasks, deadline reminders, login with per-user file persistence, undo, search and filter, and reward points."],
  },
  {
    title: "AgriField – Smart Agriculture Platform (Smart India Hackathon)", status: "Team Project", repo: "AgriField",
    stack: "HTML, CSS, JavaScript, Express.js, OpenAI API",
    points: [
      <><strong>Team (proposed):</strong> eight modules, including crop recommendation, disease prediction, an AI chatbot, price prediction and a marketplace, with role-based access for farmers, investors and administrators.</>,
      <><strong>Individual (implemented):</strong> built the web interface pages (registration, profile, cart, checkout) and an Express.js chatbot endpoint using the OpenAI Chat Completions API.</>,
    ],
  },
  {
    title: "Smart Plant Monitoring System", status: "Team Project", label: "R&D Project and DCCST Course-End Project (CEP)",
    stack: "Arduino Uno, C/C++, DHT11, Soil-Moisture Sensor, OLED Display (I²C)",
    points: ["Arduino-based system that reads soil moisture, temperature and humidity, shows live readings on an OLED display, and triggers LED and buzzer alerts when soil moisture crosses a dryness threshold."],
  },
  {
    title: "Visual Learning Platform", status: "In Progress", repo: "Visual-Learning-Platform",
    stack: "React, Vite, JavaScript",
    points: ["Building an interactive platform for DSA algorithm visualisation, with step-by-step simulations, an in-browser code editor, quizzes, complexity tables and progress tracking. SQL query visualisation is planned."],
  },
];

const certifications = [
  "Microsoft Azure Fundamentals (AZ-900)",
  "Applied Artificial Intelligence – IBM SkillsBuild",
  "Programming with Generative AI – NPTEL",
  "Exploring Networking with Cisco Packet Tracer – Cisco Networking Academy (3 Nov 2026)",
  "AI-Driven Autonomous Systems Training (2 Weeks)",
  "Salesforce Agentblazer Innovator",
  "Salesforce Agentblazer Champion",
];

export default function ResumePage() {
  return (
    <main id="main-content" className="resume-page px-6 py-16 bg-[var(--bg)] text-[var(--text)] min-h-screen">
      <div className="mx-auto max-w-4xl bg-transparent">
        <article>
          <header>
            <h1 style={{ fontSize: "1.9rem", fontWeight: 800, marginBottom: "0.25rem" }}>Damodara Lakshmi Madhulika</h1>
            <p style={{ marginTop: "0.25rem", marginBottom: "1rem" }}>
              Hyderabad, Telangana · lakshmimadhulikadamodara<wbr />@gmail.com ·{" "}
              <a href="https://www.linkedin.com/in/damodara-lakshmi-madhulika-402532324/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" style={linkStyle}>LinkedIn</a>
              {" · "}
              <a href="https://github.com/MadhulikaDamodara" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" style={linkStyle}>GitHub</a>
            </p>
            <a href="/resume.pdf" download style={{ display: "inline-block", marginTop: "0.5rem", marginBottom: "1.25rem", padding: "0.5rem 0.8rem", background: "#0ea5e9", color: "#031124", borderRadius: 8, fontWeight: 700 }}>Download PDF resume</a>
          </header>

          <section>
            <h2 style={h2Style}>Professional Summary</h2>
            <p style={{ marginTop: 0, marginBottom: "0.5rem" }}>
              Information Technology undergraduate at CBIT (CGPA 9.61/10 through Semester IV) seeking Software Engineering, Full-Stack Development and Applied/Generative AI internships. Builds full-stack applications with React, Node.js/Express, MongoDB and Java Spring Boot, including a team-built MERN platform with a Gemini-powered chatbot and embedding-based semantic search. Strong foundations in data structures, algorithms and DBMS. Completed AI/ML, AI engineering and data analytics internships. First author of a research paper accepted at ICCSCM 2026 (publication pending).
            </p>
          </section>

          <section>
            <h2 style={h2Style}>Education</h2>
            <EntryTitle title="Chaitanya Bharathi Institute of Technology (A), Hyderabad" meta="Sep 2024 – Jun 2028" />
            <div style={soft}>Bachelor of Engineering in Information Technology · <strong style={{ color: "var(--text)" }}>CGPA: 9.61 / 10.0 (Through Semester IV)</strong></div>
            <EntryTitle title="Bhashyam Junior College, Andhra Pradesh" meta="929 / 1000 (92.9%)" />
            <div style={soft}>Class XII (Intermediate) · Board of Intermediate Education, Andhra Pradesh (BIEAP)</div>
            <EntryTitle title="Bhashyam Educational Institutions, Andhra Pradesh" meta="561 / 600 (93.5%)" />
            <div style={soft}>Class X (SSC) · Board of Secondary Education, Andhra Pradesh (BSEAP)</div>
          </section>

          <section>
            <h2 style={h2Style}>Technical Skills</h2>
            <ul style={{ ...listStyle, listStyle: "none", paddingLeft: 0 }}>
              {skills.map(([label, items]) => (
                <li key={label} style={{ marginBottom: "0.2rem" }}><strong>{label}:</strong> {items}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 style={h2Style}>Experience</h2>
            {experience.map((job) => (
              <div key={job.title}>
                <EntryTitle title={job.title} meta={job.dates} />
                <div style={{ ...soft, fontSize: "0.9rem" }}>{job.detail}</div>
                <ul style={listStyle}>
                  {job.points.map((point, i) => <li key={i}>{point}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h2 style={h2Style}>Projects</h2>
            {projects.map((project) => (
              <div key={project.title}>
                <EntryTitle title={project.title} meta={project.status} />
                <div style={{ ...soft, fontSize: "0.9rem", fontStyle: "italic" }}>
                  {project.label && <>{project.label} · </>}Stack: {project.stack}
                  {project.repo && <> · <a href={GH + project.repo} target="_blank" rel="noopener noreferrer" aria-label={`GitHub: ${project.repo} (opens in a new tab)`} style={{ ...linkStyle, fontStyle: "normal" }}>GitHub: {project.repo}</a></>}
                </div>
                <ul style={listStyle}>
                  {project.points.map((point, i) => <li key={i}>{point}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h2 style={h2Style}>Research &amp; Achievements</h2>
            <EntryTitle title="First Author – Research Paper Accepted at ICCSCM 2026" meta="Publication Pending" />
            <ul style={listStyle}>
              <li><em>Dynamic Task Scheduler:</em> a C++ system for subtask hierarchies and dependency management, accepted at the International Conference on Computing, Science and Communications Management.</li>
            </ul>
            <EntryTitle title="Research Contributor – Traffic Violation Detection" meta="2025" />
            <ul style={listStyle}>
              <li>Contributed documentation support to a faculty-led research paper on YOLO-based object detection for real-time traffic monitoring.</li>
            </ul>
            <EntryTitle title="Hackathons" />
            <ul style={listStyle}>
              <li>Smart India Hackathon participant (Team AgriField); Smallest AI Hackathon participant (participation certificate).</li>
            </ul>
          </section>

          <section>
            <h2 style={h2Style}>Leadership &amp; Activities</h2>
            <EntryTitle title="Executive Board Member, Technical Team – VMedha (Tech for Social Good)" meta="2025 – 2026" />
            <ul style={listStyle}>
              <li>Coordinated cross-team planning and on-ground execution of technical club events and outreach activities.</li>
            </ul>
            <EntryTitle title="Class Representative, IT Department – CBIT" meta="Sep 2024 – Present" />
            <ul style={listStyle}>
              <li>Liaison between students and faculty of the IT Department.</li>
            </ul>
            <EntryTitle title="Organizer – IEEE WIE Women Ideathon" />
            <p style={{ marginTop: "0.75rem", marginBottom: "0.5rem" }}>
              <strong>Student Volunteer:</strong>{" "}CSI Student Chapter · RMC Mathematical Club · Chaitanya Srujana Art &amp; Design Club
            </p>
          </section>

          <section>
            <h2 style={h2Style}>Certifications</h2>
            <p style={{ margin: 0 }}><strong>Completed:</strong></p>
            <ul style={listStyle}>
              {certifications.map((cert) => <li key={cert}>{cert}</li>)}
            </ul>
            <p style={{ margin: 0 }}><strong>In Progress:</strong> Microsoft Azure AI Fundamentals (AI-901)</p>
          </section>

          <footer style={{ marginTop: "1.5rem" }}>
            <p style={{ margin: 0 }}>For full portfolio and project links, visit: <Link href="/" style={linkStyle}>Portfolio Home</Link></p>
          </footer>
        </article>
      </div>
    </main>
  );
}
