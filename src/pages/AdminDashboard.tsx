import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Trophy, Heart, Ticket, TrendingUp, PoundSterling } from "lucide-react";

const stats = [
  { label: "Total Users", value: "2,547", change: "+12%", icon: Users },
  { label: "Active Subscribers", value: "1,892", change: "+8%", icon: TrendingUp },
  { label: "Prize Pool", value: "£8,450", change: "+15%", icon: Trophy },
  { label: "Charity Total", value: "£52,340", change: "+22%", icon: Heart },
  { label: "Draws Run", value: "24", change: "", icon: Ticket },
  { label: "Revenue MTD", value: "£18,900", change: "+10%", icon: PoundSterling },
];

const AdminDashboard = () => (
  <AdminLayout>
    <div className="space-y-6">
      <h2 className="text-xl font-bold font-display">Overview</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="shadow-card">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <s.icon className="h-5 w-5 text-primary" />
                {s.change && <span className="text-xs font-medium text-primary">{s.change}</span>}
              </div>
              <p className="text-2xl font-bold font-display">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </AdminLayout>
);

export default AdminDashboard;
