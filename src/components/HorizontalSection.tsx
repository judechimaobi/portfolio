"use client";
import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

interface Props {
  id?: string;
  label: string;
  title: React.ReactNode;
  desc: string;
  dark?: boolean;
  children: React.ReactNode;
}

export default function HorizontalSection({ id, label, title, desc, dark, children }: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    function init() {
      if (!outer || !track) return;
      const vw   = window.innerWidth;
      const vh   = window.innerHeight;
      const head = track.querySelector<HTMLElement>(".hs-head");
      if (head) { head.style.width = vw + "px"; head.style.height = vh + "px"; }
      track.querySelectorAll<HTMLElement>(".hs-panel").forEach(p => {
        p.style.height = vh + "px";
      });
      const dist = Math.max(0, track.scrollWidth - vw);
      outer.dataset.dist = String(dist);
      outer.style.height = dist + vh + "px";
      outer.style.visibility = "visible";
    }

    function onScroll() {
      if (!outer || !track) return;
      const dist = Number(outer.dataset.dist) || 0;
      if (dist <= 0) return;
      const scrolledIn = -outer.getBoundingClientRect().top;
      if (scrolledIn < 0 || scrolledIn > dist) return;
      track.style.transform = `translateX(${-scrolledIn}px)`;
      if (barRef.current) barRef.current.style.width = (scrolledIn / dist * 100) + "%";
      track.querySelectorAll<HTMLElement>(".sk-card").forEach(card => {
        if (card.getBoundingClientRect().left < window.innerWidth * 0.78) {
          card.classList.add("lit");
        }
      });
    }

    window.addEventListener("load",   init);
    window.addEventListener("resize", init);
    window.addEventListener("scroll", onScroll, { passive: true });
    init();

    return () => {
      window.removeEventListener("load",   init);
      window.removeEventListener("resize", init);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={outerRef} id={id} style={{ position: "relative", visibility: "hidden" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", width: "100%", overflow: "hidden" }}>
        <div ref={trackRef} style={{ position: "absolute", top: 0, left: 0, height: "100vh", display: "flex", willChange: "transform" }}>

          <div className="hs-head" style={{
            flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "center",
            padding: "0 3rem", position: "relative",
            background: dark ? "#111111" : "#090909",
            borderRight: "1px solid rgba(245,245,240,.08)",
          }}>
            <div ref={barRef} style={{ position: "absolute", bottom: 0, left: 0, height: 3, width: 0, background: "#e8450a" }} />
            <p style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "#e8450a", marginBottom: 16, fontFamily: "var(--font-mono)" }}>
              <span style={{ display: "block", width: 20, height: 1, background: "currentColor" }} />
              {label}
            </p>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem,5vw,3.8rem)", fontWeight: 800, lineHeight: 1, letterSpacing: "-0.03em", marginBottom: 16 }}>
              {title}
            </h2>
            <p style={{ fontSize: 14, color: "#888880", lineHeight: 1.85, maxWidth: 360, fontFamily: "var(--font-mono)" }}>
              {desc}
            </p>
            <div style={{ position: "absolute", bottom: 40, right: 48, display: "flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#888880", fontFamily: "var(--font-mono)", animation: "bounceHint 1.6s ease-in-out infinite" }}>
              <ChevronDown size={14} color="#e8450a" />
              Scroll to explore
            </div>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}