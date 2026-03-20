"use client";
import HorizontalSection from "./HorizontalSection";
import { SKILLS } from "@/lib/config";

export default function SkillsSection() {
  return (
    <div id="skills">
      <HorizontalSection label="Tech Stack" title={<>Skills &amp;<br/>Tools<span style={{ color:"#e8450a" }}>.</span></>} desc="The AI and full-stack technologies I use to build production systems.">
        {SKILLS.map(s => (
          <div key={s.name} className="sk-card hs-panel flex-shrink-0 flex flex-col justify-center px-8 relative overflow-hidden transition-colors group"
            style={{ width:220, borderRight:"1px solid rgba(245,245,240,.08)", background:"#111" }}
            onMouseEnter={e=>((e.currentTarget as HTMLElement).style.background="#1a1a1a")}
            onMouseLeave={e=>((e.currentTarget as HTMLElement).style.background="#111")}>
            <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" style={{ background:"#e8450a" }}/>
            <div className="w-12 h-12 flex items-center justify-center mb-6" style={{ border:"1px solid rgba(245,245,240,.08)" }}>
              <span className="text-xl" style={{ color:"#e8450a" }}>◈</span>
            </div>
            <div className="font-bold text-base mb-1" style={{ fontFamily:"var(--font-display)" }}>{s.name}</div>
            <div className="text-[11px] tracking-widest uppercase mb-4" style={{ color:"#e8450a", fontFamily:"var(--font-mono)" }}>{s.level}</div>
            <div className="w-full h-[3px]" style={{ background:"rgba(245,245,240,.08)" }}>
              <div
                className="sk-fill h-full"
                style={{
                  background: "linear-gradient(90deg,#e8450a,#ff5a1f)",
                  ["--pct" as string]: `${s.pct}%`,
                }}
              />
            </div>
          </div>
        ))}
      </HorizontalSection>
    </div>
  );
}