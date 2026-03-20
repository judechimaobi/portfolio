"use client";
import { STACK } from "@/lib/config";

export default function Marquee() {
  const doubled = [...STACK, ...STACK];
  return (
    <div className="overflow-hidden py-5" style={{ borderTop:"1px solid rgba(245,245,240,.08)", borderBottom:"1px solid rgba(245,245,240,.08)", background:"#111" }}>
      <div className="flex gap-10 whitespace-nowrap w-max" style={{ animation:"marquee 24s linear infinite" }}
        onMouseEnter={e=>(e.currentTarget.style.animationPlayState="paused")}
        onMouseLeave={e=>(e.currentTarget.style.animationPlayState="running")}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 text-[11px] tracking-[.14em] uppercase flex-shrink-0" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>
            <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background:"#e8450a" }}/>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
