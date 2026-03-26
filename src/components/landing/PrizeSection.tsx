import { motion } from "framer-motion";
import { Trophy, Zap, RotateCcw } from "lucide-react";

const tiers = [
  { match: "5-Number Match", share: "40%", rollover: true, icon: Trophy, gradient: "bg-gradient-gold", label: "JACKPOT" },
  { match: "4-Number Match", share: "35%", rollover: false, icon: Zap, gradient: "bg-gradient-hero", label: "TIER 2" },
  { match: "3-Number Match", share: "25%", rollover: false, icon: Zap, gradient: "bg-gradient-charity", label: "TIER 3" },
];

const PrizeSection = () => {
  return (
    <section id="prizes" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Monthly Prize Draw</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Your Stableford scores are your numbers. Match the draw to win from the prize pool.</p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.match}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 shadow-card border border-border text-center"
            >
              <div className={`w-14 h-14 rounded-xl ${tier.gradient} flex items-center justify-center mx-auto mb-4`}>
                <tier.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xs font-bold text-muted-foreground tracking-wider">{tier.label}</span>
              <h3 className="text-lg font-bold mt-1 mb-2">{tier.match}</h3>
              <div className="text-3xl font-bold font-display text-primary mb-2">{tier.share}</div>
              <p className="text-sm text-muted-foreground">of prize pool</p>
              {tier.rollover && (
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent-foreground bg-accent/20 px-2 py-1 rounded-full">
                  <RotateCcw className="h-3 w-3" /> Rolls over if unclaimed
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrizeSection;
