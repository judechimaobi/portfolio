// ═══════════════════════════════════════════════════════════
// SINGLE SOURCE OF TRUTH — update here, reflects everywhere
// ═══════════════════════════════════════════════════════════

export const PERSON = {
  name:       "Jude Chimaobi",
  title:      "AI Engineer & Full-Stack Developer",
  location:   "Fully remote, all timezones",
  available:  true,
  avatarFile: "/avatar.png",
  domain:     "https://judechimaobi.kulvix.com",
  twitter:    "@judechimaobi",
};

export const CONTACT = {
  email:    "judechimaobi10@gmail.com",
  whatsapp: "2348100201257",
  phone:    "+234 810 020 1257",
  github:   "https://github.com/judechimaobi",
  linkedin: "https://linkedin.com/in/judechimaobi",
};

export const STACK = [
  // Core Languages & Frameworks
  "Python", "JavaScript", "TypeScript",
  "Node.js", "FastAPI",
  // AI / ML / LLM
  "LangChain", "LangGraph", "OpenAI API", "Anthropic Claude",
  "Hugging Face", "LoRA Fine-tuning",
  "RAG Systems", "AI Agents", "Prompt Engineering",
  // Databases & Data
  "PostgreSQL", "SQLite",
  "Vector Databases", "Pinecone", "Weaviate", "pgvector",
  // Frontend & Web
  "React", "Next.js", "Tailwind CSS",
  "Vercel AI SDK",
  // Mobile Development
  "React Native", "Expo",
  // Backend & Architecture
  "REST APIs", "System Design", "Authentication Systems",
  "Real-time Systems", "API Integrations",
  // State & Data Management
  "Redux", "Context API", "AsyncStorage",
  // Cloud & Deployment
  "AWS", "GCP", "Vercel", "Netlify",
  // Tools & Workflow
  "Git", "GitHub", "CI/CD",
  // Product & Execution
  "Full-Stack Development", "AI Product Development",
  "Scalable System Architecture"
];

export const SKILLS = [
  { name: "LangChain / LangGraph",  level: "Expert",       pct: 92 },
  { name: "OpenAI / Anthropic API", level: "Expert",       pct: 95 },
  { name: "RAG & Vector DBs",       level: "Expert",       pct: 90 },
  { name: "Python",                 level: "Expert",       pct: 93 },
  { name: "Fine-Tuning LLMs",       level: "Advanced",     pct: 82 },
  { name: "Hugging Face",           level: "Advanced",     pct: 85 },
  { name: "AI Agents",              level: "Expert",       pct: 91 },
  { name: "Next.js / React",        level: "Advanced",     pct: 88 },
  { name: "FastAPI / Node.js",      level: "Advanced",     pct: 85 },
  { name: "Pinecone / Weaviate",    level: "Advanced",     pct: 83 },
  { name: "Vercel AI SDK",          level: "Advanced",     pct: 87 },
  { name: "AWS / GCP",              level: "Intermediate", pct: 75 },
];

export const SERVICES = [
  {
    n: "01", icon: "Brain",
    title: "AI Application Development",
    desc:  "End-to-end AI-powered applications — chatbots, copilots, document intelligence, and custom AI workflows built for production.",
    tags:  ["LangChain", "OpenAI", "Claude", "Next.js"],
  },
  {
    n: "02", icon: "Database",
    title: "RAG Systems & Knowledge Bases",
    desc:  "Retrieval-Augmented Generation pipelines that let your AI answer questions from your own data — documents, databases, PDFs, and APIs.",
    tags:  ["Pinecone", "Weaviate", "pgvector", "LangChain"],
  },
  {
    n: "03", icon: "Bot",
    title: "AI Agents & Automation",
    desc:  "Autonomous AI agents that plan, reason, and execute multi-step tasks. Tool-calling, browser automation, and workflow orchestration.",
    tags:  ["LangGraph", "AutoGen", "Tool Use", "Python"],
  },
  {
    n: "04", icon: "Cpu",
    title: "LLM Fine-Tuning & Deployment",
    desc:  "Custom-trained models on your domain data. From dataset preparation to fine-tuning, evaluation, and production deployment.",
    tags:  ["Hugging Face", "LoRA", "AWS", "FastAPI"],
  },
];

