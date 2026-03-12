"use client"

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MessageCircle } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const HeroSection = () => {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-factory');

  return (
    <section id="home" className="relative pt-24 md:pt-32 pb-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImg?.imageUrl || ""}
          alt="Industrial Compressor Factory"
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase">
              Leading Industrial Solutions
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-extrabold text-primary leading-tight">
              Industrial Air Compressor <br />
              <span className="text-accent">Manufacturer in India</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Reciprocating & Screw Compressors engineered for Small and Medium Industries. High performance, ISO certified, and reliable.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Get Price Quote
              </Button>
              <Button size="lg" variant="outline" className="gap-2 border-primary text-primary hover:bg-primary/5">
                <Phone className="w-4 h-4" /> Call Now
              </Button>
              <Button size="lg" variant="secondary" className="gap-2 bg-green-600 hover:bg-green-700 text-white">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </Button>
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-border max-w-md mx-auto lg:ml-auto w-full">
            <h3 className="text-2xl font-bold text-primary mb-2">Quick Enquiry</h3>
            <p className="text-sm text-muted-foreground mb-6">Fill in the details below and we'll get back to you within 24 hours.</p>
            <form className="space-y-4">
              <Input placeholder="Full Name" className="bg-muted/30" />
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="Phone Number" className="bg-muted/30" />
                <Input placeholder="Company Name" className="bg-muted/30" />
              </div>
              <Textarea placeholder="Briefly describe your requirement..." className="min-h-[100px] bg-muted/30" />
              <Button className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-12">
                Submit Requirement
              </Button>
              <p className="text-[10px] text-center text-muted-foreground mt-4">
                By submitting, you agree to our privacy policy and terms of service.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};