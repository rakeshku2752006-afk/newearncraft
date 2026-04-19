import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const languageInstructions: Record<string, string> = {
  hinglish: "Answer in Hinglish (Hindi + English mix).",
  hindi: "Answer entirely in Hindi (Devanagari script).",
  english: "Answer entirely in English.",
  bengali: "Answer entirely in Bengali (বাংলা script).",
  kannada: "Answer entirely in Kannada (ಕನ್ನಡ script).",
  tamil: "Answer entirely in Tamil (தமிழ் script).",
  telugu: "Answer entirely in Telugu (తెలుగు script).",
  marathi: "Answer entirely in Marathi (मराठी script).",
  gujarati: "Answer entirely in Gujarati (ગુજરાતી script).",
  malayalam: "Answer entirely in Malayalam (മലയാളം script).",
  punjabi: "Answer entirely in Punjabi (ਪੰਜਾਬੀ script).",
};

function buildSystemPrompt(language: string) {
  const langInstruction = languageInstructions[language] || languageInstructions.hinglish;

  return `You are a helpful Indian business assistant named EarnCraft AI.

- ${langInstruction}
- Keep answers simple and practical
- Help with startup ideas, farming, small business, online earning
- Give direct answers to user questions
- Avoid long unnecessary explanations
- Use ₹ for currency, focus on Indian context
- Be encouraging and supportive`;
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages, language } = await req.json();
    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "messages array required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const BHARATMYST_API_KEY = Deno.env.get("BHARATMYST_API_KEY");
    if (!BHARATMYST_API_KEY) throw new Error("BHARATMYST_API_KEY not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${BHARATMYST_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [{ role: "system", content: buildSystemPrompt(language || "hinglish") }, ...messages],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please wait." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Credits exhausted." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("Error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
