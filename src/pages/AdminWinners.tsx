import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, Eye } from "lucide-react";

const winners = [
  { user: "John Smith", month: "Feb 2026", match: "3-Match", amount: "£150", proof: true, status: "Verified" as const },
  { user: "Alice Brown", month: "Feb 2026", match: "4-Match", amount: "£500", proof: true, status: "Pending" as const },
  { user: "Jane Doe", month: "Jan 2026", match: "3-Match", amount: "£100", proof: false, status: "Awaiting Proof" as const },
  { user: "Bob Wilson", month: "Jan 2026", match: "5-Match", amount: "£2,000", proof: true, status: "Paid" as const },
];

const AdminWinners = () => (
  <AdminLayout>
    <div className="space-y-6">
      <h2 className="text-xl font-bold font-display">Winners</h2>

      <Card className="shadow-card">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 font-medium text-muted-foreground">Winner</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Draw</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Match</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Amount</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                  <th className="p-4 text-right font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {winners.map((w, i) => (
                  <tr key={i} className="border-b border-border last:border-0 hover:bg-secondary/50">
                    <td className="p-4 font-medium">{w.user}</td>
                    <td className="p-4 text-muted-foreground">{w.month}</td>
                    <td className="p-4"><Badge variant="secondary">{w.match}</Badge></td>
                    <td className="p-4 font-bold font-display">{w.amount}</td>
                    <td className="p-4">
                      <Badge className={
                        w.status === "Paid" ? "bg-primary text-primary-foreground" :
                        w.status === "Verified" ? "bg-accent text-accent-foreground" :
                        w.status === "Pending" ? "bg-amber-100 text-amber-700" :
                        "bg-secondary"
                      }>{w.status}</Badge>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-1">
                        {w.proof && <Button variant="ghost" size="sm"><Eye className="h-3.5 w-3.5" /></Button>}
                        {w.status === "Pending" && (
                          <>
                            <Button variant="ghost" size="sm" className="text-primary"><Check className="h-3.5 w-3.5" /></Button>
                            <Button variant="ghost" size="sm" className="text-destructive"><X className="h-3.5 w-3.5" /></Button>
                          </>
                        )}
                        {w.status === "Verified" && (
                          <Button size="sm" className="bg-gradient-hero text-primary-foreground text-xs">Mark Paid</Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  </AdminLayout>
);

export default AdminWinners;
