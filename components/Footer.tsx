"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display font-black text-xl gradient-text-blue mb-1">D.L. Madhulika</div>
            <p className="text-slate-400 text-sm">IT Student · AI/ML · Full-Stack · Research</p>
          </div>
          <div className="flex gap-6">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/damodara-lakshmi-madhulika-402532324/" },
              { label: "GitHub", href: "https://github.com/MadhulikaDamodara" },
              { label: "Resume", href: "https://drive.google.com/uc?export=download&id=1WNnO1X054INUYoaycOGbkMMFDfc4484Q" },
            ].map((l) => (
              <a key={l.label} href={l.href} target="_blank" className="text-slate-400 hover:text-sky-400 text-sm font-medium transition-colors">
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-slate-800 mt-6 pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-slate-500 text-xs">© Damodara Lakshmi Madhulika · lakshmimadhulikadamodara@gmail.com</p>
          <p className="text-slate-600 text-xs">Designed & Developed by D.L. Madhulika</p>
        </div>
      </div>
    </footer>
  );
}
