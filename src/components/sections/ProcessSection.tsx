import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { MessageSquare, ThumbsUp, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const ProcessSection = () => {
  const steps = [
    { number: "01", title: "Requirement Discussion", desc: "Understanding your specific pressure and airflow needs." },
    { number: "02", title: "Product Selection", desc: "Recommending the most efficient compressor model." },
    { number: "03", title: "Quotation & Order", desc: "Transparent pricing with flexible payment options." },
    { number: "04", title: "Delivery & Installation", desc: "Fast logistics and expert on-site setup." }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Operations Manager, AeroFab India",
      content: "BAC Compressors provided us with a screw compressor that reduced our energy costs by 20%. Their service support in Coimbatore is exceptional.",
      avatar: "RK"
    },
    {
      name: "Suresh Menon",
      role: "Founder, Green Rice Mill",
      content: "Reliable industrial performance. We've been using their reciprocating compressors for over 10 years without any major breakdowns.",
      avatar: "SM"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-4">How We Work</h2>
          <h3 className="text-3xl md:text-5xl font-headline font-bold text-primary">Your Journey to Efficiency</h3>
        </div>

        <div className="relative mb-24">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted hidden lg:block -translate-y-1/2" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl border border-muted shadow-lg hover:border-accent transition-colors">
                <div className="text-4xl font-black text-accent/20 mb-4">{step.number}</div>
                <h4 className="text-xl font-bold text-primary mb-2">{step.title}</h4>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-24">
          {testimonials.map((t, idx) => (
            <Card key={idx} className="bg-muted/30 border-none shadow-sm relative overflow-hidden group">
              <Quote className="absolute top-6 right-6 w-12 h-12 text-accent/10 group-hover:text-accent/20 transition-colors" />
              <CardContent className="p-8 space-y-6">
                <p className="text-lg text-primary/80 italic leading-relaxed">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-accent">
                    <AvatarFallback className="bg-primary text-white">{t.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h5 className="font-bold text-primary">{t.name}</h5>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};