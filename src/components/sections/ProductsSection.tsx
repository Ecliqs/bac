import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Settings, Zap, ShieldCheck } from "lucide-react";

export const ProductsSection = () => {
  const products = [
    {
      id: "reciprocating",
      title: "Reciprocating Air Compressors",
      description: "Robust, heavy-duty compressors designed for workshops, fabrication units, and small factories.",
      image: PlaceHolderImages.find(img => img.id === 'reciprocating-compressor')?.imageUrl,
      features: ["Single & Multi Stage", "Up to 500 PSI", "High Durability"],
      icon: <Settings className="w-5 h-5" />,
      tag: "Best for Workshops"
    },
    {
      id: "screw",
      title: "Industrial Screw Compressors",
      description: "Highly energy-efficient compressors with VFD technology for 24/7 continuous industrial production lines.",
      image: PlaceHolderImages.find(img => img.id === 'screw-compressor')?.imageUrl,
      features: ["Energy Saving VFD", "Silent Operation", "Smart Controls"],
      icon: <Zap className="w-5 h-5" />,
      tag: "High Efficiency"
    },
    {
      id: "custom",
      title: "Custom Industrial Solutions",
      description: "Tailor-made air systems engineered for specific high-pressure or specialized industrial applications.",
      image: PlaceHolderImages.find(img => img.id === 'custom-compressor')?.imageUrl,
      features: ["Turnkey Installation", "Custom Design", "Remote Monitoring"],
      icon: <ShieldCheck className="w-5 h-5" />,
      tag: "Engineered Solutions"
    }
  ];

  return (
    <section id="products" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-sm font-bold tracking-widest text-accent uppercase">Our Solutions</h2>
            <h3 className="text-3xl md:text-5xl font-headline font-bold text-primary leading-tight">
              Comprehensive Range of Industrial Air Compressors
            </h3>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
            Download Catalog
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image || ""}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-white/90 text-primary hover:bg-white">{product.tag}</Badge>
                </div>
              </div>
              <CardHeader className="flex-grow">
                <div className="flex items-center gap-2 mb-2 text-accent">
                  {product.icon}
                  <span className="text-xs font-bold uppercase tracking-wider">Industrial Grade</span>
                </div>
                <CardTitle className="text-2xl text-primary group-hover:text-accent transition-colors">{product.title}</CardTitle>
                <p className="text-muted-foreground mt-4 leading-relaxed">{product.description}</p>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="text-sm flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-6 border-t bg-muted/20">
                <Button className="w-full bg-primary hover:bg-primary/90 gap-2 font-bold group">
                  View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};