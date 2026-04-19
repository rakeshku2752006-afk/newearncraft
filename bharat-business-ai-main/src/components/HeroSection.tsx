import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import LanguageSelector, { Language } from "@/components/LanguageSelector";

interface HeroSectionProps {
  onGenerate: (idea: string) => void;
  isLoading: boolean;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const HeroSection = ({ onGenerate, isLoading, language, onLanguageChange }: HeroSectionProps) => {
  const [idea, setIdea] = useState("");

  const handleSubmit = () => {
    if (idea.trim()) onGenerate(idea.trim());
  };

  return (
    <section className="gradient-hero relative overflow-hidden py-20 px-4 min-h-[70vh] flex items-center">
      <div className="gradient-glow absolute inset-0 pointer-events-none" />
      <div className="container relative z-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6 animate-fade-in-up">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm text-primary font-medium">AI-Powered Business Guide</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in-up leading-tight">
          Apna Business Start Karo{" "}
          <span className="text-gradient">Aaj 🚀</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in-up">
          Zero knowledge se business sikho, step-by-step
        </p>

        <div className="flex justify-center mb-6 animate-fade-in-up">
          <LanguageSelector value={language} onChange={onLanguageChange} />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto animate-fade-in-up">
          <input
            type="text"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Kis business ke bare me janna chahte ho? (e.g., Fish Farming)"
            className="flex-1 px-5 py-4 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-base"
          />
          <Button
            variant="hero"
            size="lg"
            onClick={handleSubmit}
            disabled={isLoading || !idea.trim()}
            className="px-8 py-4 h-auto text-base"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
            {isLoading ? "Generating..." : "Generate Full Guide"}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
