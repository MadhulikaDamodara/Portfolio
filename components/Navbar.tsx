"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Leadership", href: "#leadership" },
  { label: "Research", href: "#research" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "nav-blur bg-white/80 border-b border-slate-200/60 shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.a
            href="#home"
            className="font-display font-800 text-xl text-slate-900 tracking-tight"
            whileHover={{ scale: 1.02 }}
          >
            <span className="gradient-text-blue font-black">DLM</span>
          </motion.a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-sky-500 rounded-lg hover:bg-sky-50 transition-all duration-200"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://drive.google.com/uc?export=download&id=1WNnO1X054INUYoaycOGbkMMFDfc4484Q"
              target="_blank"
              className="ml-3 px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-full hover:bg-sky-500 transition-all duration-300"
            >
              Resume
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen(!open)}
          >
            <span className={`block w-5 h-0.5 bg-slate-800 transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-slate-800 transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-slate-800 transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white/95 nav-blur border-b border-slate-200 shadow-xl lg:hidden"
          >
            <div className="flex flex-col p-4 gap-1">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-slate-700 hover:text-sky-500 hover:bg-sky-50 rounded-lg transition-all"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="https://drive.google.com/uc?export=download&id=1WNnO1X054INUYoaycOGbkMMFDfc4484Q"
                target="_blank"
                className="mt-2 px-4 py-3 bg-slate-900 text-white text-sm font-semibold rounded-xl text-center"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