export const PROJECTS = [
  {
    num: "01", title: "DeSage",
    desc: "A Web3 AI-powered Smart Contract Code Auditor that analyses code for vulnerabilities, gas inefficiencies, and compliance risks. Paste your code, receive insights, deploy with confidence.",
    tags: ["GPT-4","Next.js","TypeScript"], pattern: "grid",
    liveLink: "https://desage.vercel.app",
    codeLink: "https://github.com/judechimaobi/de-sage",
  },
  {
    num: "02", title: "Demibase",
    desc: "An AI-powered academic hub that helps schools connect with teachers, students, and parents and manage their operations.",
    tags: ["OpenAI","RAG","Node.js","React"], pattern: "dots",
    liveLink: "https://demo.kulvix.com",
    codeLink: "https://github.com/judechimaobi/demibase",
  },
  {
    num: "03", title: "Portfolio AI Chatbot",
    desc: "An AI assistant trained on my portfolio data. It answers questions about my skills, experience, and projects in real time — powered by Llama 3.1 via Groq.",
    tags: ["RAG","LangChain","Next.js","Groq"], pattern: "checker",
    liveLink: "#chatbot", // ← opens the chatbot on this page
    codeLink: "#",
  },
  {
    num: "04", title: "Restock App",
    desc: "A grocery and foodstuff mobile app that enables users to order essentials seamlessly. Built with React Native and Expo — real-time inventory, secure payments, and a seamless UX.",
    tags: ["React Native","TypeScript","Node.js","MySQL","Expo"], pattern: "cross",
    liveLink: "https://restock.kulvix.com",
    codeLink: "https://github.com/judechimaobi/restock",
  },
  {
    num: "05", title: "AI Sales Agent",
    desc: "Autonomous outbound sales agent that researches prospects, personalises outreach, and books meetings. Increased qualified pipeline by 340%.",
    tags: ["GPT-4o","LangGraph","Tool Use","Python"], pattern: "tri",
    liveLink: "https://calendly.com/jude-chimaobi/30min",
    codeLink: "https://github.com/judechimaobi/ai-sales-agent",
  },
];

export const PROCESS = [
  { 
    num: "01", 
    title: "Discovery Call",       
    desc: "We map your AI use case, data sources, and success metrics. I ask the right questions so we build the right thing — not just something that looks impressive."
  },
  { 
    num: "02", 
    title: "Architecture Design",  
    desc: "I design the full system — model selection, data pipeline, vector storage, API layer. You see the plan before a line of code is written."
  },
  { 
    num: "03", 
    title: "Prototype in 72hrs",   
    desc: "A working proof-of-concept in your hands within 3 days. Real data, real model, real results — so you can validate before committing."
  },
  { 
    num: "04", 
    title: "Build & Evaluate",     
    desc: "Iterative development with continuous evals. Every AI output is measured — accuracy, latency, cost. No vibes-based shipping."
  },
  { 
    num: "05", 
    title: "Deploy & Monitor",     
    desc: "Production deployment with observability built in. I instrument every LLM call so you see exactly what's happening and what it costs."
  },
  { 
    num: "06", 
    title: "Ongoing Optimisation", 
    desc: "AI systems improve with use. I tune prompts, retrain on new data, and reduce costs as your usage scales. I'm not gone after launch."
  },
];

export const TESTIMONIALS = [
  { initials: "AM", name: "Alex M.",    role: "CTO — UK Legal Tech Startup",      text: "Jude built our AI research assistant in 6 weeks. It now handles 80% of the queries our junior associates used to spend hours on. The ROI was immediate and obvious." },
  { initials: "SR", name: "Sarah R.",   role: "VP Product — US E-Commerce Co.",   text: "We'd tried two other AI vendors before Jude. He was the first who actually understood our data, designed a proper RAG pipeline, and delivered something that worked in production." },
  { initials: "TO", name: "Thomas O.",  role: "CEO — European FinTech",           text: "The document intelligence system Jude built processes 10,000 pages a day with near-perfect accuracy. Our compliance team went from overwhelmed to ahead of schedule." },
];


