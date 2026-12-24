"use client";
export default function Footer() {
  return (
    <footer className="section-shell text-[var(--text)] py-10 px-6 border-t">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-[Poppins] font-black text-xl gradient-text-blue mb-1">D.L. Madhulika</div>
            <p className="text-[var(--muted)] text-sm">IT Student · AI/ML · Full-Stack · Research</p>
          </div>
          <div className="flex gap-6 flex-wrap justify-center">
            {[
              {label:"LinkedIn",href:"https://www.linkedin.com/in/damodara-lakshmi-madhulika-402532324/"},
              {label:"GitHub",href:"https://github.com/MadhulikaDamodara"},
              {label:"Resume",href:"/resume.pdf"},
            ].map(l=>(
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                className="text-[var(--muted)] hover:text-sky-600 text-sm font-medium transition-colors">
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-slate-800 mt-6 pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-[var(--muted)] text-xs">© Damodara Lakshmi Madhulika · lakshmimadhulikadamodara@gmail.com</p>
          <p className="text-[var(--muted)] text-xs">Designed & Developed by D.L. Madhulika</p>
        </div>
      </div>
    </footer>
  );
}
