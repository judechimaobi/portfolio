"use client";
import { Brain, Database, Bot, Cpu, MessageCircle } from "lucide-react";
import { SERVICES, CONTACT } from "@/lib/config";

const ICONS: Record<string, React.ReactNode> = {
  Brain:    <Brain    size={20}/>,
  Database: <Database size={20}/>,
  Bot:      <Bot      size={20}/>,
  Cpu:      <Cpu      size={20}/>,
};

export default function Services() {
  return (
    <section id="services" className="px-6 md:px-12 py-16 md:py-24" style={{ background:"#111", borderTop:"1px solid rgba(245,245,240,.08)" }}>
      <p className="flex items-center gap-2 text-[11px] tracking-[.22em] uppercase mb-3" style={{ color:"#e8450a", fontFamily:"var(--font-mono)" }}>
        <span className="block w-5 h-px bg-current"/> What I Do
      </p>
      <h2 className="font-extrabold tracking-tight leading-none mb-3" style={{ fontSize:"clamp(2rem,5vw,3.5rem)", fontFamily:"var(--font-display)" }}>
        Services<span style={{ color:"#e8450a" }}>.</span>
      </h2>
      <p className="text-sm max-w-lg mb-14" style={{ color:"#888880", fontFamily:"var(--font-mono)", lineHeight:1.85 }}>
        Production AI systems — not prototypes. Built to handle real workloads, real data, and real business requirements.
      </p>

      <div className="grid gap-px" style={{ gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))", background:"rgba(245,245,240,.08)", border:"1px solid rgba(245,245,240,.08)" }}>
        {SERVICES.map(s => (
          <div key={s.n} className="relative overflow-hidden p-10 transition-colors group" style={{ background:"#111" }}
            onMouseEnter={e=>((e.currentTarget as HTMLElement).style.background="#1a1a1a")}
            onMouseLeave={e=>((e.currentTarget as HTMLElement).style.background="#111")}>
            <div className="absolute top-6 right-6 font-extrabold leading-none select-none" style={{ fontSize:"4rem", fontFamily:"var(--font-display)", color:"rgba(245,245,240,.04)" }}>{s.n}</div>
            <div className="w-12 h-12 flex items-center justify-center mb-6 relative z-10" style={{ border:"1px solid rgba(245,245,240,.08)", background:"#090909" }}>
              <span style={{ color:"#e8450a" }}>{ICONS[s.icon]}</span>
            </div>
            <h3 className="font-bold text-xl mb-3 relative z-10" style={{ fontFamily:"var(--font-display)" }}>{s.title}</h3>
            <p className="text-[13px] leading-relaxed mb-5 relative z-10" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>{s.desc}</p>
            <div className="flex flex-wrap gap-1.5 relative z-10">
              {s.tags.map(t => (
                <span key={t} className="text-[10px] tracking-wider uppercase px-2 py-1" style={{ border:"1px solid rgba(245,245,240,.08)", color:"#888880", fontFamily:"var(--font-mono)" }}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-16">
        <p className="text-sm mb-5" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>Have an AI project in mind? Let&apos;s scope it out.</p>
        <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 font-bold text-xs tracking-widest uppercase px-8 py-4 transition-all hover:-translate-y-0.5"
          style={{ background:"#e8450a", color:"#090909", fontFamily:"var(--font-mono)" }}>
          <MessageCircle size={15}/> Start a Conversation
        </a>
      </div>
    </section>
  );
}