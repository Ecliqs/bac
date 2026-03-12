import React from "react";
import { Facebook, Linkedin, Twitter, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary py-16 text-white border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-white text-primary p-2 rounded-sm font-bold text-xl">BAC</div>
              <div className="font-bold text-lg">COMPRESSORS</div>
            </div>
            <p className="text-blue-100/70 text-sm leading-relaxed max-w-xs">
              Industrial air compressor manufacturer based in Coimbatore, providing high-performance solutions for small and medium industries since 1980.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-accent">Product Range</h4>
            <ul className="space-y-4 text-sm text-blue-100/70">
              <li><a href="#" className="hover:text-white transition-colors">Reciprocating Compressors</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Screw Air Compressors</a></li>
              <li><a href="#" className="hover:text-white transition-colors">High Pressure Units</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Air Dryers & Filters</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Custom Air Systems</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-accent">Quick Links</h4>
            <ul className="space-y-4 text-sm text-blue-100/70">
              <li><a href="#about" className="hover:text-white transition-colors">Company Profile</a></li>
              <li><a href="#industries" className="hover:text-white transition-colors">Industries Served</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Technical FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Request a Quote</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-accent">Newsletter</h4>
            <p className="text-sm text-blue-100/70 mb-4">Stay updated with our latest technology and industrial news.</p>
            <form className="space-y-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-accent"
              />
              <button className="w-full py-3 bg-accent text-white rounded-lg text-sm font-bold hover:bg-accent/90 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-blue-100/50">
          <p>© 2024 BAC Compressors (P) Ltd. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};