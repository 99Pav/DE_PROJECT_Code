import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MoreHorizontal } from "lucide-react";

const users = [
  { name: "John Smith", email: "john@example.com", plan: "Yearly", status: "Active", scores: 5, charity: "Golf for Youth" },
  { name: "Jane Doe", email: "jane@example.com", plan: "Monthly", status: "Active", scores: 3, charity: "Green Fairways" },
  { name: "Bob Wilson", email: "bob@example.com", plan: "Monthly", status: "Lapsed", scores: 5, charity: "Swing Together" },
  { name: "Alice Brown", email: "alice@example.com", plan: "Yearly", status: "Active", scores: 4, charity: "Putt for Purpose" },
];

const AdminUsers = () => (
  <AdminLayout>
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-display">Users</h2>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search users..." className="pl-10" />
        </div>
      </div>

      <Card className="shadow-card">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 font-medium text-muted-foreground">User</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Plan</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Scores</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Charity</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.email} className="border-b border-border last:border-0 hover:bg-secondary/50">
                    <td className="p-4">
                      <p className="font-medium">{u.name}</p>
                      <p className="text-xs text-muted-foreground">{u.email}</p>
                    </td>
                    <td className="p-4">{u.plan}</td>
                    <td className="p-4">
                      <Badge variant={u.status === "Active" ? "default" : "secondary"} className={u.status === "Active" ? "bg-primary" : ""}>
                        {u.status}
                      </Badge>
                    </td>
                    <td className="p-4">{u.scores}/5</td>
                    <td className="p-4 text-muted-foreground">{u.charity}</td>
                    <td className="p-4"><Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button></td>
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

export default AdminUsers;
