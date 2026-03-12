import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Award, ShieldCheck, Factory, Globe } from "lucide-react";

export const TrustSection = () => {
  const stats = [
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      label: "Years of Experience",
      value: "40+",
      sub: "Legacy of Engineering"
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-accent" />,
      label: "Certified Manufacturer",
      value: "ISO 9001",
      sub: "Quality Guaranteed"
    },
    {
      icon: <Factory className="w-8 h-8 text-accent" />,
      label: "Industries Served",
      value: "2000+",
      sub: "Across all sectors"
    },
    {
      icon: <Globe className="w-8 h-8 text-accent" />,
      label: "Pan India Supply",
      value: "100+",
      sub: "Service Locations"
    }
  ];

  return (
    <section className="py-12 -mt-12 relative z-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <Card key={idx} className="hover:shadow-xl transition-all duration-300 border-none shadow-lg">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
                <div className="p-3 bg-accent/10 rounded-full mb-2">
                  {stat.icon}
                </div>
                <h4 className="text-3xl font-extrabold text-primary">{stat.value}</h4>
                <div>
                  <p className="font-bold text-sm text-foreground">{stat.label}</p>
                  <p className="text-xs text-muted-foreground">{stat.sub}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};