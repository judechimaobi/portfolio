"use client";
"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (dotRef.current) { dotRef.current.style.left = mx + "px"; dotRef.current.style.top = my + "px"; }
    };
    document.addEventListener("mousemove", onMove);
    const loop = () => {
      rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
      if (ringRef.current) { ringRef.current.style.left = rx + "px"; ringRef.current.style.top = ry + "px"; }
      requestAnimationFrame(loop);
    };
    loop();
    return () => document.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div ref={dotRef}  className="fixed pointer-events-none z-[9999] w-2.5 h-2.5 rounded-full -translate-x-1/2 -translate-y-1/2 hidden md:block" style={{ background: "#e8450a", top: 0, left: 0 }} />
      <div ref={ringRef} className="fixed pointer-events-none z-[9998] w-9 h-9 rounded-full -translate-x-1/2 -translate-y-1/2 hidden md:block" style={{ border: "1.5px solid rgba(232,69,10,.45)", top: 0, left: 0, transition: "none" }} />
    </>
  );
}
