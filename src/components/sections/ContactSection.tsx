import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Facebook, Linkedin, Twitter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-sm font-bold tracking-widest text-accent uppercase">Contact Us</h2>
              <h3 className="text-3xl md:text-5xl font-headline font-bold text-primary">Get a Free Consultation</h3>
              <p className="text-lg text-muted-foreground max-w-lg">
                Ready to optimize your industrial air system? Fill out the form or reach out to us directly through any of our channels.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="p-3 bg-accent/10 rounded-lg text-accent h-fit">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Phone</h4>
                  <p className="text-muted-foreground text-sm">+91 422 123 4567</p>
                  <p className="text-muted-foreground text-sm">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-3 bg-accent/10 rounded-lg text-accent h-fit">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Email</h4>
                  <p className="text-muted-foreground text-sm">sales@baccompressors.com</p>
                  <p className="text-muted-foreground text-sm">support@baccompressors.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-3 bg-accent/10 rounded-lg text-accent h-fit">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Headquarters</h4>
                  <p className="text-muted-foreground text-sm">123 Industrial Estate, Peelamedu,</p>
                  <p className="text-muted-foreground text-sm">Coimbatore, Tamil Nadu 641004</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-3 bg-accent/10 rounded-lg text-accent h-fit">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Business Hours</h4>
                  <p className="text-muted-foreground text-sm">Mon - Sat: 9:00 AM - 6:30 PM</p>
                  <p className="text-muted-foreground text-sm">Sun: Closed</p>
                </div>
              </div>
            </div>

            <div className="w-full h-64 rounded-xl overflow-hidden shadow-lg border border-muted grayscale hover:grayscale-0 transition-all duration-700">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125322.441531!2d76.8848328!3d11.0116775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183ed282!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
              />
            </div>
          </div>

          <div className="bg-muted/30 p-8 md:p-12 rounded-2xl border border-muted/50">
            <h4 className="text-2xl font-bold text-primary mb-8">Send an Enquiry</h4>
            <form className="space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary/70">Full Name</label>
                    <Input placeholder="Enter your name" className="bg-white h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary/70">Phone Number</label>
                    <Input placeholder="Enter mobile number" className="bg-white h-12" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary/70">Company Name</label>
                    <Input placeholder="Enter company name" className="bg-white h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary/70">Location</label>
                    <Input placeholder="Enter your city" className="bg-white h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary/70">Requirement Details</label>
                  <Textarea placeholder="Describe your industrial air requirement..." className="bg-white min-h-[150px]" />
                </div>
              </div>
              <Button className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-14 text-lg">
                Submit Enquiry
              </Button>
              <p className="text-center text-xs text-muted-foreground pt-4">
                Our sales representative will contact you with a customized quote shortly.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};