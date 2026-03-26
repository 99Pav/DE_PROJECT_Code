import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Heart, ListChecks, Ticket, TrendingUp } from "lucide-react";

const stats = [
  { label: "Subscription", value: "Active", icon: TrendingUp, color: "text-primary" },
  { label: "Latest Score", value: "34", icon: ListChecks, color: "text-accent-foreground" },
  { label: "Draws Entered", value: "8", icon: Ticket, color: "text-charity" },
  { label: "Total Winnings", value: "£250", icon: Trophy, color: "text-gold" },
];

const recentScores = [
  { date: "15 Mar 2026", score: 34 },
  { date: "08 Mar 2026", score: 38 },
  { date: "01 Mar 2026", score: 29 },
  { date: "22 Feb 2026", score: 41 },
  { date: "15 Feb 2026", score: 32 },
];

const Dashboard = () => (
  <DashboardLayout>
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="shadow-card">
            <CardContent className="flex items-center gap-4 p-5">
              <div className={`w-10 h-10 rounded-xl bg-secondary flex items-center justify-center ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-xl font-bold font-display">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Scores */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2"><ListChecks className="h-4 w-4 text-primary" /> Recent Scores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentScores.map((s, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm text-muted-foreground">{s.date}</span>
                  <Badge variant={s.score >= 36 ? "default" : "secondary"} className={s.score >= 36 ? "bg-gradient-hero text-primary-foreground" : ""}>
                    {s.score} pts
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Charity & Draw */}
        <div className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Heart className="h-4 w-4 text-charity" /> Your Charity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Golf for Youth</p>
                  <p className="text-sm text-muted-foreground">Youth Development</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-primary">15%</p>
                  <p className="text-xs text-muted-foreground">contribution</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-3">Total donated: <span className="font-medium text-foreground">£14.99</span></p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Ticket className="h-4 w-4 text-primary" /> Next Draw</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <p className="text-3xl font-bold font-display text-primary mb-1">April 2026</p>
                <p className="text-sm text-muted-foreground">Draw in 7 days</p>
                <div className="mt-4 flex justify-center gap-2">
                  {recentScores.slice(0, 5).map((s, i) => (
                    <div key={i} className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center font-bold text-primary text-sm">
                      {s.score}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">Your draw numbers (latest 5 scores)</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </DashboardLayout>
);

export default Dashboard;
