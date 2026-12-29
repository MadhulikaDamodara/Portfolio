import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { projects } from "@/lib/projects";
import RevealObserver from "@/components/RevealObserver";
import { PERSON, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700", "800", "900"], display: "swap", variable: "--font-poppins" });

// Site-wide metadata only. Canonical URLs, descriptions and social previews are declared by each page
// (see pageMetadata in lib/site.ts), so no page — including the 404 — inherits the homepage's.
// Pages are indexable by default; the 404 gets Next.js's automatic noindex and the empty blog opts out.
export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: { default: SITE_TITLE, template: "%s | D.L. Madhulika" },
  keywords: ["Madhulika Damodara", "D.L. Madhulika", "software engineering portfolio", "full-stack developer", "applied AI", "CBIT student", "research portfolio"],
  authors: [{ name: PERSON.shortName }],
  category: "technology",
};

// Optional, privacy-friendly analytics (Cloudflare Web Analytics: cookieless, no personal data).
// Inactive unless NEXT_PUBLIC_CF_ANALYTICS_TOKEN is set.
const analyticsToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSON.name,
    alternateName: PERSON.shortName,
    ...(SITE_URL ? { image: `${SITE_URL}${PERSON.portraitOg}` } : {}),
    email: `mailto:${PERSON.email}`,
    ...(SITE_URL ? { url: SITE_URL } : {}),
    sameAs: [PERSON.linkedin, PERSON.github],
    jobTitle: "Information Technology Undergraduate",
    affiliation: { "@type": "CollegeOrUniversity", name: "Chaitanya Bharathi Institute of Technology" },
    address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
    knowsAbout: ["Artificial Intelligence", "Machine Learning", "Generative AI", "Full-Stack Development", "Software Engineering", "Data Structures and Algorithms", "Research"],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: "Azure Fundamentals (AZ-900)", recognizedBy: { "@type": "Organization", name: "Microsoft" } },
      { "@type": "EducationalOccupationalCredential", name: "Applied Artificial Intelligence", recognizedBy: { "@type": "Organization", name: "IBM SkillsBuild" } },
      { "@type": "EducationalOccupationalCredential", name: "Programming with Generative AI", recognizedBy: { "@type": "Organization", name: "NPTEL" } },
      { "@type": "EducationalOccupationalCredential", name: "Exploring Networking with Packet Tracer", recognizedBy: { "@type": "Organization", name: "Cisco" } },
      { "@type": "EducationalOccupationalCredential", name: "Agentblazer Innovator", recognizedBy: { "@type": "Organization", name: "Salesforce" } },
      { "@type": "EducationalOccupationalCredential", name: "Agentblazer Champion", recognizedBy: { "@type": "Organization", name: "Salesforce" } },
      { "@type": "EducationalOccupationalCredential", name: "AI-Driven Autonomous Systems Training" },
    ],
    workExample: projects.map((p) => ({
      "@type": p.repo ? "SoftwareSourceCode" : "CreativeWork",
      name: p.name,
      description: p.summary,
      ...(p.repo ? { codeRepository: p.repo } : {}),
      ...(SITE_URL ? { url: `${SITE_URL}/projects/${p.slug}/` } : {}),
    })),
  };

  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${poppins.variable}`}>
      <head>
        {/* Before first paint: apply the saved theme (same key, classes and day default as Navbar) and mark that
            JavaScript is running, which enables scroll-reveal hiding. If the app has not hydrated within 4s
            (e.g. a script failed to load), the "js" class is removed again so all content stays visible.
            Netlify injects an HTML comment ("This site is hosted on Netlify...") into <head> when serving pages.
            React does not expect it and reports hydration error #418, so that one comment (and the whitespace
            Netlify adds around it) is removed here. This runs before hydration, which waits for the server data
            scripts at the end of <body>. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement,c=d.classList,h=document.head,i,x;c.add("js");setTimeout(function(){if(!d.dataset.hydrated)c.remove("js")},4000);for(i=h.childNodes.length-1;i>=0;i--){x=h.childNodes[i];if(x&&x.nodeType===8&&x.data.trim().indexOf("This site is hosted on Netlify.")===0){[x.previousSibling,x.nextSibling].forEach(function(s){if(s&&s.nodeType===3&&!s.data.trim())h.removeChild(s)});h.removeChild(x)}}try{var n=localStorage.getItem("portfolio-theme")==="night";c.toggle("theme-night",n);c.toggle("theme-day",!n)}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
        />
        {analyticsToken && (
          <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: analyticsToken })} />
        )}
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
