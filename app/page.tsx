import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Leadership from "@/components/Leadership";
import Research from "@/components/Research";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { SITE_TITLE, pageMetadata } from "@/lib/site";

const description =
  "Portfolio of Damodara Lakshmi Madhulika — Information Technology undergraduate at CBIT building full-stack and applied AI projects, with a first-author research paper accepted at ICCSCM 2026.";

// The page title comes from the root layout's default (SITE_TITLE).
export const metadata: Metadata = {
  description,
  ...pageMetadata({ title: SITE_TITLE, description, path: "/" }),
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen text-slate-100">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Leadership />
        <Research />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
