"use client";
import { Send, MessageCircle, Mail, Phone } from "lucide-react";
import { PERSON, CONTACT } from "@/lib/config";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden text-center px-6 md:px-12 py-16 md:py-28" style={{ background:"#111", borderTop:"1px solid rgba(245,245,240,.08)" }}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-[700px] h-[700px] rounded-full" style={{ background:"radial-gradient(circle,rgba(232,69,10,.08) 0%,transparent 70%)" }}/>
      <div className="relative z-10 max-w-2xl mx-auto">
        <p className="flex items-center justify-center gap-2 text-[11px] tracking-[.22em] uppercase mb-4" style={{ color:"#e8450a", fontFamily:"var(--font-mono)" }}>
          <span className="block w-5 h-px bg-current"/> Contact
        </p>
        <h2 className="font-extrabold tracking-tight leading-none mb-5" style={{ fontSize:"clamp(2.4rem,6vw,4.8rem)", fontFamily:"var(--font-display)" }}>
          Ready to Build<span className="block" style={{ WebkitTextStroke:"1.5px #f5f5f0", color:"transparent" }}>Something Real?</span>
        </h2>
        <p className="text-sm mx-auto mb-12 leading-relaxed max-w-lg" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>
          Whether you need an AI application built from scratch, an existing system improved, or an AI engineer embedded in your team &mdash; I&apos;m available.{" "}
          <strong style={{ color:"#f5f5f0" }}>Let&apos;s make it happen.</strong>
        </p>
        <div className="flex justify-center flex-wrap gap-4 mb-16">
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 font-bold text-xs tracking-widest uppercase px-8 py-4 transition-all hover:-translate-y-0.5" style={{ background:"#e8450a", color:"#090909", fontFamily:"var(--font-mono)" }}>
            <Send size={14}/> Send an Email
          </a>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs tracking-widest uppercase px-8 py-4 transition-all hover:-translate-y-0.5 hover:border-orange-500 hover:text-orange-500" style={{ border:"1px solid rgba(245,245,240,.08)", color:"#f5f5f0", fontFamily:"var(--font-mono)" }}>
            <MessageCircle size={14}/> WhatsApp Me
          </a>
        </div>
        <div className="grid max-w-xl mx-auto gap-px" style={{ gridTemplateColumns:"repeat(3,1fr)", background:"rgba(245,245,240,.08)", border:"1px solid rgba(245,245,240,.08)" }}>
          {[
            { href:`mailto:${CONTACT.email}`,                icon:<Mail size={24}/>,          label:"Email",    val:CONTACT.email },
            { href:`https://wa.me/${CONTACT.whatsapp}`,      icon:<MessageCircle size={24}/>,  label:"WhatsApp", val:CONTACT.phone },
            { href:`tel:${CONTACT.phone}`,                   icon:<Phone size={24}/>,          label:"Phone",    val:CONTACT.phone },
          ].map(c => (
            <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
              className="flex flex-col items-center gap-3 py-7 px-4 transition-all"
              style={{ background:"#111", color:"#f5f5f0" }}
              onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.background="#e8450a"; (e.currentTarget as HTMLElement).style.color="#090909"; (e.currentTarget.querySelector(".cv") as HTMLElement).style.color="#090909"; }}
              onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.background="#111"; (e.currentTarget as HTMLElement).style.color="#f5f5f0"; (e.currentTarget.querySelector(".cv") as HTMLElement).style.color="#888880"; }}>
              {c.icon}
              <span className="text-[11px] tracking-widest uppercase font-bold" style={{ fontFamily:"var(--font-mono)" }}>{c.label}</span>
              <span className="cv text-xs break-all text-center" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>{c.val}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}