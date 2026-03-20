"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { PERSON, CONTACT } from "@/lib/config";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED = [
  "What does Jude specialise in?",
  "What AI projects has he built?",
  "Is he available for hire?",
  "How do I contact him?",
];

const THINKING_STEPS = [
  "Thinking...",
  "Checking Jude's project history...",
  "Reviewing skills & experience...",
  "Putting together a response...",
];

export default function Chatbot() {
  const [open,        setOpen]        = useState(false);
  const [messages,    setMessages]    = useState<Message[]>([
    { role: "assistant", content: `Hi! I'm an AI assistant that knows everything about ${PERSON.name}. Ask me about his skills, projects, availability, or how to get in touch. 👋` },
  ]);
  const [input,       setInput]       = useState("");
  const [loading,     setLoading]     = useState(false);
  const [thinkStep,   setThinkStep]   = useState(0);
  const [typingText,  setTypingText]  = useState("");
  const [isTyping,    setIsTyping]    = useState(false);

  const bottomRef  = useRef<HTMLDivElement>(null);
  const inputRef   = useRef<HTMLInputElement>(null);
  const thinkTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const typeTimer  = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Scroll to bottom whenever messages or typing text changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typingText, loading]);

  // Focus input when chat opens
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 120);
  }, [open]);

  // Listen for open-chatbot event fired from ProjectsSection
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-chatbot", handler);
    return () => window.removeEventListener("open-chatbot", handler);
  }, []);

  // Cycle through thinking steps while loading
  useEffect(() => {
    if (loading) {
      setThinkStep(0);
      thinkTimer.current = setInterval(() => {
        setThinkStep(s => (s + 1) % THINKING_STEPS.length);
      }, 1800);
    } else {
      if (thinkTimer.current) clearInterval(thinkTimer.current);
    }
    return () => { if (thinkTimer.current) clearInterval(thinkTimer.current); };
  }, [loading]);

  // Type out a string character by character
  const typeOut = useCallback((text: string, onDone: () => void) => {
    setIsTyping(true);
    setTypingText("");
    let i = 0;

    const tick = () => {
      if (i < text.length) {
        // Vary speed slightly so it feels natural
        const delay = text[i] === "." || text[i] === "!" || text[i] === "?" ? 60 : 18;
        setTypingText(text.slice(0, i + 1));
        i++;
        typeTimer.current = setTimeout(tick, delay);
      } else {
        setIsTyping(false);
        onDone();
      }
    };
    tick();
  }, []);

  // Cleanup on unmount
  useEffect(() => () => {
    if (thinkTimer.current) clearInterval(thinkTimer.current);
    if (typeTimer.current)  clearTimeout(typeTimer.current);
  }, []);

  async function send(text: string) {
    if (!text.trim() || loading || isTyping) return;

    const userMsg: Message = { role: "user", content: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ messages: [...messages, userMsg] }),
      });
      const data = await res.json();
      const reply = data.reply ?? "Sorry, something went wrong.";

      setLoading(false);

      // Type out the response
      typeOut(reply, () => {
        setTypingText("");
        setMessages(prev => [...prev, { role: "assistant", content: reply }]);
      });

    } catch {
      setLoading(false);
      setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I'm having trouble connecting. Please try again." }]);
    }
  }

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-8 left-8 z-[700] flex items-center gap-2 px-4 py-3 font-bold text-xs tracking-widest uppercase transition-all hover:scale-105 active:scale-95"
        style={{ background: "#e8450a", color: "#090909", fontFamily: "var(--font-mono)", boxShadow: "0 4px 24px rgba(232,69,10,.5)" }}
      >
        {open ? <><X size={15}/> Close</> : <><Bot size={15}/> Ask AI about me</>}
      </button>

      {/* Chat window */}
      {open && (
        <div
          className="fixed bottom-24 left-8 z-[700] flex flex-col"
          style={{ width:"min(420px, calc(100vw - 2rem))", height:520, background:"#111", border:"1px solid rgba(245,245,240,.1)", boxShadow:"0 24px 60px rgba(0,0,0,.8)" }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b flex-shrink-0" style={{ borderColor:"rgba(245,245,240,.08)", background:"#090909" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background:"#e8450a" }}>
              <Bot size={16} color="#090909"/>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold" style={{ fontFamily:"var(--font-display)" }}>Ask about {PERSON.name}</div>
              <div className="text-[11px] flex items-center gap-1.5" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>
                <span className="w-1.5 h-1.5 rounded-full inline-block flex-shrink-0" style={{ background:"#00b450" }}/>
                Powered by Llama 3.1 via Groq
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4" style={{ scrollbarWidth:"thin", scrollbarColor:"#e8450a transparent" }}>

            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <Avatar role={m.role}/>
                <Bubble role={m.role}>{m.content}</Bubble>
              </div>
            ))}

            {/* Typing animation — live typewriter text */}
            {isTyping && typingText && (
              <div className="flex gap-2.5">
                <Avatar role="assistant"/>
                <Bubble role="assistant">
                  {typingText}
                  <span className="inline-block w-0.5 h-3.5 ml-0.5 align-middle animate-pulse" style={{ background:"#e8450a" }}/>
                </Bubble>
              </div>
            )}

            {/* Skeleton / thinking loader */}
            {loading && (
              <div className="flex gap-2.5">
                <Avatar role="assistant"/>
                <div className="flex flex-col gap-2 flex-1 max-w-[80%]">
                  {/* Thinking status */}
                  <div className="flex items-center gap-2 px-3 py-2" style={{ background:"rgba(245,245,240,.05)", border:"1px solid rgba(245,245,240,.08)" }}>
                    <span className="flex gap-1">
                      {[0,1,2].map(i => (
                        <span key={i} className="w-1.5 h-1.5 rounded-full" style={{ background:"#e8450a", animation:`bounce 1.2s ease-in-out ${i*0.2}s infinite` }}/>
                      ))}
                    </span>
                    <span className="text-[11px] transition-all duration-500" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>
                      {THINKING_STEPS[thinkStep]}
                    </span>
                  </div>
                  {/* Skeleton lines */}
                  <div className="space-y-2 px-3 py-3" style={{ background:"rgba(245,245,240,.04)", border:"1px solid rgba(245,245,240,.06)" }}>
                    <SkeletonLine width="90%"/>
                    <SkeletonLine width="75%"/>
                    <SkeletonLine width="60%"/>
                  </div>
                </div>
              </div>
            )}

            {/* Suggested questions */}
            {messages.length === 1 && !loading && !isTyping && (
              <div className="flex flex-col gap-2 pt-2">
                <p className="text-[11px] uppercase tracking-widest" style={{ color:"#888880", fontFamily:"var(--font-mono)" }}>Try asking</p>
                {SUGGESTED.map(q => (
                  <button key={q} onClick={() => send(q)}
                    className="text-left text-xs px-3 py-2 transition-colors hover:border-orange-500 hover:text-orange-400"
                    style={{ border:"1px solid rgba(245,245,240,.08)", color:"#888880", fontFamily:"var(--font-mono)", background:"transparent" }}>
                    {q}
                  </button>
                ))}
              </div>
            )}

            <div ref={bottomRef}/>
          </div>

          {/* Input */}
          <div className="px-3 py-3 border-t flex-shrink-0" style={{ borderColor:"rgba(245,245,240,.08)", background:"#090909" }}>
            <form onSubmit={e => { e.preventDefault(); send(input); }} className="flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask anything about Jude..."
                disabled={loading || isTyping}
                className="flex-1 px-3 py-2 text-sm outline-none"
                style={{ background:"rgba(245,245,240,.05)", border:"1px solid rgba(245,245,240,.1)", color:"#f5f5f0", fontFamily:"var(--font-mono)", fontSize:13 }}
              />
              <button type="submit" disabled={loading || isTyping || !input.trim()}
                className="px-3 py-2 flex items-center justify-center transition-opacity"
                style={{ background:"#e8450a", color:"#090909", opacity:(!input.trim() || loading || isTyping) ? 0.4 : 1 }}>
                <Send size={15}/>
              </button>
            </form>
            <p className="mt-2 text-center text-[10px]" style={{ color:"rgba(136,136,128,.45)", fontFamily:"var(--font-mono)" }}>
              Llama 3.1 · <a href={`mailto:${CONTACT.email}`} style={{ color:"#e8450a" }}>Email Jude directly</a>
            </p>
          </div>
        </div>
      )}

      {/* Bounce keyframe injected inline */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-5px); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }
      `}</style>
    </>
  );
}

/* ── Small sub-components ── */

function Avatar({ role }: { role: "user" | "assistant" }) {
  return (
    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
      style={{ background: role === "assistant" ? "#e8450a" : "rgba(245,245,240,.1)" }}>
      {role === "assistant"
        ? <Bot  size={13} color="#090909"/>
        : <User size={13} color="#f5f5f0"/>
      }
    </div>
  );
}

function Bubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  return (
    <div className="px-3 py-2.5 text-sm leading-relaxed max-w-[80%]"
      style={{
        background: role === "assistant" ? "rgba(245,245,240,.05)" : "rgba(232,69,10,.15)",
        border:     `1px solid ${role === "assistant" ? "rgba(245,245,240,.08)" : "rgba(232,69,10,.3)"}`,
        color:      "#f5f5f0",
        fontFamily: "var(--font-mono)",
        fontSize:   13,
      }}>
      {children}
    </div>
  );
}

function SkeletonLine({ width }: { width: string }) {
  return (
    <div style={{
      height: 10,
      width,
      borderRadius: 2,
      background: "linear-gradient(90deg, rgba(245,245,240,.06) 25%, rgba(245,245,240,.12) 50%, rgba(245,245,240,.06) 75%)",
      backgroundSize: "200% 100%",
      animation: "shimmer 1.5s ease-in-out infinite",
    }}/>
  );
}