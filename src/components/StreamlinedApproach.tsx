import React, { useState } from 'react';
import { 
  Leaf, 
  Sprout, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  Cpu,
  ShieldCheck,
  ZoomIn
} from 'lucide-react';

export const StreamlinedApproach: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'biology' | 'engineering'>('biology');

  return (
    <section id="approach" className="py-16 md:py-20 bg-[#f4f8f4] border-b border-emerald-900/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
          <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-300 inline-flex items-center gap-1.5">
            <Sprout className="w-3.5 h-3.5 text-emerald-700" />
            <span>Part 2: Our Approach</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            From Nature’s Nanotechnology to a Wearable Patch
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            We observe how rainforest geckos grip surfaces without glue, decode the intermolecular physics, and translate the principle into a flexible 4-layer medical patch.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white p-1 rounded-2xl border border-emerald-900/10 shadow-xs">
            <button
              onClick={() => setActiveTab('biology')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'biology'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-emerald-900'
              }`}
            >
              <Leaf className="w-4 h-4" />
              <span>1. Nature’s Biological Blueprint</span>
            </button>
            <button
              onClick={() => setActiveTab('engineering')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'engineering'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-emerald-900'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>2. The Engineered 4-Layer Patch</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Nature's Biology */}
        {activeTab === 'biology' && (
          <div className="bg-white rounded-3xl border border-emerald-900/10 shadow-lg p-6 sm:p-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Visual Diagram Box */}
              <div className="lg:col-span-6 bg-gradient-to-b from-[#032318] to-[#01140d] rounded-2xl p-6 border border-emerald-900/60 text-white flex flex-col items-center justify-center min-h-[320px] shadow-inner relative">
                <div className="absolute top-3 left-4 text-[11px] font-mono text-lime-300 font-bold uppercase">
                  Evolutionary Nano-Architecture
                </div>

                {/* Gecko Foot to Spatula Zoom Illustration */}
                <svg className="w-72 h-52 text-emerald-400" viewBox="0 0 280 160" fill="none">
                  {/* Stem / Branching seta */}
                  <path d="M 50 140 C 70 90, 100 60, 140 40" stroke="#059669" strokeWidth="8" strokeLinecap="round" />
                  
                  {/* Nano branches */}
                  <path d="M 140 40 Q 170 25 210 20" stroke="#10b981" strokeWidth="3" />
                  <path d="M 140 40 Q 175 40 215 45" stroke="#10b981" strokeWidth="3" />
                  <path d="M 140 40 Q 170 60 210 70" stroke="#10b981" strokeWidth="3" />

                  {/* Triangular spatulae blades */}
                  <polygon points="210,20 225,18 218,10" fill="#6ee7b7" stroke="#d1fae5" strokeWidth="1" />
                  <polygon points="215,45 230,45 222,35" fill="#6ee7b7" stroke="#d1fae5" strokeWidth="1" />
                  <polygon points="210,70 225,72 218,80" fill="#6ee7b7" stroke="#d1fae5" strokeWidth="1" />

                  {/* Atomic contact line (<0.4 nm) */}
                  <line x1="235" y1="5" x2="235" y2="95" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 3" />
                  <text x="245" y="55" fill="#fef08a" fontSize="8" fontFamily="monospace" transform="rotate(90 245 55)">
                    SUBSTRATE ATOMS (&lt;0.4 nm)
                  </text>
                </svg>

                <div className="text-[11px] font-mono text-emerald-300 text-center mt-2">
                  Beta-keratin seta (~100 μm) branches into ~1,000 flat spatulae (~200 nm)
                </div>
              </div>

              {/* Explanatory Content */}
              <div className="lg:col-span-6 space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-emerald-700 uppercase">
                    The Biological Secret
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Billions of Nano-Contacts, Zero Liquid Glue
                  </h3>
                </div>

                {/* Important Truth Callout */}
                <div className="bg-amber-50 rounded-2xl p-3.5 border border-amber-200 text-xs text-amber-950 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong>Scientific Fact:</strong> Geckos do <em>not</em> create suction vacuum or secrete glue. Adhesion is powered by <strong>Van der Waals intermolecular attraction</strong>.
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                    <span><strong>Contact Splitting:</strong> Dividing a flat pad into millions of microscopic split hairs multiplies true atomic contact area by orders of magnitude.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                    <span><strong>Sub-Nanometer Coupling:</strong> When flexible tips seat within 0.4 nanometers of skin atoms, fluctuating electron clouds create instantaneous physical hold.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                    <span><strong>Directional Release:</strong> While shear grip is extremely strong, peeling at ~30° unzips the hairs with virtually zero pulling energy—eliminating skin pain.</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        )}

        {/* Tab 2: The Engineered Patch */}
        {activeTab === 'engineering' && (
          <div className="bg-white rounded-3xl border border-emerald-900/10 shadow-lg p-6 sm:p-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Visual Layer Architecture */}
              <div className="lg:col-span-6 space-y-3">
                <div className="bg-emerald-950/90 text-white p-3.5 rounded-2xl border border-emerald-500/50 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-xs">1</span>
                    <strong className="text-emerald-100">Protective Top Encapsulation</strong>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-300">Breathable PU (~150 μm)</span>
                </div>

                <div className="bg-green-950/90 text-white p-3.5 rounded-2xl border border-green-500/50 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center font-bold text-xs">2</span>
                    <strong className="text-green-100">Flexible Sensor &amp; BLE Telemetry</strong>
                  </div>
                  <span className="text-[11px] font-mono text-green-300">Flex-PCB (~120 μm)</span>
                </div>

                <div className="bg-teal-950/90 text-white p-3.5 rounded-2xl border border-teal-500/50 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-teal-600 flex items-center justify-center font-bold text-xs">3</span>
                    <strong className="text-teal-100">Soft Base Substrate Cushion</strong>
                  </div>
                  <span className="text-[11px] font-mono text-teal-300">PDMS Buffer (~350 μm)</span>
                </div>

                <div className="bg-emerald-900 text-white p-3.5 rounded-2xl border-2 border-lime-400 flex items-center justify-between text-xs shadow-md">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-lime-400 text-emerald-950 flex items-center justify-center font-bold text-xs">4</span>
                    <strong className="text-lime-200">Micro-Pillar Bio-Adhesive Layer</strong>
                  </div>
                  <span className="text-[11px] font-mono text-lime-300 font-bold">Mushroom PDMS (~80 μm)</span>
                </div>
              </div>

              {/* Engineering Details */}
              <div className="lg:col-span-6 space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-emerald-700 uppercase">
                    Translating Nature
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    The GeckoSkin 4-Layer Architecture
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  We use <strong>medical-grade PDMS silicone</strong> molded into high-density hexagonal micropillars (~14,000 pillars/cm²) featuring mushroom-shaped overhang caps that seat into skin wrinkles.
                </p>

                <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200/80 space-y-2">
                  <div className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>Key Engineering Benefits:</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-emerald-950">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span><strong>Zero Chemical Leaching:</strong> Inert polymer matrix leaves no residue</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span><strong>Skin Modulus Match:</strong> Soft elastomer (~1 MPa) flexes with movement</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span><strong>Multi-Day Reusability:</strong> Cleanable with saline to restore grip</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
