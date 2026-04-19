import { Globe } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const LANGUAGES = [
  { value: "hinglish", label: "Hinglish (Hindi + English)" },
  { value: "hindi", label: "हिन्दी (Hindi)" },
  { value: "english", label: "English" },
  { value: "bengali", label: "বাংলা (Bengali)" },
  { value: "kannada", label: "ಕನ್ನಡ (Kannada)" },
  { value: "tamil", label: "தமிழ் (Tamil)" },
  { value: "telugu", label: "తెలుగు (Telugu)" },
  { value: "marathi", label: "मराठी (Marathi)" },
  { value: "gujarati", label: "ગુજરાતી (Gujarati)" },
  { value: "malayalam", label: "മലയാളം (Malayalam)" },
  { value: "punjabi", label: "ਪੰਜਾਬੀ (Punjabi)" },
] as const;

export type Language = (typeof LANGUAGES)[number]["value"];

interface LanguageSelectorProps {
  value: Language;
  onChange: (lang: Language) => void;
}

const LanguageSelector = ({ value, onChange }: LanguageSelectorProps) => {
  return (
    <div className="flex items-center gap-2">
      <Globe className="w-4 h-4 text-primary" />
      <Select value={value} onValueChange={(v) => onChange(v as Language)}>
        <SelectTrigger className="w-[200px] bg-muted border-border text-foreground text-sm h-9">
          <SelectValue placeholder="Select Language" />
        </SelectTrigger>
        <SelectContent>
          {LANGUAGES.map((lang) => (
            <SelectItem key={lang.value} value={lang.value}>
              {lang.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default LanguageSelector;
