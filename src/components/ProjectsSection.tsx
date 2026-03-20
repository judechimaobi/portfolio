"use client";
import HorizontalSection from "./HorizontalSection";
import { ExternalLink, Github, Bot } from "lucide-react";
import { PROJECTS } from "@/lib/config";

const PATTERNS: Record<string, React.ReactNode> = {
  grid:    <><defs><pattern id="pg" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0L0 0 0 40" fill="none" stroke="rgba(232,69,10,.5)" strokeWidth=".5"/></pattern></defs><rect width="100%" height="100%" fill="url(#pg)"/></>,
  dots:    <><defs><pattern id="pd" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="1.5" fill="rgba(232,69,10,.7)"/></pattern></defs><rect width="100%" height="100%" fill="url(#pd)"/></>,
  cross:   <><defs><pattern id="pc" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse"><line x1="0" y1="25" x2="50" y2="25" stroke="rgba(232,69,10,.5)" strokeWidth=".6"/><line x1="25" y1="0" x2="25" y2="50" stroke="rgba(232,69,10,.5)" strokeWidth=".6"/></pattern></defs><rect width="100%" height="100%" fill="url(#pc)"/></>,
  tri:     <><defs><pattern id="pt" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse"><polygon points="30,5 55,50 5,50" fill="none" stroke="rgba(232,69,10,.5)" strokeWidth=".6"/></pattern></defs><rect width="100%" height="100%" fill="url(#pt)"/></>,
  checker: <><defs><pattern id="pk" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse"><rect x="0" y="0" width="12" height="12" fill="rgba(232,69,10,.18)"/><rect x="12" y="12" width="12" height="12" fill="rgba(232,69,10,.18)"/></pattern></defs><rect width="100%" height="100%" fill="url(#pk)"/></>,
};

const BG: Record<string, string> = {
  grid:"#0d0d0d", dots:"#0d1117", cross:"#0a0a0a", tri:"#0c0c0c", checker:"#0e0e0e",
};

function openChatbot() {
  // Fire a custom event — Chatbot listens for this and opens itself
  window.dispatchEvent(new CustomEvent("open-chatbot"));
}

export default function ProjectsSection() {
  return (
    <div id="projects">
      <HorizontalSection dark label="Portfolio" title={<>Selected<br/>Work<span style={{ color:"#e8450a" }}>.</span></>} desc="Real AI systems built for real clients. Hover each card to explore.">
        {PROJECTS.map(p => {
          const isChatbot = p.liveLink === "#chatbot";

          return (
            <div key={p.num} className="hs-panel flex-shrink-0 flex flex-col overflow-hidden group transition-colors"
              style={{ width:380, borderRight:"1px solid rgba(245,245,240,.08)", background:"#111" }}
              onMouseEnter={e=>((e.currentTarget as HTMLElement).style.background="#1a1a1a")}
              onMouseLeave={e=>((e.currentTarget as HTMLElement).style.background="#111")}>

              <div className="relative flex items-center justify-center overflow-hidden flex-shrink-0" style={{ height:"48%", background:BG[p.pattern] }}>
                <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", opacity:.22 }}>{PATTERNS[p.pattern]}</svg>
                <span className="relative z-10 font-extrabold transition-colors" style={{ fontSize:"7rem", fontFamily:"var(--font-display)", WebkitTextStroke:"1px rgba(255,255,255,.07)", color:"transparent" }}>
                  {p.num}
                </span>

                {/* Hover overlay with live + code buttons */}
                <div className="absolute inset-0 z-20 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background:"rgba(9,9,9,.86)" }}>

                  {/* Live button — opens chatbot if liveLink is #chatbot */}
                  {isChatbot ? (
                    <button
                      onClick={openChatbot}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase px-4 py-2 transition-colors hover:opacity-80"
                      style={{ background:"#e8450a", color:"#090909", fontFamily:"var(--font-mono)", border:"none", cursor:"pointer" }}
                    >
                      <Bot size={12}/> Try It
                    </button>
                  ) : (
                    <a href={p.liveLink} target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase px-4 py-2 transition-colors hover:opacity-80"
                      style={{ background:"#e8450a", color:"#090909", fontFamily:"var(--font-mono)" }}>
                      <ExternalLink size={12}/> Live
                    </a>
                  )}

                  {/* Code button */}
                  {p.codeLink !== "#" && (
                    <a href={p.codeLink} target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase px-4 py-2 transition-colors hover:border-orange-500 hover:text-orange-500"
                      style={{ border:"1px solid #f5f5f0", color:"#f5f5f0", fontFamily:"var(--font-mono)" }}>
                      <Github size={12}/> Code
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-center flex-1 px-7">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map(t => (
                    <span key={t} className="text-[10px] tracking-wider uppercase px-2 py-0.5"
                      style={{ background:"rgba(232,69,10,.13)", color:"#e8450a", border:"1px solid rgba(232,69,10,.38)", fontFamily:"var(--font-mono)" }}>
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-bold text-xl mb-2.5 leading-tight" style={{ fontFamily:"var(--font-display)" }}>{p.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>{p.desc}</p>
                {/* Small hint for chatbot project */}
                {isChatbot && (
                  <button onClick={openChatbot} className="mt-4 text-left text-[11px] flex items-center gap-1.5 transition-colors hover:text-orange-400" style={{ color:"#e8450a", fontFamily:"var(--font-mono)", background:"none", border:"none", cursor:"pointer", padding:0 }}>
                    <Bot size={12}/> Click &ldquo;Try It&rdquo; above to chat with it live
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </HorizontalSection>
    </div>
  );
}