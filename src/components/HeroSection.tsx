import React from 'react';
import { 
  ArrowRight, 
  FlaskConical, 
  Leaf, 
  Sprout, 
  Info,
  ShieldCheck,
  Activity,
  AlertTriangle
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-8 pb-14 md:pt-14 md:pb-20 bg-gradient-to-b from-emerald-100/40 via-[#f7faf7] to-green-50/50 border-b border-emerald-900/10">
      
      {/* Nature Glows */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-gradient-to-br from-lime-200/40 via-emerald-200/30 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-gradient-to-tr from-emerald-200/40 via-green-100/30 to-transparent rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Top Disclaimer Badge */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-100/90 text-emerald-950 border border-emerald-300 shadow-xs">
            <Leaf className="w-3.5 h-3.5 text-emerald-700" />
            <span>Biomimicry Experiential Learning Project • Tokay Gecko Inspiration</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-amber-50/90 text-amber-950 border border-amber-200/80">
            <Info className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span>Digital Demonstration Model — Not a Clinically Approved Medical Device</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Heading, Core Pitch & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <div className="space-y-3">
              <span className="text-emerald-800 font-bold text-xs sm:text-sm tracking-wider uppercase font-mono bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-300/80 inline-flex items-center gap-1.5">
                <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                <span>Reusable Dry-Adhesive Engineering</span>
              </span>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                Nature’s Grip.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-green-600 to-lime-600">
                  Gentle on Skin.
                </span>
              </h1>
              
              <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
                A reusable, pain-free medical patch inspired by microscopic gecko foot hairs. 
                Replacing chemical glues with sub-nanometer <strong className="text-emerald-950 font-semibold">Van der Waals physical forces</strong> to hold wearable telemetry sensors without skin damage.
              </p>
            </div>

            {/* 3 Step Quick Overview Badges */}
            <div className="grid grid-cols-3 gap-2.5 pt-1 text-left">
              <a href="#problem" className="bg-white/80 p-3 rounded-2xl border border-emerald-900/10 hover:border-emerald-300 transition-all group">
                <div className="text-[10px] font-mono font-bold text-rose-600 mb-0.5">01. The Problem</div>
                <div className="text-xs font-bold text-slate-800">Skin Tearing &amp; Waste</div>
              </a>
              <a href="#approach" className="bg-white/80 p-3 rounded-2xl border border-emerald-900/10 hover:border-emerald-300 transition-all group">
                <div className="text-[10px] font-mono font-bold text-emerald-700 mb-0.5">02. Our Approach</div>
                <div className="text-xs font-bold text-slate-800">Gecko Nano-Hairs</div>
              </a>
              <a href="#demo" className="bg-white/80 p-3 rounded-2xl border border-emerald-900/10 hover:border-emerald-300 transition-all group">
                <div className="text-[10px] font-mono font-bold text-green-700 mb-0.5">03. Working Demo</div>
                <div className="text-xs font-bold text-slate-800">Live Simulator</div>
              </a>
            </div>

            {/* Main Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href="#demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white shadow-md shadow-emerald-900/20 transition-all cursor-pointer border border-emerald-500/30"
              >
                <FlaskConical className="w-4 h-4 text-lime-300" />
                <span>Launch Interactive Working Demo</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#approach"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-semibold text-sm bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-200 transition-all"
              >
                <Leaf className="w-4 h-4 text-emerald-700" />
                <span>Explore Nature's Approach</span>
              </a>
            </div>

          </div>

          {/* Right Column: Visual Patch Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/95 backdrop-blur-md rounded-3xl border border-emerald-900/10 shadow-xl p-5 sm:p-6 relative">
              
              <div className="flex items-center justify-between pb-3 border-b border-emerald-100 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-950 flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                  <span>GeckoSkin Concept Model</span>
                </span>
                <span className="text-[10px] font-mono text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  PDMS Micro-Array
                </span>
              </div>

              {/* Graphic Display Canvas */}
              <div className="bg-gradient-to-b from-[#04241a] to-[#021a12] rounded-2xl p-4 h-64 relative overflow-hidden flex flex-col items-center justify-between shadow-inner border border-emerald-950">
                
                {/* Assembled Wearable Patch on Skin */}
                <div className="w-10/12 bg-gradient-to-b from-emerald-50 via-green-50 to-emerald-100 rounded-t-2xl p-3.5 border border-emerald-400 shadow-2xl relative mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-emerald-900 text-emerald-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-ping"></span>
                      GECKOSKIN SENSOR
                    </span>
                    <span className="text-[9px] text-emerald-800 font-mono font-bold">14.2 g</span>
                  </div>

                  <div className="flex items-center gap-2.5 bg-white/90 rounded-xl p-2 border border-emerald-200">
                    <div className="w-7 h-7 rounded-lg bg-emerald-700 flex items-center justify-center text-white shrink-0">
                      <Activity className="w-3.5 h-3.5 text-lime-300 animate-pulse" />
                    </div>
                    <div className="text-left leading-none">
                      <div className="text-xs font-bold text-slate-800">ECG Telemetry Node</div>
                      <div className="text-[9px] text-emerald-800 font-mono mt-0.5">Zero Glue Residue</div>
                    </div>
                  </div>

                  {/* Micro-pillar interfacial border */}
                  <div className="mt-2 text-[9px] text-emerald-800 font-mono flex items-center justify-between">
                    <span>Van der Waals Grip</span>
                    <span className="text-emerald-700 font-bold">Peel Angle: ~30°</span>
                  </div>
                </div>

                {/* Skin Substrate */}
                <div className="w-full h-12 bg-gradient-to-r from-amber-200/90 via-orange-100 to-amber-200/90 rounded-b-xl border-t-2 border-orange-300 flex items-center justify-center shadow-inner">
                  <span className="text-[10px] font-mono text-orange-950 font-bold">
                    HUMAN EPIDERMAL SKIN SURFACE
                  </span>
                </div>

              </div>

              <div className="mt-3 pt-2 border-t border-emerald-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1 text-emerald-900 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Effortless Peel Release
                </span>
                <a href="#demo" className="text-emerald-700 font-bold hover:underline">
                  Try Simulator →
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
