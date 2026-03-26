import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

const winnings = [
  { month: "Feb 2026", amount: "£150", match: "3-Match", status: "Paid" as const },
  { month: "Dec 2025", amount: "£100", match: "3-Match", status: "Paid" as const },
  { month: "Oct 2025", amount: "£500", match: "4-Match", status: "Pending" as const },
];

const DashboardWinnings = () => (
  <DashboardLayout>
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-bold font-display">Winnings</h2>
        <p className="text-sm text-muted-foreground">Your prize history and payment status</p>
      </div>

      {/* Total */}
      <Card className="shadow-card bg-gradient-hero text-primary-foreground">
        <CardContent className="p-6 text-center">
          <Trophy className="h-8 w-8 mx-auto mb-2 opacity-80" />
          <p className="text-sm opacity-80">Total Winnings</p>
          <p className="text-4xl font-bold font-display">£750</p>
        </CardContent>
      </Card>

      {/* History */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Payment History</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {winnings.map((w, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div>
                <p className="font-medium text-sm">{w.month}</p>
                <p className="text-xs text-muted-foreground">{w.match}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold font-display">{w.amount}</span>
                <Badge variant={w.status === "Paid" ? "default" : "secondary"} className={w.status === "Paid" ? "bg-primary" : ""}>
                  {w.status}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Proof Upload */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Winner Verification</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">Upload a screenshot of your scores from the golf platform for verification.</p>
          <Button variant="outline" className="gap-2">
            <Upload className="h-4 w-4" /> Upload Proof
          </Button>
        </CardContent>
      </Card>
    </div>
  </DashboardLayout>
);

export default DashboardWinnings;
