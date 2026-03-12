import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Car, Building2, Wheat, Hammer, Printer, Factory } from "lucide-react";

export const IndustrySection = () => {
  const industries = [
    { icon: <Car />, name: "Automobile Workshops" },
    { icon: <Building2 />, name: "Manufacturing Plants" },
    { icon: <Wheat />, name: "Rice Mills & Processing" },
    { icon: <Hammer />, name: "Fabrication Units" },
    { icon: <Printer />, name: "Printing Industries" },
    { icon: <Factory />, name: "Small & Medium Factories" }
  ];

  return (
    <section id="industries" className="py-24 bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent opacity-5 blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent opacity-5 blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-bold tracking-widest text-accent uppercase">Diverse Applications</h2>
          <h3 className="text-3xl md:text-5xl font-headline font-bold leading-tight">
            Tailored Air Solutions for Every Industry
          </h3>
          <p className="text-blue-100/80 text-lg">
            From precision printing to heavy-duty fabrication, our compressors are engineered to meet the unique demands of various sectors.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {industries.map((item, idx) => (
            <Card key={idx} className="bg-white/10 border-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm group cursor-default">
              <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-4 bg-white/10 rounded-xl group-hover:scale-110 transition-transform text-accent">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
                </div>
                <p className="font-bold text-sm text-white leading-tight">{item.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-blue-200/60 font-medium mb-8">Trusted by leading companies across India</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            {/* Logos Placeholder */}
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="text-2xl font-black text-white italic">LOGO {i}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};