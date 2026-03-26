import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Ticket, Trophy } from "lucide-react";

const draws = [
  { month: "March 2026", numbers: [34, 22, 41, 15, 38], status: "upcoming" as const },
  { month: "February 2026", numbers: [29, 33, 40, 18, 36], status: "completed" as const, matched: 3 },
  { month: "January 2026", numbers: [31, 27, 44, 12, 35], status: "completed" as const, matched: 0 },
];

const DashboardDraws = () => (
  <DashboardLayout>
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-bold font-display">Prize Draws</h2>
        <p className="text-sm text-muted-foreground">Your draw entries and results</p>
      </div>

      {/* Current Entry */}
      <Card className="shadow-card border-primary/20">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2"><Ticket className="h-4 w-4 text-primary" /> Your Current Numbers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center gap-3 py-4">
            {[34, 38, 29, 41, 32].map((n, i) => (
              <div key={i} className="w-14 h-14 rounded-xl bg-gradient-hero flex items-center justify-center font-bold text-primary-foreground text-lg shadow-glow">
                {n}
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-2">Based on your latest 5 Stableford scores</p>
        </CardContent>
      </Card>

      {/* Draw History */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Draw History</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {draws.map((d) => (
            <div key={d.month} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div>
                <p className="font-medium text-sm">{d.month}</p>
                <div className="flex gap-1.5 mt-1">
                  {d.numbers.map((n, i) => (
                    <span key={i} className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center text-xs font-medium">{n}</span>
                  ))}
                </div>
              </div>
              <div className="text-right">
                {d.status === "upcoming" ? (
                  <Badge className="bg-accent text-accent-foreground">Upcoming</Badge>
                ) : d.matched && d.matched >= 3 ? (
                  <Badge className="bg-gradient-gold text-accent-foreground gap-1"><Trophy className="h-3 w-3" /> {d.matched}-Match!</Badge>
                ) : (
                  <Badge variant="secondary">No Match</Badge>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  </DashboardLayout>
);

export default DashboardDraws;
