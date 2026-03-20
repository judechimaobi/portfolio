"use client";
import { TESTIMONIALS } from "@/lib/config";

export default function Testimonials() {
  return (
    <section className="px-6 md:px-12 py-16 md:py-24 overflow-hidden">
      <p className="flex items-center gap-2 text-[11px] tracking-[.22em] uppercase mb-3" style={{ color:"#e8450a", fontFamily:"var(--font-mono)" }}>
        <span className="block w-5 h-px bg-current"/> Social Proof
      </p>
      <h2 className="font-extrabold tracking-tight leading-none mb-14" style={{ fontSize:"clamp(2rem,5vw,3.5rem)", fontFamily:"var(--font-display)" }}>
        What Clients Say<span style={{ color:"#e8450a" }}>.</span>
      </h2>
      <div className="grid gap-5" style={{ gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))" }}>
        {TESTIMONIALS.map(t => (
          <div key={t.name} className="relative p-8 overflow-hidden transition-all hover:-translate-y-1"
            style={{ border:"1px solid rgba(245,245,240,.08)", background:"#111" }}
            onMouseEnter={e=>((e.currentTarget as HTMLElement).style.borderColor="rgba(232,69,10,.38)")}
            onMouseLeave={e=>((e.currentTarget as HTMLElement).style.borderColor="rgba(245,245,240,.08)")}>
            <div className="absolute top-0 left-6 font-extrabold leading-none pointer-events-none select-none" style={{ fontSize:"8rem", fontFamily:"var(--font-display)", color:"rgba(232,69,10,.1)" }}>&ldquo;</div>
            <p className="text-sm leading-relaxed mb-6 relative z-10 pt-6" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>{t.text}</p>
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-extrabold flex-shrink-0" style={{ background:"#e8450a", color:"#090909", fontFamily:"var(--font-display)" }}>{t.initials}</div>
              <div>
                <div className="font-bold text-sm" style={{ fontFamily:"var(--font-display)" }}>{t.name}</div>
                <div className="text-xs" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}