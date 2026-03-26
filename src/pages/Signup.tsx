import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, Lock, User, Check } from "lucide-react";

const Signup = () => {
  const [plan, setPlan] = useState<"monthly" | "yearly">("yearly");

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        <div className="bg-card rounded-2xl p-8 shadow-elevated border border-border">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold font-display mb-2">Join GolfGives</h1>
            <p className="text-sm text-muted-foreground">Create your account and start making a difference</p>
          </div>

          {/* Plan selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {(["monthly", "yearly"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPlan(p)}
                className={`relative rounded-xl border p-4 text-center transition-all ${plan === p ? "border-primary bg-primary/5 shadow-glow" : "border-border hover:border-primary/30"}`}
              >
                {p === "yearly" && (
                  <span className="absolute -top-2 right-2 text-[10px] font-bold px-2 py-0.5 bg-gradient-hero text-primary-foreground rounded-full">SAVE 25%</span>
                )}
                <div className="text-sm font-medium capitalize">{p}</div>
                <div className="text-xl font-bold font-display">{p === "monthly" ? "£9.99" : "£89.99"}</div>
                <div className="text-xs text-muted-foreground">{p === "monthly" ? "/month" : "/year"}</div>
                {plan === p && <Check className="h-4 w-4 text-primary absolute top-3 left-3" />}
              </button>
            ))}
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="name" placeholder="John Smith" className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="email" type="email" placeholder="you@example.com" className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="password" type="password" placeholder="••••••••" className="pl-10" />
              </div>
            </div>
            <Button className="w-full bg-gradient-hero text-primary-foreground hover:opacity-90" type="submit">
              Subscribe — {plan === "monthly" ? "£9.99/mo" : "£89.99/yr"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
