"use client";
import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Theme = "night" | "day";

const THEME_STORAGE_KEY = "portfolio-theme";
const THEME_CHANGE_EVENT = "portfolio-theme-change";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
}

function getThemeSnapshot(): Theme {
  return window.localStorage.getItem(THEME_STORAGE_KEY) === "night" ? "night" : "day";
}

function getServerThemeSnapshot(): Theme {
  return "day";
}

function storeTheme(theme: Theme) {
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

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
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const isDay = theme === "day";
    root.classList.toggle("theme-day", isDay);
    root.classList.toggle("theme-night", !isDay);
  }, [theme]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const toggleTheme = () => storeTheme(theme === "night" ? "day" : "night");

  return (
    <>
      <motion.nav
        aria-label="Main navigation"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "nav-blur border-b glass shadow-[0_12px_40px_rgba(2,6,23,0.45)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/40 bg-sky-400/10 text-sm font-black text-[var(--primary-strong)]">
              M
            </div>
            <div className="font-[Poppins] text-lg font-black tracking-tight text-[var(--text)]">
              Madhulika
            </div>
          </a>

          <div className="hidden xl:flex items-center gap-2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-3 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                {l.label}
              </a>
            ))}

            <button
              type="button"
              onClick={toggleTheme}
              className="brand-button brand-button-secondary ml-2 px-4 py-2.5 text-sm"
            >
              {theme === "night" ? "Day mode" : "Night mode"}
            </button>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="brand-button brand-button-primary ml-2 px-4 py-2.5 text-sm"
            >
              Resume
            </a>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              className="brand-button brand-button-secondary px-3 py-2 text-[10px]"
            >
              {theme === "night" ? "Day" : "Night"}
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              className="p-2"
              onClick={() => setOpen((isOpen) => !isOpen)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              <span className={`menu-bar block w-5 h-0.5 transition-all duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`menu-bar my-1.5 block w-5 h-0.5 transition-all duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`menu-bar block w-5 h-0.5 transition-all duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            id="mobile-navigation"
            role="region"
            aria-label="Mobile navigation"
            className="fixed top-20 left-0 right-0 z-40 nav-blur glass shadow-xl xl:hidden"
          >
            <div className="flex flex-col p-4 gap-1">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-white/5 hover:text-[var(--text)]"
                >
                  {l.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  toggleTheme();
                  setOpen(false);
                }}
                className="brand-button brand-button-secondary mt-2 px-4 py-3 text-center text-sm"
              >
                {theme === "night" ? "Switch to Day mode" : "Switch to Night mode"}
              </button>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="brand-button brand-button-primary mt-2 px-4 py-3 text-center text-sm"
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
