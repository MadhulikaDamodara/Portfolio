import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import "./globals.css";

export const metadata: Metadata = {
  title: "D.L. Madhulika | AI/ML & Software Portfolio",
  description:
    "Portfolio of Damodara Lakshmi Madhulika — Information Technology undergraduate at CBIT building full-stack and AI/ML projects, with research and leadership experience.",
  keywords: [
    "Madhulika Damodara",
    "D.L. Madhulika",
    "AI/ML portfolio",
    "software engineer portfolio",
    "research portfolio",
    "full stack developer",
    "CBIT student",
  ],
  authors: [{ name: "D.L. Madhulika" }],
  category: "technology",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "D.L. Madhulika | AI/ML & Software Portfolio",
    description:
      "AI/ML, software engineering, research, and leadership portfolio of D.L. Madhulika.",
    type: "website",
    siteName: "D.L. Madhulika Portfolio",
    images: [{ url: "https://i.ibb.co/bc2yPTK/Chat-GPT-Image-Jun-16-2026-12-50-42-AM.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "D.L. Madhulika | AI/ML & Software Portfolio",
    description:
      "AI/ML, software engineering, research, and leadership portfolio of D.L. Madhulika.",
    images: ["https://i.ibb.co/bc2yPTK/Chat-GPT-Image-Jun-16-2026-12-50-42-AM.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Damodara Lakshmi Madhulika",
    alternateName: "D.L. Madhulika",
    image: "https://i.ibb.co/bc2yPTK/Chat-GPT-Image-Jun-16-2026-12-50-42-AM.png",
    email: "mailto:lakshmimadhulikadamodara@gmail.com",
    sameAs: [
      "https://www.linkedin.com/in/damodara-lakshmi-madhulika-402532324/",
      "https://github.com/MadhulikaDamodara",
    ],
    jobTitle: "Information Technology Undergraduate",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Chaitanya Bharathi Institute of Technology",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "Full-Stack Development",
      "Software Engineering",
      "Data Structures and Algorithms",
      "Research",
    ],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: "Azure Fundamentals (AZ-900)", recognizedBy: { "@type": "Organization", name: "Microsoft" } },
      { "@type": "EducationalOccupationalCredential", name: "Applied Artificial Intelligence", recognizedBy: { "@type": "Organization", name: "IBM SkillsBuild" } },
      { "@type": "EducationalOccupationalCredential", name: "Generative AI", recognizedBy: { "@type": "Organization", name: "NPTEL" } },
      { "@type": "EducationalOccupationalCredential", name: "Exploring Networking with Packet Tracer", recognizedBy: { "@type": "Organization", name: "Cisco" } },
      { "@type": "EducationalOccupationalCredential", name: "Agentblazer Innovator", recognizedBy: { "@type": "Organization", name: "Salesforce" } },
      { "@type": "EducationalOccupationalCredential", name: "Agentblazer Champion", recognizedBy: { "@type": "Organization", name: "Salesforce" } },
      { "@type": "EducationalOccupationalCredential", name: "AI-Driven Autonomous Systems Training" },
    ],
    workExample: [
      {
        "@type": "SoftwareSourceCode",
        name: "SmartRetailManager",
        description: "Role-based retail management platform (React, Node.js, Express.js, MongoDB) with 17 role-specific modules and 27 REST API endpoints, covering POS billing, inventory, B2B sourcing and bidding, supplier ledgers, expiry alerts and an installable PWA with offline storage.",
        codeRepository: "https://github.com/MadhulikaDamodara/Retail-Manager",
      },
      {
        "@type": "SoftwareSourceCode",
        name: "NutriSmart",
        description: "Ongoing Spring Boot, MySQL and React platform with ingredient-based recipe search, nutritional analysis across 150+ recipes and health-condition-based filtering (diabetes, hypertension, PCOS); computer-vision ingredient recognition and a nutrition chatbot are planned.",
        codeRepository: "https://github.com/MadhulikaDamodara/NutriSmart",
      },
      {
        "@type": "SoftwareSourceCode",
        name: "Yojantha",
        description: "Team-developed MERN application for personalised government scheme recommendations, with embedding-based semantic scheme discovery, a Gemini-powered chatbot, user authentication, scheme browsing and application tracking; multilingual support is planned as future scope.",
        codeRepository: "https://github.com/MadhulikaDamodara/Yojanta",
      },
      {
        "@type": "SoftwareSourceCode",
        name: "AgriField",
        description: "Smart India Hackathon team project; individually built the web interface pages and an Express.js chatbot endpoint using the OpenAI API, while further modules were proposed by the team.",
        codeRepository: "https://github.com/MadhulikaDamodara/AgriField",
      },
      {
        "@type": "SoftwareSourceCode",
        name: "Visual Learning Platform",
        description: "Ongoing React and Vite platform for interactive DSA algorithm visualisation with step-by-step simulations, a code editor, quizzes and progress tracking; SQL query visualisation is planned.",
        codeRepository: "https://github.com/MadhulikaDamodara/Visual-Learning-Platform",
      },
      {
        "@type": "SoftwareSourceCode",
        name: "Dynamic Task Scheduler",
        description: "Completed C++ task scheduler with subtask hierarchies, dependency tracking, reminders, file persistence, undo operations, reward tracking and authentication; first-author paper accepted at ICCSCM 2026, publication pending.",
        codeRepository: "https://github.com/MadhulikaDamodara/CPP_Project",
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint (same key, classes and day default as Navbar) to avoid a dark flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var n=localStorage.getItem("portfolio-theme")==="night";var c=document.documentElement.classList;c.toggle("theme-night",n);c.toggle("theme-day",!n)}catch(e){}})()`,
          }}
        />
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%230ea5e9'/%3E%3Ctext x='50' y='68' font-family='Poppins' font-size='52' font-weight='800' fill='white' text-anchor='middle'%3EM%3C/text%3E%3C/svg%3E"/>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
