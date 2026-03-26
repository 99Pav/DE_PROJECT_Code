import { motion } from "framer-motion";
import { UserPlus, ListChecks, Ticket, Heart } from "lucide-react";

const steps = [
  { icon: UserPlus, title: "Subscribe", description: "Choose a monthly or yearly plan and pick a charity to support." },
  { icon: ListChecks, title: "Enter Scores", description: "Submit your latest 5 Stableford scores — your rolling scorecard." },
  { icon: Ticket, title: "Win Prizes", description: "Your scores are your ticket. Match the draw numbers to win big." },
  { icon: Heart, title: "Give Back", description: "A portion of every subscription goes directly to your chosen charity." },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Four simple steps to play, win, and make a difference.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-hero flex items-center justify-center mx-auto mb-5 shadow-glow">
                <step.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <div className="absolute top-8 left-1/2 w-full h-px bg-border -z-10 hidden lg:block last:hidden" />
              <span className="text-xs font-bold text-primary mb-2 block">STEP {i + 1}</span>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
