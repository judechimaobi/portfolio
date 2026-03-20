import type { Metadata } from "next";
import { Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PERSON, CONTACT, STACK } from "@/lib/config";

const syne = Syne({ subsets:["latin"], weight:["700","800"], variable:"--font-display" });
const mono = JetBrains_Mono({ subsets:["latin"], weight:["400","500","700"], variable:"--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(PERSON.domain),
  title: { default:`${PERSON.name} — ${PERSON.title}`, template:`%s | ${PERSON.name}` },
  description: `${PERSON.title} based in ${PERSON.location}. I build production-ready AI systems — LLMs, RAG pipelines, AI agents, and full-stack products — for international companies.`,
  keywords: ["AI Engineer","LLM Developer","LangChain Developer","RAG Systems","AI Agent Developer","OpenAI Developer","Full-Stack AI","Remote AI Engineer","Hire AI Engineer","Next.js Developer"],
  authors: [{ name:PERSON.name, url:PERSON.domain }],
  creator: PERSON.name,
  alternates: { canonical:PERSON.domain },
  robots: { index:true, follow:true, googleBot:{ index:true, follow:true, "max-image-preview":"large", "max-snippet":-1 } },
  openGraph: {
    type:"website", locale:"en_US", url:PERSON.domain, siteName:PERSON.name,
    title:`${PERSON.name} — ${PERSON.title}`,
    description:`I build production-ready AI systems — LLMs, RAG pipelines, AI agents, and full-stack products for international companies.`,
    images:[{ url:"/og-image.png", width:1200, height:630, alt:`${PERSON.name} — ${PERSON.title}` }],
  },
  twitter: {
    card:"summary_large_image", creator:PERSON.twitter,
    title:`${PERSON.name} — ${PERSON.title}`,
    description:`I build production-ready AI systems for international companies.`,
    images:["/og-image.png"],
  },
  icons: {
    icon:[{ url:"/favicon.ico" },{ url:"/icon-16.png", sizes:"16x16", type:"image/png" },{ url:"/icon-32.png", sizes:"32x32", type:"image/png" }],
    apple:[{ url:"/apple-touch-icon.png", sizes:"180x180" }],
  },
  other: { "theme-color":"#090909" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context":"https://schema.org",
          "@type":"Person",
          name: PERSON.name,
          url: PERSON.domain,
          jobTitle: PERSON.title,
          description:`${PERSON.title} based in ${PERSON.location}. Builds production AI systems for international companies.`,
          address:{ "@type":"PostalAddress", addressLocality:"Lagos", addressCountry:"NG" },
          email: CONTACT.email,
          sameAs:[ CONTACT.github, CONTACT.linkedin ],
          knowsAbout: STACK,
        })}}/>
      </head>
      <body className={`${syne.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}


// import type { Metadata } from "next";
// import { Syne, JetBrains_Mono } from "next/font/google";
// import "./globals.css";

// const syne = Syne({
//   subsets: ["latin"],
//   weight: ["700", "800"],
//   variable: "--font-display",
// });
// const mono = JetBrains_Mono({
//   subsets: ["latin"],
//   weight: ["400", "500", "700"],
//   variable: "--font-mono",
// });

// const BASE_URL = "https://judechimaobi.com"; // ← update to your real domain

// export const metadata: Metadata = {
//   // ── Core ──────────────────────────────────────────────────
//   metadataBase: new URL(BASE_URL),
//   title: {
//     default: "Jude Chimaobi — Full-Stack Developer",
//     template: "%s | Jude Chimaobi",
//   },
//   description:
//     "Full-Stack Developer based in Lagos, Nigeria. I build scalable web applications with React, Next.js & Node.js for international companies. Available for remote work.",
//   keywords: [
//     "Full-Stack Developer",
//     "Next.js Developer",
//     "React Developer",
//     "Node.js Developer",
//     "Remote Developer Nigeria",
//     "Hire Full-Stack Developer",
//     "Web Application Development",
//     "JavaScript Developer",
//     "TypeScript Developer",
//     "Freelance Developer",
//   ],
//   authors: [{ name: "Jude Chimaobi", url: BASE_URL }],
//   creator: "Jude Chimaobi",
//   category: "technology",

//   // ── Canonical ─────────────────────────────────────────────
//   alternates: {
//     canonical: BASE_URL,
//   },

//   // ── Robots ────────────────────────────────────────────────
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-video-preview": -1,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//     },
//   },

//   // ── Open Graph (Facebook, LinkedIn, WhatsApp, Slack…) ─────
//   openGraph: {
//     type: "website",
//     locale: "en_US",
//     url: BASE_URL,
//     siteName: "Jude Chimaobi",
//     title: "Jude Chimaobi — Full-Stack Developer",
//     description:
//       "I build scalable web applications with React, Next.js & Node.js for international companies. Available for remote work.",
//     images: [
//       {
//         url: "/og-image.png", // ← add public/og-image.png (1200×630px)
//         width: 1200,
//         height: 630,
//         alt: "Jude Chimaobi — Full-Stack Developer",
//         type: "image/png",
//       },
//     ],
//   },

//   // ── Twitter / X ───────────────────────────────────────────
//   twitter: {
//     card: "summary_large_image",
//     title: "Jude Chimaobi — Full-Stack Developer",
//     description:
//       "I build scalable web applications with React, Next.js & Node.js for international companies. Available for remote work.",
//     images: ["/og-image.png"],
//     creator: "@judechimaobi", // ← update to your real Twitter handle
//   },

//   // ── Icons ─────────────────────────────────────────────────
//   icons: {
//     icon: [
//       { url: "/favicon.ico" },
//       { url: "/icon-16.png",  sizes: "16x16",  type: "image/png" },
//       { url: "/icon-32.png",  sizes: "32x32",  type: "image/png" },
//     ],
//     apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
//     other: [{ rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#e8450a" }],
//   },

//   // ── Theme colour (browser chrome on mobile) ───────────────
//   other: {
//     "msapplication-TileColor": "#090909",
//     "theme-color":             "#090909",
//   },
// };

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <head>
//         {/* JSON-LD structured data — helps Google show rich results */}
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify({
//               "@context": "https://schema.org",
//               "@type": "Person",
//               name: "Jude Chimaobi",
//               url: BASE_URL,
//               jobTitle: "Full-Stack Developer",
//               description:
//                 "Full-Stack Developer based in Lagos, Nigeria. I build scalable web applications with React, Next.js & Node.js for international companies.",
//               address: {
//                 "@type": "PostalAddress",
//                 addressLocality: "Lagos",
//                 addressCountry: "NG",
//               },
//               sameAs: [
//                 "https://github.com/judechimaobi",       // ← update
//                 "https://linkedin.com/in/judechimaobi",  // ← update
//                 "https://twitter.com/judechimaobi",      // ← update
//               ],
//               knowsAbout: [
//                 "React", "Next.js", "TypeScript", "Node.js",
//                 "PostgreSQL", "MongoDB", "REST APIs", "GraphQL",
//               ],
//               offers: {
//                 "@type": "Offer",
//                 description: "Full-Stack Web Development services",
//                 areaServed: "Worldwide",
//                 availability: "https://schema.org/InStock",
//               },
//             }),
//           }}
//         />
//       </head>
//       <body className={`${syne.variable} ${mono.variable}`}>{children}</body>
//     </html>
//   );
// }