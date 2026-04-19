import { Copy, RefreshCw, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ActionButtonsProps {
  content: string;
  onGenerateMore: () => void;
}

const ActionButtons = ({ content, onGenerateMore }: ActionButtonsProps) => {
  if (!content) return null;

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(content);
    toast.success("Guide copied to clipboard! 📋");
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent("Check out this business guide from EarnCraft AI!\n\n" + content.slice(0, 500) + "...");
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  return (
    <div className="container max-w-3xl mx-auto px-4 pb-8">
      <div className="flex flex-wrap gap-3 justify-center">
        <Button variant="action" onClick={onGenerateMore} className="gap-2">
          <RefreshCw className="w-4 h-4" /> Generate More Ideas
        </Button>
        <Button variant="action" onClick={copyToClipboard} className="gap-2">
          <Copy className="w-4 h-4" /> Copy to Clipboard
        </Button>
        <Button variant="action" onClick={shareWhatsApp} className="gap-2">
          <Share2 className="w-4 h-4" /> Share on WhatsApp
        </Button>
      </div>
    </div>
  );
};

export default ActionButtons;
