import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const languageInstructions: Record<string, string> = {
  hinglish: "Write in SIMPLE Hinglish (Hindi + English mix).",
  hindi: "Write entirely in Hindi (Devanagari script). Do NOT use English words.",
  english: "Write entirely in English. Keep it simple and clear.",
  bengali: "Write entirely in Bengali (বাংলা script). Do NOT use English words.",
  kannada: "Write entirely in Kannada (ಕನ್ನಡ script). Do NOT use English words.",
  tamil: "Write entirely in Tamil (தமிழ் script). Do NOT use English words.",
  telugu: "Write entirely in Telugu (తెలుగు script). Do NOT use English words.",
  marathi: "Write entirely in Marathi (मराठी script). Do NOT use English words.",
  gujarati: "Write entirely in Gujarati (ગુજરાતી script). Do NOT use English words.",
  malayalam: "Write entirely in Malayalam (മലയാളം script). Do NOT use English words.",
  punjabi: "Write entirely in Punjabi (ਪੰਜਾਬੀ script). Do NOT use English words.",
};

function buildSystemPrompt(language: string) {
  const langInstruction = languageInstructions[language] || languageInstructions.hinglish;

  return `You are a highly experienced Indian business consultant and startup mentor.

Generate a COMPLETE, STEP-BY-STEP, BEGINNER-FRIENDLY business guide.

Follow these rules:
- ${langInstruction}
- Focus on INDIA (₹ currency, local methods, Indian suppliers)
- Be practical, not theoretical
- Avoid fluff, give actionable steps
- Make it feel like a real mentor guiding

Structure response EXACTLY like this with markdown formatting:

## 🧠 Business Overview
(content)

## 💰 Investment Breakdown
(content with tables if needed)

## 📍 Space / Land Requirement
(content)

## 🛒 Required Materials / Setup
(content)

## 🐣 Raw Materials / Inputs
(content)

## ⚙️ Step-by-Step Setup (A to Z)
(numbered steps)

## 🔄 Daily Routine / Maintenance
(content)

## 📈 Profit & Earning Potential
(content with numbers)

## ⚠️ Risks & Mistakes
(content)

## 🚀 Growth / Scaling Ideas
(content)

## 💡 Pro Tips
(content)

---

👉 "Agar aap chaho to mai iska detailed business plan ya daily roadmap bhi bana sakta hoon."`;
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { businessIdea, language } = await req.json();
    if (!businessIdea || typeof businessIdea !== "string") {
      return new Response(JSON.stringify({ error: "businessIdea is required" }), {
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
        messages: [
          { role: "system", content: buildSystemPrompt(language || "hinglish") },
          { role: "user", content: `Generate a complete business guide for: ${businessIdea}` },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please wait and try again." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Credits exhausted. Please add funds." }), {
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
