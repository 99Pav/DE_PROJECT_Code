import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

const DashboardSettings = () => (
  <DashboardLayout>
    <div className="max-w-2xl space-y-6">
      <h2 className="text-xl font-bold font-display">Settings</h2>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1"><Label>Full Name</Label><Input defaultValue="John Smith" /></div>
            <div className="space-y-1"><Label>Email</Label><Input defaultValue="john@example.com" type="email" /></div>
          </div>
          <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90">Update Profile</Button>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Subscription</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-medium">Yearly Plan</p>
              <p className="text-sm text-muted-foreground">£89.99/year · Renews 15 Jan 2027</p>
            </div>
            <Badge className="bg-primary text-primary-foreground">Active</Badge>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">Change Plan</Button>
            <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">Cancel</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  </DashboardLayout>
);

export default DashboardSettings;
