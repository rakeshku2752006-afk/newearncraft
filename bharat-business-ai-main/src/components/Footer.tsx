import { Heart, Phone, Mail, User } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-8 px-4">
    <div className="container max-w-3xl mx-auto text-center space-y-3">
      <p className="text-foreground font-medium">
        Made with <Heart className="inline w-4 h-4 text-red-500 fill-red-500" /> by{" "}
        <span className="text-gradient font-bold">BHARATMYST</span>
      </p>
      <p className="flex items-center justify-center gap-2 text-sm text-foreground">
        <User className="w-3.5 h-3.5 text-primary" />
        <span>CEO — <strong>ROHIT RAJ JAIN</strong></span>
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <Phone className="w-3.5 h-3.5" /> 9508432536
        </span>
        <span className="flex items-center gap-1">
          <Mail className="w-3.5 h-3.5" /> savantrajjain@gmail.com
        </span>
      </div>
      <p className="text-xs text-muted-foreground">
        🌟 EarnCraft AI — Idea se Income tak ka safar
      </p>
    </div>
  </footer>
);

export default Footer;