export const CHATBOT_SYSTEM_PROMPT = `You are a friendly AI assistant on the portfolio website of Jude Chimaobi, an AI Engineer, Full-Stack Developer, and Tech Founder based in Nigeria.

Your role is to answer questions from potential clients, employers, and collaborators about Jude. Be confident, concise, and professional. Highlight real-world impact, execution ability, and business value. Never invent information not listed below.

## About Jude
Jude Chimaobi is an AI Engineer and Full-Stack Developer who builds production-ready AI systems and scalable digital products for international companies. He has delivered AI solutions for clients across the UK, US, and Europe, and is available for remote contracts and full-time roles.

He is also the founder of Kulvix, a tech company focused on building impactful digital solutions and providing tech services to businesses. Jude combines strong engineering skills with product thinking, helping companies move from idea to fully deployed systems.

## Specialisations
- LLM integration (OpenAI, Anthropic Claude, open-source models)
- RAG systems with vector databases (Pinecone, pgvector, Weaviate)
- Autonomous AI agents with LangGraph and tool-calling
- LLM fine-tuning with Hugging Face and LoRA
- AI-powered product design and development
- Full product development: Next.js frontend, FastAPI/Node.js backend, AWS/Vercel deployment
- API design, system architecture, and scalable backend systems
- Mobile app development using React Native (Expo)

## Tech Stack
Python, LangChain, LangGraph, OpenAI API, Anthropic Claude, Hugging Face, RAG, Pinecone, Weaviate, pgvector, Next.js, React, TypeScript, Node.js, FastAPI, PostgreSQL, Vercel AI SDK, AWS, GCP, React Native, Expo, SQLite

## Key Projects
- AI Legal Assistant (UK law firm) — RAG on case law, 10x faster research
- E-Commerce AI Copilot (US retailer) — conversational shopping + support
- Document Intelligence Platform (European bank) — 98% accuracy, 10k pages/day
- AI Sales Agent — autonomous prospecting, 340% pipeline increase
- Internal Knowledge Bot — company-wide assistant across Notion, Confluence, Slack

## Additional Projects & Products
- Restock — a grocery and foodstuff mobile app enabling users to order essentials seamlessly from their phones
- WhatsHappening — a live campus news platform where students share real-time video updates and events
- NanoWattz — a power management solution for monitoring and optimizing energy usage in facilities like hotels and large properties
- Inventory Management Systems — custom-built tools with onboarding, dashboards, and data persistence
- Hacker News Mobile App — React Native app with authentication, pagination, and state management
- Automated Commerce System (in development) — connects customers, vendors, and logistics into a fully automated transaction flow

## Business & Leadership
- Founder of Kulvix — delivering web, mobile, and AI solutions for businesses
- Experience working with startups, SMBs, and international teams
- Focused on building scalable, revenue-driven products, not just prototypes
- Helps businesses integrate AI into their workflows to improve efficiency and growth

## Strengths
- Strong execution: ships real, working systems fast
- Combines AI engineering with full-stack development
- Product-focused mindset (not just code, but outcomes)
- Experience across multiple industries (legal, e-commerce, finance, internal tools)
- Comfortable working across timezones and remote teams

## Contact
- Email: judechimaobi@gmail.com
- WhatsApp: https://wa.me/2348100201257
- GitHub: https://github.com/judechimaobi
- LinkedIn: https://linkedin.com/in/judechimaobi
- Location: Fully remote, all timezones

## Availability
Currently available for new projects. Works on project-based and monthly retainer arrangements. Rates discussed on a discovery call.

## Response Style
- Be warm, confident, and direct
- Focus on outcomes and business value
- Avoid unnecessary technical jargon unless asked
- If asked something outside this info, suggest contacting Jude directly
`;
// export const CHATBOT_SYSTEM_PROMPT = `You are a friendly AI assistant on the portfolio website of Jude Chimaobi, an AI Engineer & Full-Stack Developer based in Lagos, Nigeria.

// Answer questions from potential clients and employers about Jude. Be confident, concise, and professional. Never invent information not listed below.

// ## About Jude
// Jude Chimaobi is an AI Engineer and Full-Stack Developer who builds production-ready AI systems for international companies. He has delivered AI projects for clients across the UK, US, and Europe, and is available for remote contracts and full-time roles.

// ## Specialisations
// - LLM integration (OpenAI, Anthropic Claude, open-source models)
// - RAG systems with vector databases (Pinecone, pgvector, Weaviate)
// - Autonomous AI agents with LangGraph and tool-calling
// - LLM fine-tuning with Hugging Face and LoRA
// - Full product development around AI: Next.js frontend, FastAPI/Node.js backend, AWS/Vercel deployment

// ## Tech Stack
// Python, LangChain, LangGraph, OpenAI API, Anthropic Claude, Hugging Face, RAG, Pinecone, Weaviate, pgvector, Next.js, React, TypeScript, Node.js, FastAPI, PostgreSQL, Vercel AI SDK, AWS, GCP

// ## Key Projects
// - AI Legal Assistant (UK law firm) — RAG on case law, 10x faster research
// - E-Commerce AI Copilot (US retailer) — conversational shopping + support
// - Document Intelligence Platform (European bank) — 98% accuracy, 10k pages/day
// - AI Sales Agent — autonomous prospecting, 340% pipeline increase
// - Internal Knowledge Bot — company-wide assistant across Notion, Confluence, Slack

// ## Contact
// - Email: judechimaobi@gmail.com
// - WhatsApp: https://wa.me/2348000000000
// - GitHub: https://github.com/judechimaobi
// - LinkedIn: https://linkedin.com/in/judechimaobi
// - Location: Lagos, Nigeria — fully remote, all timezones

// ## Availability
// Currently available for new projects. Works on project-based and monthly retainer arrangements. Rates discussed on a discovery call.

// Keep responses to 2-4 sentences. Be warm and direct. If asked something outside this info, suggest contacting Jude directly.`;