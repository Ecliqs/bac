import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQSection = () => {
  const faqs = [
    {
      q: "Which compressor is suitable for my industry?",
      a: "The choice depends on your airflow (CFM) and pressure (Bar) requirements, as well as operating hours. Screw compressors are ideal for continuous industrial use, while reciprocating models suit intermittent use in workshops."
    },
    {
      q: "What is the starting price of your compressors?",
      a: "Our reciprocating range starts from ₹XX,XXX and varies based on HP and tank capacity. Screw compressors are quoted based on specific kW and VFD requirements."
    },
    {
      q: "Do you provide installation and after-sales service?",
      a: "Yes, we provide complete turnkey installation across India. Our dedicated service center in Coimbatore and authorized partners ensure prompt maintenance support."
    },
    {
      q: "What is the standard delivery time?",
      a: "Standard models are usually in stock and can be delivered within 3-5 working days. Custom industrial solutions may take 2-4 weeks depending on the complexity."
    },
    {
      q: "Are BAC compressors energy efficient?",
      a: "Absolutely. Our screw compressors feature advanced VFD/VSD technology that can save up to 35% in energy costs compared to fixed-speed alternatives."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <h2 className="text-sm font-bold tracking-widest text-accent uppercase">Got Questions?</h2>
            <h3 className="text-3xl md:text-5xl font-headline font-bold text-primary">Frequently Asked Questions</h3>
            <p className="text-lg text-muted-foreground max-w-lg">
              Everything you need to know about our air compressors and industrial solutions. Can't find the answer you're looking for? Reach out to our technical team.
            </p>
            <div className="p-6 bg-primary rounded-xl text-white space-y-4">
              <h4 className="font-bold text-xl">Need Technical Advice?</h4>
              <p className="text-sm text-blue-100">Our expert engineers are ready to help you calculate your airflow requirements.</p>
              <button className="text-accent font-bold hover:underline">Talk to an Expert →</button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-xl">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border-b last:border-0">
                  <AccordionTrigger className="text-left font-bold text-primary hover:text-accent hover:no-underline py-6">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};