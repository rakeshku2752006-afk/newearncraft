import { useState, useRef } from "react";
import HeroSection from "@/components/HeroSection";
import ResultSection from "@/components/ResultSection";
import ActionButtons from "@/components/ActionButtons";
import FeaturesSection from "@/components/FeaturesSection";
import ChatBot from "@/components/ChatBot";
import Footer from "@/components/Footer";
import { Language } from "@/components/LanguageSelector";

const GUIDE_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-guide`;

const Index = () => {
  const [guideContent, setGuideContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [language, setLanguage] = useState<Language>("hinglish");
  const resultRef = useRef<HTMLDivElement>(null);

  const generateGuide = async (idea: string) => {
    setIsLoading(true);
    setIsStreaming(true);
    setGuideContent("");

    try {
      const resp = await fetch(GUIDE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ businessIdea: idea, language }),
      });

      if (!resp.ok || !resp.body) {
        const err = await resp.json().catch(() => ({ error: "Unknown error" }));
        throw new Error(err.error || "Failed to generate guide");
      }

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 300);

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let full = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let nlIdx: number;
        while ((nlIdx = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, nlIdx);
          buffer = buffer.slice(nlIdx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const json = line.slice(6).trim();
          if (json === "[DONE]") break;
          try {
            const parsed = JSON.parse(json);
            const c = parsed.choices?.[0]?.delta?.content;
            if (c) {
              full += c;
              setGuideContent(full);
            }
          } catch {}
        }
      }
    } catch (e) {
      console.error(e);
      setGuideContent("❌ Error: " + (e instanceof Error ? e.message : "Something went wrong"));
    }

    setIsLoading(false);
    setIsStreaming(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setGuideContent("");
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onGenerate={generateGuide} isLoading={isLoading} language={language} onLanguageChange={setLanguage} />

      <div ref={resultRef}>
        <ResultSection content={guideContent} isStreaming={isStreaming} />
      </div>

      {guideContent && !isStreaming && (
        <ActionButtons content={guideContent} onGenerateMore={scrollToTop} />
      )}

      <FeaturesSection />
      <Footer />
      <ChatBot language={language} />
    </div>
  );
};

export default Index;
