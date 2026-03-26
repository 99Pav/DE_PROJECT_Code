import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="py-12 border-t border-border bg-secondary/30">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-display text-xl font-bold text-gradient-primary">GolfGives</div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          <a href="#" className="hover:text-foreground transition-colors">Support</a>
        </div>
        <p className="text-sm text-muted-foreground flex items-center gap-1">
          Built with <Heart className="h-3 w-3 text-destructive" /> for charity
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
