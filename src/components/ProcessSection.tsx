"use client";
import HorizontalSection from "./HorizontalSection";
import { PROCESS } from "@/lib/config";

export default function ProcessSection() {
  return (
    <HorizontalSection label="How I Work" title={<>My<br/>Process<span style={{ color:"#e8450a" }}>.</span></>} desc="How I take an AI idea to a production system — fast, measurable, and without the usual chaos.">
      {PROCESS.map(s => (
        <div key={s.num} className="hs-panel flex-shrink-0 flex flex-col justify-center px-10 group transition-colors"
          style={{ width:290, borderRight:"1px solid rgba(245,245,240,.08)", background:"#090909" }}
          onMouseEnter={e=>((e.currentTarget as HTMLElement).style.background="#111")}
          onMouseLeave={e=>((e.currentTarget as HTMLElement).style.background="#090909")}>
          <div className="w-12 h-12 flex items-center justify-center text-sm font-bold mb-8 transition-all"
            style={{ border:"2px solid #e8450a", color:"#e8450a", fontFamily:"var(--font-mono)" }}
            onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.background="#e8450a"; (e.currentTarget as HTMLElement).style.color="#090909"; }}
            onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.background="transparent"; (e.currentTarget as HTMLElement).style.color="#e8450a"; }}>
            {s.num}
          </div>
          <h3 className="font-bold text-lg mb-3" style={{ fontFamily:"var(--font-display)" }}>{s.title}</h3>
          <p className="text-xs leading-relaxed" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>{s.desc}</p>
        </div>
      ))}
    </HorizontalSection>
  );
}