import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const revenueData = [
  { month: "Oct", revenue: 12400 },
  { month: "Nov", revenue: 14200 },
  { month: "Dec", revenue: 15800 },
  { month: "Jan", revenue: 16500 },
  { month: "Feb", revenue: 17800 },
  { month: "Mar", revenue: 18900 },
];

const usersData = [
  { month: "Oct", users: 1520 },
  { month: "Nov", users: 1740 },
  { month: "Dec", users: 1950 },
  { month: "Jan", users: 2100 },
  { month: "Feb", users: 2340 },
  { month: "Mar", users: 2547 },
];

const charityData = [
  { name: "Golf for Youth", value: 12340 },
  { name: "Green Fairways", value: 8720 },
  { name: "Swing Together", value: 15180 },
  { name: "Putt for Purpose", value: 9560 },
];

const COLORS = ["hsl(160, 84%, 39%)", "hsl(45, 93%, 58%)", "hsl(280, 67%, 55%)", "hsl(220, 14%, 72%)"];

const AdminAnalytics = () => (
  <AdminLayout>
    <div className="space-y-6">
      <h2 className="text-xl font-bold font-display">Analytics</h2>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader><CardTitle className="text-base">Revenue (£)</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="revenue" fill="hsl(160, 84%, 39%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader><CardTitle className="text-base">User Growth</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={usersData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="hsl(160, 84%, 39%)" strokeWidth={2} dot={{ fill: "hsl(160, 84%, 39%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Charity Contributions</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row items-center gap-8">
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie data={charityData} cx="50%" cy="50%" outerRadius={80} dataKey="value" stroke="none">
                    {charityData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {charityData.map((c, i) => (
                  <div key={c.name} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-sm">{c.name}</span>
                    <span className="text-sm font-medium ml-auto">£{c.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </AdminLayout>
);

export default AdminAnalytics;
