import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Eye, Settings, Shuffle } from "lucide-react";

const AdminDraws = () => {
  const [simResult, setSimResult] = useState<number[] | null>(null);

  const runSimulation = () => {
    const nums = Array.from({ length: 5 }, () => Math.floor(Math.random() * 45) + 1);
    setSimResult(nums);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-display">Draw Management</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1" onClick={runSimulation}>
              <Shuffle className="h-4 w-4" /> Simulate
            </Button>
            <Button size="sm" className="bg-gradient-hero text-primary-foreground gap-1">
              <Play className="h-4 w-4" /> Run Draw
            </Button>
          </div>
        </div>

        {/* Draw Config */}
        <div className="grid sm:grid-cols-2 gap-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Settings className="h-4 w-4" /> Draw Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="text-sm">Draw Type</span>
                <Badge>Random</Badge>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="text-sm">Cadence</span>
                <Badge variant="secondary">Monthly</Badge>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="text-sm">Jackpot Rollover</span>
                <Badge className="bg-primary text-primary-foreground">Enabled</Badge>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm">Current Pool</span>
                <span className="font-bold font-display">£8,450</span>
              </div>
            </CardContent>
          </Card>

          {/* Simulation */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Eye className="h-4 w-4" /> Simulation Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {simResult ? (
                <div className="text-center py-4">
                  <div className="flex justify-center gap-3 mb-4">
                    {simResult.map((n, i) => (
                      <div key={i} className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center font-bold text-primary-foreground text-lg">
                        {n}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">Simulated draw numbers</p>
                  <p className="text-xs text-muted-foreground mt-1">5-Match: 2 winners · 4-Match: 8 · 3-Match: 45</p>
                </div>
              ) : (
                <div className="text-center py-8 text-sm text-muted-foreground">
                  Click "Simulate" to preview a draw
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Draws */}
        <Card className="shadow-card">
          <CardHeader><CardTitle className="text-base">Recent Draws</CardTitle></CardHeader>
          <CardContent>
            {[
              { month: "Feb 2026", numbers: [12, 34, 22, 41, 8], winners: 15, status: "Published" },
              { month: "Jan 2026", numbers: [5, 29, 33, 40, 18], winners: 22, status: "Published" },
            ].map((d) => (
              <div key={d.month} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div>
                  <p className="font-medium text-sm">{d.month}</p>
                  <div className="flex gap-1 mt-1">
                    {d.numbers.map((n, i) => (
                      <span key={i} className="w-6 h-6 rounded bg-secondary flex items-center justify-center text-xs font-medium">{n}</span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="bg-primary text-primary-foreground">{d.status}</Badge>
                  <p className="text-xs text-muted-foreground mt-1">{d.winners} winners</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDraws;
