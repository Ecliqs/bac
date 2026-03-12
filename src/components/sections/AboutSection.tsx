import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const AboutSection = () => {
  const aboutImg = PlaceHolderImages.find(img => img.id === 'about-factory');

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-accent/10 rounded-2xl rotate-3 group-hover:rotate-1 transition-transform" />
            <div className="relative aspect-square overflow-hidden rounded-xl shadow-2xl">
              <Image
                src={aboutImg?.imageUrl || ""}
                alt="BAC Compressors Coimbatore Factory"
                fill
                className="object-cover"
                data-ai-hint="factory exterior"
              />
            </div>
            <div className="absolute bottom-6 right-6 bg-primary text-white p-6 rounded-lg shadow-xl max-w-xs">
              <p className="font-bold text-2xl italic">"Excellence in Air Technology Since 1980"</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold tracking-widest text-accent uppercase">About BAC Compressors</h2>
              <h3 className="text-3xl md:text-4xl font-headline font-bold text-primary leading-tight">
                Pioneering Manufacturing Expertise in Coimbatore
              </h3>
              <p className="text-lg text-muted-foreground">
                Based in the industrial hub of Coimbatore, BAC Compressors has been at the forefront of air compression technology for over four decades. We specialize in robust, energy-efficient solutions designed specifically for the Indian industrial landscape.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Modern CNC Infrastructure",
                "Dedicated R&D Center",
                "ISO Certified Quality Control",
                "Eco-Friendly Manufacturing",
                "Expert Engineering Team",
                "Global Design Standards"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  <span className="font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-6">
              <Button size="lg" className="bg-primary hover:bg-primary/90 px-8">
                Learn More
              </Button>
              <div className="flex -space-x-3 overflow-hidden">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="inline-block h-10 w-10 rounded-full border-2 border-white bg-muted flex items-center justify-center text-[10px] font-bold">
                    CE
                  </div>
                ))}
                <div className="inline-block h-10 w-10 rounded-full border-2 border-white bg-primary text-white flex items-center justify-center text-[10px] font-bold">
                  +1k
                </div>
              </div>
              <p className="text-xs font-medium text-muted-foreground">Trusted by 1000+ Enterprises</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};