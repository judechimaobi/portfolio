"use client";
import { useEffect, useState } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "@/lib/config";

export default function FloatingCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const btns = [
    { href:`mailto:${CONTACT.email}`,           icon:<Mail size={20}/>,           tip:"Email Me"  },
    { href:`https://wa.me/${CONTACT.whatsapp}`,  icon:<MessageCircle size={20}/>,  tip:"WhatsApp"  },
    { href:`tel:${CONTACT.phone}`,               icon:<Phone size={20}/>,          tip:"Call Me"   },
  ];

  return (
    <div className={`fixed bottom-8 right-8 z-[700] flex flex-col items-end gap-3 transition-all duration-300 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 pointer-events-none"}`}>
      {btns.map(b => (
        <a key={b.href} href={b.href} target={b.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
          className="group relative flex items-center justify-center transition-transform hover:scale-110"
          style={{ width:52, height:52, borderRadius:"50%", background:"#e8450a", color:"#090909", boxShadow:"0 4px 20px rgba(232,69,10,.5)" }}>
          {b.icon}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2 py-1 text-[11px] tracking-wide whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background:"#1a1a1a", border:"1px solid rgba(245,245,240,.08)", fontFamily:"var(--font-mono)" }}>
            {b.tip}
          </span>
        </a>
      ))}
    </div>
  );
}