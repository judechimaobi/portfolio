"use client";
import { useEffect, useState } from "react";
import { PERSON } from "@/lib/config";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { href:"#about",    label:"About"    },
    { href:"#skills",   label:"Skills"   },
    { href:"#services", label:"Services" },
    { href:"#projects", label:"Projects" },
  ];

  const scrollTo = (id: string) => {
    setOpen(false);
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior:"smooth", block:"start" });
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[800] flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-300 ${scrolled ? "bg-black/92 backdrop-blur-xl border-b border-white/[.08]" : ""}`}>
        <a href="#hero" className="font-extrabold text-xl tracking-tight" style={{ fontFamily:"var(--font-display)" }}>
          JC<span style={{ color:"#e8450a" }}>.</span>
        </a>
        <ul className="hidden md:flex items-center gap-10 list-none">
          {links.map(l => (
            <li key={l.href}>
              <button onClick={() => scrollTo(l.href)} className="text-[11px] tracking-[.1em] uppercase transition-colors hover:text-white cursor-none" style={{ color:"#888880", fontFamily:"var(--font-mono)", background:"none", border:"none" }}>
                {l.label}
              </button>
            </li>
          ))}
          <li>
            <button onClick={() => scrollTo("#contact")} className="text-[11px] tracking-[.08em] uppercase font-bold px-5 py-2 cursor-none" style={{ background:"#e8450a", color:"#090909", fontFamily:"var(--font-mono)", border:"none" }}>
              Hire Me &rarr;
            </button>
          </li>
        </ul>
        <button className="md:hidden flex flex-col gap-1.5 p-1 cursor-pointer" onClick={() => setOpen(!open)} style={{ background:"none", border:"none" }}>
          <span className="block w-6 h-0.5 bg-white"/><span className="block w-6 h-0.5 bg-white"/><span className="block w-6 h-0.5 bg-white"/>
        </button>
      </nav>
      {open && (
        <div className="fixed inset-0 z-[750] flex flex-col items-center justify-center gap-10" style={{ background:"#090909" }}>
          {[...links,{ href:"#contact", label:"Hire Me" }].map(l => (
            <button key={l.href} onClick={() => scrollTo(l.href)} className="text-5xl font-extrabold transition-colors hover:text-orange-500 cursor-pointer" style={{ fontFamily:"var(--font-display)", background:"none", border:"none", color: l.href==="#contact" ? "#e8450a" : "#f5f5f0" }}>
              {l.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}