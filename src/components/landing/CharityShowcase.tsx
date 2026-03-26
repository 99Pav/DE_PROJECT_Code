import { motion } from "framer-motion";
import { Heart, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const charities = [
  { name: "Golf for Youth", cause: "Youth Development", raised: "£12,340", color: "bg-primary/10 text-primary" },
  { name: "Green Fairways", cause: "Environmental", raised: "£8,720", color: "bg-emerald-100 text-emerald-700" },
  { name: "Swing Together", cause: "Community Sport", raised: "£15,180", color: "bg-amber-100 text-amber-700" },
  { name: "Putt for Purpose", cause: "Mental Health", raised: "£9,560", color: "bg-violet-100 text-violet-700" },
];

const CharityShowcase = () => {
  return (
    <section id="charities" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-charity/10 text-charity text-sm font-medium mb-4">
            <Heart className="h-3.5 w-3.5" /> Featured Charities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Charities You Can Support</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Choose a charity when you subscribe. At least 10% of your subscription goes directly to them.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {charities.map((charity, i) => (
            <motion.div
              key={charity.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 shadow-card border border-border hover:shadow-elevated transition-shadow"
            >
              <div className={`w-12 h-12 rounded-xl ${charity.color} flex items-center justify-center mb-4`}>
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="font-bold mb-1">{charity.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{charity.cause}</p>
              <div className="text-sm font-medium text-primary">{charity.raised} raised</div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" className="gap-2">
            View All Charities <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CharityShowcase;
