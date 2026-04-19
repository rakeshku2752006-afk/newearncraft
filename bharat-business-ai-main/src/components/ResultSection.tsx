import ReactMarkdown from "react-markdown";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ResultSectionProps {
  content: string;
  isStreaming: boolean;
}

const sectionConfig = [
  { emoji: "🧠", title: "Business Overview" },
  { emoji: "💰", title: "Investment Breakdown" },
  { emoji: "📍", title: "Space / Land Requirement" },
  { emoji: "🛒", title: "Required Materials / Setup" },
  { emoji: "🐣", title: "Raw Materials / Inputs" },
  { emoji: "⚙️", title: "Step-by-Step Setup (A to Z)" },
  { emoji: "🔄", title: "Daily Routine / Maintenance" },
  { emoji: "📈", title: "Profit & Earning Potential" },
  { emoji: "⚠️", title: "Risks & Mistakes" },
  { emoji: "🚀", title: "Growth / Scaling Ideas" },
  { emoji: "💡", title: "Pro Tips" },
];

function parseSections(content: string) {
  const sections: { title: string; emoji: string; content: string }[] = [];
  const lines = content.split("\n");
  let currentSection: { title: string; emoji: string; lines: string[] } | null = null;

  for (const line of lines) {
    const headerMatch = line.match(/^##\s+(.+)/);
    if (headerMatch) {
      if (currentSection) {
        sections.push({ ...currentSection, content: currentSection.lines.join("\n").trim() });
      }
      const headerText = headerMatch[1];
      const config = sectionConfig.find((s) => headerText.includes(s.title));
      currentSection = {
        title: config?.title || headerText,
        emoji: config?.emoji || "📌",
        lines: [],
      };
    } else if (currentSection) {
      currentSection.lines.push(line);
    }
  }
  if (currentSection) {
    sections.push({ ...currentSection, content: currentSection.lines.join("\n").trim() });
  }
  return sections;
}

const ResultSection = ({ content, isStreaming }: ResultSectionProps) => {
  if (!content) return null;

  const sections = parseSections(content);

  if (sections.length === 0) {
    return (
      <section className="container py-12 px-4 max-w-3xl mx-auto">
        <div className="gradient-card rounded-xl border border-border p-6 shadow-card">
          <div className="prose prose-invert prose-sm max-w-none">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
          {isStreaming && <span className="inline-block w-2 h-5 bg-primary animate-pulse ml-1" />}
        </div>
      </section>
    );
  }

  return (
    <section className="container py-12 px-4 max-w-3xl mx-auto">
      <Accordion type="multiple" defaultValue={sections.map((_, i) => `section-${i}`)} className="space-y-3">
        {sections.map((section, i) => (
          <AccordionItem
            key={i}
            value={`section-${i}`}
            className="gradient-card rounded-xl border border-border shadow-card overflow-hidden"
          >
            <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-muted/30 transition-colors">
              <span className="flex items-center gap-3 text-left">
                <span className="text-2xl">{section.emoji}</span>
                <span className="font-semibold text-foreground">{section.title}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-5 pb-5">
              <div className="prose prose-invert prose-sm max-w-none">
                <ReactMarkdown>{section.content}</ReactMarkdown>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {isStreaming && (
        <div className="text-center mt-4">
          <span className="inline-block w-2 h-5 bg-primary animate-pulse" />
          <span className="text-sm text-muted-foreground ml-2">Generating...</span>
        </div>
      )}
    </section>
  );
};

export default ResultSection;
