import { useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Heart, Check } from "lucide-react";

const charities = [
  { id: 1, name: "Golf for Youth", cause: "Youth Development", raised: "£12,340" },
  { id: 2, name: "Green Fairways", cause: "Environmental", raised: "£8,720" },
  { id: 3, name: "Swing Together", cause: "Community Sport", raised: "£15,180" },
  { id: 4, name: "Putt for Purpose", cause: "Mental Health", raised: "£9,560" },
];

const DashboardCharity = () => {
  const [selected, setSelected] = useState(1);
  const [percentage, setPercentage] = useState([15]);

  return (
    <DashboardLayout>
      <div className="max-w-2xl space-y-6">
        <div>
          <h2 className="text-xl font-bold font-display">Your Charity</h2>
          <p className="text-sm text-muted-foreground">Choose a charity and set your contribution percentage (min 10%)</p>
        </div>

        {/* Contribution slider */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-base">Contribution: {percentage[0]}%</CardTitle>
          </CardHeader>
          <CardContent>
            <Slider value={percentage} onValueChange={setPercentage} min={10} max={50} step={5} className="mb-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>10% (min)</span>
              <span>50%</span>
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              You donate <span className="font-medium text-foreground">£{((9.99 * percentage[0]) / 100).toFixed(2)}</span>/month to your chosen charity.
            </p>
          </CardContent>
        </Card>

        {/* Charity selection */}
        <div className="grid sm:grid-cols-2 gap-4">
          {charities.map((c) => (
            <Card
              key={c.id}
              className={`cursor-pointer transition-all shadow-card ${selected === c.id ? "border-primary ring-2 ring-primary/20" : "border-border hover:border-primary/30"}`}
              onClick={() => setSelected(c.id)}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <Heart className="h-5 w-5 text-charity" />
                  {selected === c.id && <Check className="h-4 w-4 text-primary" />}
                </div>
                <h3 className="font-bold text-sm">{c.name}</h3>
                <p className="text-xs text-muted-foreground">{c.cause}</p>
                <p className="text-xs text-primary mt-2 font-medium">{c.raised} raised</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90">Save Changes</Button>
      </div>
    </DashboardLayout>
  );
};

export default DashboardCharity;
