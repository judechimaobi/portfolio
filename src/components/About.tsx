"use client";
import Image from "next/image";
import { Globe, Zap, Shield, TrendingUp, ArrowRight, Mail } from "lucide-react";
import { PERSON, CONTACT } from "@/lib/config";

export default function About() {
  const traits = [
    { icon: <Globe size={18}/>,      title:"Remote-First",    desc:"Comfortable across timezones — async by default, proactive always." },
    { icon: <Zap size={18}/>,        title:"Fast Delivery",   desc:"Working prototype in 72 hours. Production system in weeks." },
    { icon: <Shield size={18}/>,     title:"Production-Grade", desc:"Not demos — real systems with evals, monitoring, and cost controls." },
    { icon: <TrendingUp size={18}/>, title:"Business-Minded", desc:"I measure AI success by business outcomes, not model benchmarks." },
  ];

  return (
    <section id="about" className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center px-6 md:px-12 py-16 md:py-24" style={{ borderTop:"1px solid rgba(245,245,240,.08)", background:"#111" }}>
      <div className="relative group max-w-sm mx-auto md:max-w-none md:mx-0">
        <div className="w-full aspect-[3/4] flex items-center justify-center relative overflow-hidden" style={{ background:"#1a1a1a", border:"1px solid rgba(245,245,240,.08)" }}>
          <div className="absolute inset-0 transition-transform duration-300 -z-10" style={{ border:"2px solid #e8450a", transform:"translate(12px,12px)" }}/>
          <Image src={PERSON.avatarFile} alt={PERSON.name} fill style={{ objectFit:"cover", objectPosition:"center top" }} priority/>
          <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full flex items-center justify-center text-center text-[10px] font-bold leading-snug tracking-wide" style={{ background:"#e8450a", color:"#090909", animation:"spin 12s linear infinite", fontFamily:"var(--font-mono)" }}>
            OPEN TO<br/>WORK<br/>REMOTE
          </div>
        </div>
      </div>

      <div>
        <p className="flex items-center gap-2 text-[11px] tracking-[.22em] uppercase mb-4" style={{ color:"#e8450a", fontFamily:"var(--font-mono)" }}>
          <span className="block w-5 h-px bg-current"/> About Me
        </p>
        <h2 className="font-extrabold tracking-tight leading-none mb-6" style={{ fontSize:"clamp(2rem,4vw,3.2rem)", fontFamily:"var(--font-display)" }}>
          The AI Engineer<br/>Behind the Systems<span style={{ color:"#e8450a" }}>.</span>
        </h2>
        <p className="mb-8 leading-relaxed text-sm" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>
          I&apos;m <strong style={{ color:"#f5f5f0" }}>{PERSON.name}</strong> — an AI Engineer and Full-Stack Developer based in {PERSON.location}, building production-ready AI systems for{" "}
          <strong style={{ color:"#f5f5f0" }}>international companies</strong>. I specialise in LLMs, RAG pipelines, AI agents, and the full product stack around them.
          <br/><br/>
          I&apos;ve shipped AI that handles real workloads — legal research, document processing, sales automation, and knowledge management — for clients across the UK, US, and Europe. I care about <strong style={{ color:"#f5f5f0" }}>what the AI actually does for your business</strong>, not just whether it runs.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {traits.map(t => (
            <div key={t.title} className="flex items-start gap-3 p-4 transition-all" style={{ border:"1px solid rgba(245,245,240,.08)", background:"#090909" }}
              onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.borderColor="rgba(232,69,10,.38)"; (e.currentTarget as HTMLElement).style.background="rgba(232,69,10,.08)"; }}
              onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.borderColor="rgba(245,245,240,.08)"; (e.currentTarget as HTMLElement).style.background="#090909"; }}>
              <span style={{ color:"#e8450a", flexShrink:0, marginTop:2 }}>{t.icon}</span>
              <div style={{ fontFamily:"var(--font-mono)" }}>
                <strong className="block text-[13px] mb-1" style={{ color:"#f5f5f0" }}>{t.title}</strong>
                <span className="text-xs leading-relaxed" style={{ color:"#888880" }}>{t.desc}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 flex-wrap">
          <a href="#contact" className="inline-flex items-center gap-2 font-bold text-xs tracking-widest uppercase px-7 py-3.5 transition-all hover:-translate-y-0.5" style={{ background:"#e8450a", color:"#090909", fontFamily:"var(--font-mono)" }}>
            <ArrowRight size={14}/> Work With Me
          </a>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 text-xs tracking-widest uppercase px-7 py-3.5 transition-all hover:-translate-y-0.5 hover:border-orange-500 hover:text-orange-500" style={{ border:"1px solid rgba(245,245,240,.08)", color:"#f5f5f0", fontFamily:"var(--font-mono)" }}>
            <Mail size={14}/> Email Me
          </a>
        </div>
      </div>
    </section>
  );
}