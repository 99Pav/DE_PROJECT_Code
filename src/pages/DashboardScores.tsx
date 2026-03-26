import { useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2 } from "lucide-react";

interface Score { date: string; score: number; }

const initialScores: Score[] = [
  { date: "2026-03-15", score: 34 },
  { date: "2026-03-08", score: 38 },
  { date: "2026-03-01", score: 29 },
  { date: "2026-02-22", score: 41 },
  { date: "2026-02-15", score: 32 },
];

const DashboardScores = () => {
  const [scores, setScores] = useState<Score[]>(initialScores);
  const [newScore, setNewScore] = useState("");
  const [newDate, setNewDate] = useState("");
  const [showForm, setShowForm] = useState(false);

  const addScore = () => {
    const val = parseInt(newScore);
    if (val < 1 || val > 45 || !newDate) return;
    const updated = [{ date: newDate, score: val }, ...scores].slice(0, 5);
    setScores(updated);
    setNewScore("");
    setNewDate("");
    setShowForm(false);
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold font-display">My Scores</h2>
            <p className="text-sm text-muted-foreground">Your latest 5 Stableford scores (1–45 range)</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)} size="sm" className="bg-gradient-hero text-primary-foreground gap-1">
            <Plus className="h-4 w-4" /> Add Score
          </Button>
        </div>

        {showForm && (
          <Card className="shadow-card border-primary/20">
            <CardContent className="p-5">
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <Label>Date</Label>
                  <Input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label>Score (1-45)</Label>
                  <Input type="number" min={1} max={45} value={newScore} onChange={(e) => setNewScore(e.target.value)} placeholder="e.g. 36" />
                </div>
                <div className="flex items-end">
                  <Button onClick={addScore} className="bg-gradient-hero text-primary-foreground w-full">Submit</Button>
                </div>
              </div>
              {scores.length >= 5 && <p className="text-xs text-muted-foreground mt-2">Adding a new score will replace the oldest one.</p>}
            </CardContent>
          </Card>
        )}

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Score History</CardTitle>
          </CardHeader>
          <CardContent>
            {scores.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No scores yet. Add your first score above!</p>
            ) : (
              <div className="space-y-3">
                {scores.map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center font-bold text-primary text-sm">{i + 1}</div>
                      <span className="text-sm">{new Date(s.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                    </div>
                    <Badge variant={s.score >= 36 ? "default" : "secondary"} className={s.score >= 36 ? "bg-gradient-hero text-primary-foreground" : ""}>
                      {s.score} pts
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default DashboardScores;
