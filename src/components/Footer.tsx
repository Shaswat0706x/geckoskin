import React from 'react';
import { ShieldAlert, ArrowUp, Leaf, Sprout } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#021810] text-emerald-100/80 pt-12 pb-10 border-t border-emerald-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-emerald-900/40">
          
          {/* Brand & Project Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-emerald-600 to-green-700 flex items-center justify-center text-white font-bold border border-emerald-400/40 shadow-sm">
                <Leaf className="w-4 h-4 text-lime-300" />
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight">
                GECKO<span className="text-emerald-400">SKIN</span>
              </span>
            </div>

            <p className="text-sm text-lime-300 font-medium">
              Nature’s Grip. Gentle on Skin.
            </p>

            <p className="text-xs text-emerald-200/70 leading-relaxed max-w-sm">
              A student biomimicry experiential learning project investigating how gecko-inspired dry microstructures and Van der Waals forces can anchor wearable medical telemetry without glue.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li><a href="#problem" className="hover:text-lime-300 transition-colors">1. The Problem</a></li>
              <li><a href="#approach" className="hover:text-lime-300 transition-colors">2. Our Approach</a></li>
              <li><a href="#demo" className="hover:text-lime-300 transition-colors text-emerald-300 font-semibold">3. Working Demo ★</a></li>
            </ul>
          </div>

          {/* Academic & Clinical Disclaimer */}
          <div className="md:col-span-4 space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span>Academic Notice</span>
            </h4>
            
            <p className="text-[11px] text-emerald-300/70 leading-relaxed bg-[#01120b] p-3 rounded-2xl border border-emerald-900/60">
              <strong>Student Prototype:</strong> GeckoSkin is an educational biomimicry concept and digital simulation model. It has not received clinical validation or regulatory clearance for patient use.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-400/60 gap-4">
          <div>
            © {new Date().getFullYear()} GeckoSkin Project • Biology Experiential Learning
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-emerald-300 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
