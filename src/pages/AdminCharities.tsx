import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Heart } from "lucide-react";

const charities = [
  { name: "Golf for Youth", cause: "Youth Development", supporters: 342, raised: "£12,340", featured: true },
  { name: "Green Fairways", cause: "Environmental", supporters: 198, raised: "£8,720", featured: false },
  { name: "Swing Together", cause: "Community Sport", supporters: 456, raised: "£15,180", featured: true },
  { name: "Putt for Purpose", cause: "Mental Health", supporters: 267, raised: "£9,560", featured: false },
];

const AdminCharities = () => (
  <AdminLayout>
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-display">Charities</h2>
        <Button size="sm" className="bg-gradient-hero text-primary-foreground gap-1"><Plus className="h-4 w-4" /> Add Charity</Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {charities.map((c) => (
          <Card key={c.name} className="shadow-card">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-charity" />
                  {c.featured && <Badge className="bg-accent text-accent-foreground text-[10px]">Featured</Badge>}
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm"><Edit className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="sm" className="text-destructive"><Trash2 className="h-3.5 w-3.5" /></Button>
                </div>
              </div>
              <h3 className="font-bold mb-1">{c.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{c.cause}</p>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{c.supporters} supporters</span>
                <span className="font-medium text-primary">{c.raised}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </AdminLayout>
);

export default AdminCharities;
