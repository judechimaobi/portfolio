"use client";
import { ArrowRight, MessageCircle, Smartphone } from "lucide-react";
import { PERSON, CONTACT, STACK } from "@/lib/config";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 pb-16 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage:"linear-gradient(rgba(245,245,240,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(245,245,240,.06) 1px,transparent 1px)", backgroundSize:"80px 80px", WebkitMaskImage:"radial-gradient(ellipse 80% 80% at 50% 50%,black 20%,transparent 100%)", maskImage:"radial-gradient(ellipse 80% 80% at 50% 50%,black 20%,transparent 100%)" }}/>
      <div className="absolute pointer-events-none" style={{ width:580,height:580,top:-120,right:-100,background:"radial-gradient(circle,rgba(232,69,10,.13) 0%,transparent 70%)",animation:"blobPulse 8s ease-in-out infinite" }}/>

      {PERSON.available && (
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 text-[11px] tracking-[.1em] uppercase w-fit" style={{ background:"rgba(0,180,80,.1)", border:"1px solid rgba(0,180,80,.3)", color:"#00b450", animation:"fadeUp .8s .1s both", fontFamily:"var(--font-mono)" }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background:"#00b450", animation:"pulse 1.5s ease-in-out infinite" }}/>
          Available for Remote Work &amp; Contracts
        </div>
      )}

      <div className="text-[11px] tracking-[.2em] uppercase flex items-center gap-3 mb-6" style={{ color:"#e8450a", animation:"fadeUp .8s .2s both", fontFamily:"var(--font-mono)" }}>
        <span className="block w-8 h-px bg-current"/> {PERSON.title} &mdash; {PERSON.location}
      </div>

      <h1 className="font-extrabold leading-none tracking-tight mb-6" style={{ fontSize:"clamp(3rem,8vw,7rem)", fontFamily:"var(--font-display)", animation:"fadeUp .9s .35s both" }}>
        I Build AI That
        <span className="block" style={{ WebkitTextStroke:"1.5px #f5f5f0", color:"transparent" }}>
          Actually <span style={{ color:"#e8450a", WebkitTextStroke:"0" }}>Works.</span>
        </span>
      </h1>

      <p className="max-w-xl mb-10 leading-relaxed" style={{ fontSize:"clamp(.85rem,1.5vw,.98rem)", color:"#888880", animation:"fadeUp .9s .5s both", fontFamily:"var(--font-mono)" }}>
        LLMs, RAG systems, AI agents, and full-stack products — built for international companies and shipped to production.{" "}
        <strong style={{ color:"#f5f5f0" }}>Not demos. Real systems.</strong>
      </p>

      <div className="flex flex-wrap gap-4" style={{ animation:"fadeUp .9s .65s both" }}>
        <a href="#projects" className="inline-flex items-center gap-2 font-bold text-xs tracking-widest uppercase px-8 py-3.5 transition-all hover:-translate-y-0.5" style={{ background:"#e8450a", color:"#090909", fontFamily:"var(--font-mono)" }}>
          <ArrowRight size={15}/> View AI Projects
        </a>
        <a href="#contact" className="inline-flex items-center gap-2 text-xs tracking-widest uppercase px-8 py-3.5 transition-all hover:-translate-y-0.5 hover:border-orange-500 hover:text-orange-500" style={{ border:"1px solid rgba(245,245,240,.08)", color:"#f5f5f0", fontFamily:"var(--font-mono)" }}>
          <MessageCircle size={15}/> Let&apos;s Talk
        </a>
        <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs tracking-widest uppercase px-8 py-3.5 transition-all hover:-translate-y-0.5" style={{ border:"1px solid rgba(0,180,80,.4)", color:"#00b450", fontFamily:"var(--font-mono)" }}>
          <Smartphone size={15}/> WhatsApp
        </a>
      </div>

      <div className="absolute right-12 bottom-16 hidden md:flex flex-col gap-8 text-right" style={{ animation:"fadeUp .9s .8s both" }}>
        {[["5+","AI Projects"],["3+","Years Building"],["100%","Remote Ready"]].map(([n,l])=>(
          <div key={l}>
            <div className="text-4xl font-extrabold leading-none" style={{ color:"#e8450a", fontFamily:"var(--font-display)" }}>{n}</div>
            <div className="text-[11px] tracking-widest uppercase mt-1" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>{l}</div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 text-[10px] tracking-widest uppercase" style={{ color:"#888880", fontFamily:"var(--font-mono)", animation:"fadeUp 1s 1.2s both" }}>
        Scroll<div className="w-px h-14" style={{ background:"linear-gradient(to bottom,#e8450a,transparent)", animation:"dropLine 1.5s ease-in-out infinite" }}/>
      </div>
    </section>
  );
}








// "use client";
// import { ArrowRight, MessageCircle, Smartphone } from "lucide-react";

// export default function Hero() {
//   return (
//     <section id="hero" className="relative min-h-screen flex flex-col justify-center px-12 pt-32 pb-16 overflow-hidden">
//       {/* Grid */}
//       <div className="absolute inset-0 pointer-events-none" style={{
//         backgroundImage: "linear-gradient(rgba(245,245,240,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(245,245,240,.06) 1px,transparent 1px)",
//         backgroundSize: "80px 80px",
//         WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%,black 20%,transparent 100%)",
//         maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%,black 20%,transparent 100%)"
//       }} />
//       {/* Blob */}
//       <div className="absolute pointer-events-none" style={{ width:580, height:580, top:-120, right:-100, background:"radial-gradient(circle,rgba(232,69,10,.13) 0%,transparent 70%)", animation:"blobPulse 8s ease-in-out infinite" }} />

//       {/* Available badge */}
//       <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 text-[11px] tracking-[.1em] uppercase w-fit" style={{ background:"rgba(0,180,80,.1)", border:"1px solid rgba(0,180,80,.3)", color:"#00b450", animation:"fadeUp .8s .1s both", fontFamily:"var(--font-mono)" }}>
//         <span className="w-1.5 h-1.5 rounded-full" style={{ background:"#00b450", animation:"pulse 1.5s ease-in-out infinite" }} />
//         Available for Remote Work &amp; Contracts
//       </div>

//       <div className="text-[11px] tracking-[.2em] uppercase flex items-center gap-3 mb-6" style={{ color:"#e8450a", animation:"fadeUp .8s .2s both", fontFamily:"var(--font-mono)" }}>
//         <span className="block w-8 h-px bg-current" /> Senior Software Engineer
//       </div>

//       <h1 className="font-extrabold leading-none tracking-tight mb-6" style={{ fontSize:"clamp(3rem,8vw,7rem)", fontFamily:"var(--font-display)", animation:"fadeUp .9s .35s both" }}>
//         I Build Digital
//         <span className="block" style={{ WebkitTextStroke:"1.5px #f5f5f0", color:"transparent" }}>
//           Products That <span style={{ color:"#e8450a", WebkitTextStroke:"0" }}>Scale.</span>
//         </span>
//       </h1>

//       <p className="max-w-xl mb-10 leading-relaxed" style={{ fontSize:"clamp(.85rem,1.5vw,.98rem)", color:"#888880", animation:"fadeUp .9s .5s both", fontFamily:"var(--font-mono)" }}>
//         Turning complex business problems into clean, performant web applications. Specialising in React, Next.js &amp; Node.js for international clients.{" "}
//         <strong style={{ color:"#f5f5f0" }}>Remote-ready. Results-driven.</strong>
//       </p>

//       <div className="flex flex-wrap gap-4" style={{ animation:"fadeUp .9s .65s both" }}>
//         <a href="#projects" className="inline-flex items-center gap-2 font-bold text-xs tracking-widest uppercase px-8 py-3.5 transition-all hover:-translate-y-0.5"
//           style={{ background:"#e8450a", color:"#090909", fontFamily:"var(--font-mono)" }}>
//           <ArrowRight size={15} /> View My Work
//         </a>
//         <a href="#contact" className="inline-flex items-center gap-2 text-xs tracking-widest uppercase px-8 py-3.5 transition-all hover:-translate-y-0.5 hover:border-orange-500 hover:text-orange-500"
//           style={{ border:"1px solid rgba(245,245,240,.08)", color:"#f5f5f0", fontFamily:"var(--font-mono)" }}>
//           <MessageCircle size={15} /> Let&apos;s Talk
//         </a>
//         <a href="https://wa.me/2348100201257" target="_blank" rel="noreferrer"
//           className="inline-flex items-center gap-2 text-xs tracking-widest uppercase px-8 py-3.5 transition-all hover:-translate-y-0.5"
//           style={{ border:"1px solid rgba(0,180,80,.4)", color:"#00b450", fontFamily:"var(--font-mono)" }}>
//           <Smartphone size={15} /> WhatsApp
//         </a>
//       </div>

//       {/* Stats */}
//       <div className="absolute right-12 bottom-16 hidden md:flex flex-col gap-8 text-right" style={{ animation:"fadeUp .9s .8s both" }}>
//         {[["5+","Years Experience"],["25+","Projects Delivered"],["100%","Remote Ready"]].map(([n,l])=>(
//           <div key={l}>
//             <div className="text-4xl font-extrabold leading-none" style={{ color:"#e8450a", fontFamily:"var(--font-display)" }}>{n}</div>
//             <div className="text-[11px] tracking-widest uppercase mt-1" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>{l}</div>
//           </div>
//         ))}
//       </div>

//       {/* Scroll cue */}
//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 text-[10px] tracking-widest uppercase" style={{ color:"#888880", fontFamily:"var(--font-mono)", animation:"fadeUp 1s 1.2s both" }}>
//         Scroll
//         <div className="w-px h-14" style={{ background:"linear-gradient(to bottom,#e8450a,transparent)", animation:"dropLine 1.5s ease-in-out infinite" }} />
//       </div>
//     </section>
//   );
// }
