import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { IndustrySection } from "@/components/sections/IndustrySection";
import { CompressorSelector } from "@/components/sections/CompressorSelector";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <TrustSection />
      <AboutSection />
      <ProductsSection />
      <CompressorSelector />
      <IndustrySection />
      
      {/* Why Choose Section - inline for brevity */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-sm font-bold tracking-widest text-accent uppercase">The BAC Advantage</h2>
            <h3 className="text-3xl md:text-5xl font-headline font-bold text-primary leading-tight">
              Why Choose BAC Compressors?
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Reliable Performance", desc: "Engineered for harsh industrial environments and 24/7 heavy duty operations." },
              { title: "Competitive Pricing", desc: "Premium quality at manufacturer-direct prices ensuring high ROI for SMEs." },
              { title: "Manufacturing Legacy", desc: "40+ years of engineering excellence in the heart of Coimbatore's industrial hub." },
              { title: "Service Support", desc: "Dedicated team of field engineers providing pan-India maintenance and parts support." },
              { title: "Custom Solutions", desc: "Flexible engineering to meet specific pressure and airflow requirements for your factory." },
              { title: "Fast Delivery", desc: "Efficient logistics network ensuring minimal lead times for both models and spare parts." }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-md border-l-4 border-accent hover:shadow-xl transition-shadow">
                <h4 className="text-xl font-bold text-primary mb-3">{feature.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <FAQSection />

      {/* Strong CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-accent rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2" />
            
            <div className="relative z-10 max-w-4xl mx-auto space-y-8">
              <h2 className="text-3xl md:text-5xl font-headline font-extrabold">Ready to Upgrade Your Factory's Air Power?</h2>
              <p className="text-xl text-white/90">Talk to our industrial experts today and get a personalized solution designed for your growth.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="px-8 py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors shadow-xl">
                  Get Price Quote
                </button>
                <button className="px-8 py-4 bg-white text-accent font-bold rounded-lg hover:bg-white/90 transition-colors shadow-xl">
                  Talk to Expert
                </button>
                <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors shadow-xl">
                  Request Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
      <Toaster />
    </main>
  );
}