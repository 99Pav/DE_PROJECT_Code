import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-xl font-bold text-gradient-primary">
          GolfGives
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
          <a href="#charities" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Charities</a>
          <a href="#prizes" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Prizes</a>
          <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">Log In</Button>
          </Link>
          <Link to="/signup">
            <Button size="sm" className="bg-gradient-hero text-primary-foreground hover:opacity-90">
              Subscribe Now
            </Button>
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              <a href="#how-it-works" className="text-sm py-2" onClick={() => setIsOpen(false)}>How It Works</a>
              <a href="#charities" className="text-sm py-2" onClick={() => setIsOpen(false)}>Charities</a>
              <a href="#prizes" className="text-sm py-2" onClick={() => setIsOpen(false)}>Prizes</a>
              <a href="#pricing" className="text-sm py-2" onClick={() => setIsOpen(false)}>Pricing</a>
              <Link to="/login"><Button variant="ghost" size="sm" className="w-full">Log In</Button></Link>
              <Link to="/signup"><Button size="sm" className="w-full bg-gradient-hero text-primary-foreground">Subscribe Now</Button></Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
