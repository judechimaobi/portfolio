import Cursor          from "@/components/Cursor";
import Navbar          from "@/components/Navbar";
import FloatingCTA     from "@/components/FloatingCTA";
import Hero            from "@/components/Hero";
import Marquee         from "@/components/Marquee";
import About           from "@/components/About";
import SkillsSection   from "@/components/SkillsSection";
import Services        from "@/components/Services";
import ProjectsSection from "@/components/ProjectsSection";
import ProcessSection  from "@/components/ProcessSection";
import Testimonials    from "@/components/Testimonials";
import Contact         from "@/components/Contact";
import Chatbot         from "@/components/Chatbot";
import { PERSON, CONTACT } from "@/lib/config";

export default function Page() {
  return (
    <>
      <Cursor />
      <Navbar />
      <FloatingCTA />
      <Chatbot />
      <main>
        <Hero />
        <Marquee />
        <About />
        <SkillsSection />
        <Services />
        <ProjectsSection />
        <ProcessSection />
        <Testimonials />
        <Contact />
      </main>
      <footer className="flex items-center justify-between flex-wrap gap-6 px-6 md:px-12 pt-10 pb-20" style={{ borderTop:"1px solid rgba(245,245,240,.08)" }}>
        <div className="text-xs" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>
          <div><strong style={{ color:"#f5f5f0" }}>{PERSON.name}</strong> — {PERSON.title}</div>
          <div className="mt-1">{PERSON.location} · Available globally</div>
          <div className="mt-1 text-[11px]">© {new Date().getFullYear()} {PERSON.name}. All rights reserved.</div>
        </div>
        <div className="flex gap-8">
          {[["#hero","Home"],["#about","About"],["#projects","Work"],["#contact","Contact"]].map(([h,l]) => (
            <a key={h} href={h} className="text-[11px] tracking-widest uppercase transition-colors hover:text-orange-500" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>{l}</a>
          ))}
        </div>
      </footer>
    </>
  );
}