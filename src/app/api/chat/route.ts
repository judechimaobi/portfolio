import { CHATBOT_SYSTEM_PROMPT } from "@/lib/config";

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type":  "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY ?? ""}`,
      },
      body: JSON.stringify({
        model:       "llama-3.1-8b-instant", // free, very fast
        max_tokens:  400,
        temperature: 0.7,
        messages: [
          { role: "system", content: CHATBOT_SYSTEM_PROMPT },
          ...messages.map((m: { role: string; content: string }) => ({
            role:    m.role,
            content: m.content,
          })),
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Groq error:", data);
      return new Response(
        JSON.stringify({ error: data?.error?.message ?? "API error" }),
        { status: 500 }
      );
    }

    const text = data.choices?.[0]?.message?.content ?? "Sorry, I couldn't get a response.";
    return new Response(JSON.stringify({ reply: text }), {
      headers: { "Content-Type": "application/json" },
    });

  } catch (err) {
    console.error("Chat route error:", err);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500 }
    );
  }
}




// import { CHATBOT_SYSTEM_PROMPT } from "@/lib/config";

// export const runtime = "edge";

// export async function POST(req: Request) {
//   try {
//     const { messages } = await req.json();

//     const response = await fetch("https://api.anthropic.com/v1/messages", {
//       method: "POST",
//       headers: {
//         "Content-Type":      "application/json",
//         "x-api-key":         process.env.ANTHROPIC_API_KEY ?? "",
//         "anthropic-version": "2023-06-01",
//       },
//       body: JSON.stringify({
//         model:      "claude-3-5-haiku-20241022",
//         max_tokens: 400,
//         system:     CHATBOT_SYSTEM_PROMPT,
//         messages:   messages
//           .filter((m: { role: string; content: string }) => m.role !== "assistant" || messages.indexOf(m) > 0)
//           .map((m: { role: string; content: string }) => ({
//             role:    m.role,
//             content: m.content,
//           })),
//       }),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       console.error("Anthropic error:", data);
//       return new Response(
//         JSON.stringify({ error: data?.error?.message ?? "API error" }),
//         { status: 500 }
//       );
//     }

//     const text = data.content?.[0]?.text ?? "Sorry, I couldn't get a response.";
//     return new Response(JSON.stringify({ reply: text }), {
//       headers: { "Content-Type": "application/json" },
//     });

//   } catch (err) {
//     console.error("Chat route error:", err);
//     return new Response(
//       JSON.stringify({ error: "Internal server error" }),
//       { status: 500 }
//     );
//   }
// }






