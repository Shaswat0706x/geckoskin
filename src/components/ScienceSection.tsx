import React, { useState } from 'react';
import { 
  RotateCcw, 
  ArrowRight, 
  Leaf,
  Sprout,
  Compass
} from 'lucide-react';

export const ScienceSection: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [peelAngle, setPeelAngle] = useState<number>(30); // 0 to 90 degrees

  const steps = [
    {
      num: 1,
      title: '1. Approach & Alignment',
      subtitle: 'Approaching the Epidermal Substrate',
      description: 'The microstructured patch is brought into proximity with human skin. Millions of flexible polymer micro-pillars bend independently, accommodating natural macroscopic skin wrinkles and surface roughness.',
      physicsText: 'Elastic bending modulus allows conformal alignment without high compressive force.'
    },
    {
      num: 2,
      title: '2. Intimate Molecular Contact',
      subtitle: 'Sub-Nanometer Proximity (<0.4 nm)',
      description: 'Under gentle initial pressure (~0.1 N/cm²), the flattened spatulate tips seat flush against skin keratinocytes, reducing the intermolecular gap below 4 Angstroms (0.4 nanometers).',
      physicsText: 'Contact splitting multiplies atomic perimeter and maximizes intimate surface area.'
    },
    {
      num: 3,
      title: '3. Van der Waals Dipole Coupling',
      subtitle: 'Electrodynamic London Dispersion Forces',
      description: 'Transient electron cloud fluctuations in the PDMS polymer induce complementary polarization dipoles in the skin cells. These electrodynamic forces operate universally without chemical glue.',
      physicsText: 'Instantaneous London dispersion attraction scales with ~1/r⁶ atomic separation.'
    },
    {
      num: 4,
      title: '4. Collective Force Multiplication',
      subtitle: 'Summing Weak Nano-Bonds to Macro-Grip',
      description: 'While each individual pillar contact point generates a microscopic force (~10 to 40 nN), multiplying by tens of thousands of pillars per square centimeter creates robust holding capacity (up to 2–5 N/cm²).',
      physicsText: 'F_total = Σ f_micro. High shear capacity supports vertical sensor payload effortlessly.'
    },
    {
      num: 5,
      title: '5. Anisotropic Peeling Detachment',
      subtitle: 'Direction-Dependent Release (~30° Angle)',
      description: 'Unlike chemical glues that resist removal uniformly, gecko adhesion is anisotropic. Tilting the patch to a peel angle (~30°) peels rows sequentially like a zipper, requiring near-zero force and zero skin pain.',
      physicsText: 'Peel fracture energy G = F/w × (1 - cos θ). At ~30° peel angle, detachment energy is minimal.'
    }
  ];

  const relativePeelDifficulty = Math.max(5, Math.round(100 * Math.cos((peelAngle * Math.PI) / 180)));

  return (
    <section id="science" className="py-16 md:py-24 bg-white border-b border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
            <Leaf className="w-3.5 h-3.5 text-emerald-600" />
            <span>Section 04 • Biophysical Mechanics</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How Dry Physical Adhesion Works
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            From molecular electron clouds to macroscopic sensor retention: examine the 5 sequential phases that make dry adhesion reversible and pain-free.
          </p>
        </div>

        {/* 5-Step Interactive Mechanism Stepper */}
        <div className="bg-[#f7faf7] rounded-3xl border border-emerald-900/10 p-6 sm:p-8 mb-14 shadow-sm">
          
          {/* Controls & Stepper Pills */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 pb-6 border-b border-emerald-900/10">
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sprout className="w-5 h-5 text-emerald-700" />
                <span>Phase-by-Phase Adhesion Cycle</span>
              </h3>
              <p className="text-xs text-slate-500">
                Step through the physical engagement sequence
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (currentStep < 5) setCurrentStep(currentStep + 1);
                  else setCurrentStep(1);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-700 text-white hover:bg-emerald-800 shadow-xs cursor-pointer"
              >
                <span>Advance Next Phase ({currentStep}/5)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setCurrentStep(1)}
                className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-emerald-100/70 border border-emerald-200 transition-colors"
                title="Reset to Step 1"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Stepper Navigation Progress Bar */}
          <div className="grid grid-cols-5 gap-2 mb-8">
            {steps.map((st) => (
              <button
                key={st.num}
                onClick={() => setCurrentStep(st.num)}
                className={`text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                  currentStep === st.num
                    ? 'bg-white border-emerald-500 shadow-sm ring-2 ring-emerald-500/20'
                    : 'bg-white/70 border-emerald-900/10 hover:bg-white text-slate-500'
                }`}
              >
                <div className="text-[10px] font-mono font-bold text-emerald-700 uppercase">
                  Step 0{st.num}
                </div>
                <div className="text-xs font-bold text-slate-900 truncate">
                  {st.title.split('. ')[1]}
                </div>
              </button>
            ))}
          </div>

          {/* Interactive Visual Stage in Deep Forest Hue */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Dynamic Stage Canvas Graphic */}
            <div className="lg:col-span-7 bg-gradient-to-b from-[#032318] to-[#01140c] rounded-3xl p-6 border border-emerald-900/60 min-h-[300px] flex flex-col items-center justify-center relative overflow-hidden shadow-xl">
              
              <div className="absolute top-4 left-4 text-xs font-mono text-emerald-300 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-700/60">
                Visual Simulation • Stage {currentStep}: {steps[currentStep - 1].subtitle}
              </div>

              {/* Dynamic SVG Visuals */}
              <div className="w-full flex items-center justify-center py-6">
                
                {/* Step 1: Approach */}
                {currentStep === 1 && (
                  <div className="w-full text-center animate-in fade-in duration-300">
                    <svg className="w-72 h-48" viewBox="0 0 280 180" fill="none">
                      <rect x="20" y="20" width="240" height="20" rx="4" fill="#065f46" />
                      <text x="140" y="34" fill="#d1fae5" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">PATCH ELASTOMER DESCENDING ↓</text>
                      
                      {[40, 80, 120, 160, 200, 240].map((x, i) => (
                        <g key={i}>
                          <line x1={x} y1="40" x2={x} y2="80" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
                          <circle cx={x} cy="82" r="5" fill="#6ee7b7" />
                        </g>
                      ))}

                      <path d="M 140 92 L 140 110 M 135 105 L 140 110 L 145 105" stroke="#f59e0b" strokeWidth="2" />

                      <path d="M 20 140 Q 60 135 100 142 T 180 138 T 260 141 L 260 170 L 20 170 Z" fill="#78350f" />
                      <text x="140" y="160" fill="#fef3c7" fontSize="9" fontFamily="monospace" textAnchor="middle">EPIDERMAL SKIN STRATUM CORNEUM</text>
                    </svg>
                    <div className="text-emerald-300 text-xs font-mono mt-1">
                      Pillars approaching irregular skin contours under gentle normal preload
                    </div>
                  </div>
                )}

                {/* Step 2: Contact */}
                {currentStep === 2 && (
                  <div className="w-full text-center animate-in fade-in duration-300">
                    <svg className="w-72 h-48" viewBox="0 0 280 180" fill="none">
                      <rect x="20" y="45" width="240" height="20" rx="4" fill="#065f46" />
                      
                      {[40, 80, 120, 160, 200, 240].map((x, i) => (
                        <g key={i}>
                          <path d={`M ${x} 65 Q ${x+8} 85 ${x+12} 115`} stroke="#34d399" strokeWidth="6" fill="none" strokeLinecap="round" />
                          <ellipse cx={x+14} cy="116" rx="9" ry="3" fill="#6ee7b7" />
                        </g>
                      ))}

                      <rect x="20" y="117" width="240" height="45" rx="4" fill="#78350f" />
                      <text x="140" y="142" fill="#fef3c7" fontSize="9" fontFamily="monospace" textAnchor="middle">
                        CONFORMAL INTERFACIAL CONTACT (&lt;0.4 nm)
                      </text>
                    </svg>
                    <div className="text-emerald-300 text-xs font-mono mt-1">
                      Elastic bending conforms tips flush against microscopic epidermal valleys
                    </div>
                  </div>
                )}

                {/* Step 3: Van der Waals */}
                {currentStep === 3 && (
                  <div className="w-full text-center animate-in fade-in duration-300">
                    <svg className="w-72 h-48" viewBox="0 0 280 180" fill="none">
                      <rect x="20" y="30" width="240" height="25" rx="4" fill="#065f46" />
                      
                      {[50, 95, 140, 185, 230].map((x, i) => (
                        <g key={i}>
                          <circle cx={x} cy="75" r="12" fill="#059669" />
                          <text x={x} y="79" fill="#fff" fontSize="8" fontFamily="monospace" textAnchor="middle">δ⁺ / δ⁻</text>
                          
                          <line x1={x} y1="88" x2={x} y2="108" stroke="#f59e0b" strokeWidth="2" strokeDasharray="2 2" className="animate-pulse" />
                          
                          <circle cx={x} cy="120" r="12" fill="#92400e" />
                          <text x={x} y="124" fill="#fef3c7" fontSize="8" fontFamily="monospace" textAnchor="middle">δ⁻ / δ⁺</text>
                        </g>
                      ))}

                      <text x="140" y="155" fill="#fcd34d" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                        ELECTRODYNAMIC LONDON DISPERSION BONDS
                      </text>
                    </svg>
                    <div className="text-amber-300 text-xs font-mono mt-1">
                      Quantum dipole fluctuations generate instantaneous attractive force
                    </div>
                  </div>
                )}

                {/* Step 4: Collective Grip */}
                {currentStep === 4 && (
                  <div className="w-full text-center animate-in fade-in duration-300">
                    <svg className="w-72 h-48" viewBox="0 0 280 180" fill="none">
                      <rect x="30" y="30" width="220" height="90" rx="10" fill="#065f46" stroke="#34d399" strokeWidth="2" />
                      
                      <text x="140" y="55" fill="#d1fae5" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                        COLLECTIVE MULTIPLICATION
                      </text>
                      
                      <text x="140" y="75" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle">
                        ~14,000 PILLARS × 40 nN = ~0.56 N / cm²
                      </text>

                      <g>
                        <line x1="140" y1="120" x2="140" y2="155" stroke="#4ade80" strokeWidth="4" />
                        <polygon points="135,150 140,165 145,150" fill="#4ade80" />
                        <text x="175" y="145" fill="#4ade80" fontSize="10" fontFamily="monospace" fontWeight="bold">
                          F_load = m · g
                        </text>
                      </g>
                    </svg>
                    <div className="text-emerald-300 text-xs font-mono mt-1">
                      Individually weak molecular forces sum to support multi-gram sensors easily
                    </div>
                  </div>
                )}

                {/* Step 5: Peeling */}
                {currentStep === 5 && (
                  <div className="w-full text-center animate-in fade-in duration-300">
                    <svg className="w-72 h-48" viewBox="0 0 280 180" fill="none">
                      <g transform="rotate(-25 50 130)">
                        <rect x="50" y="70" width="180" height="15" rx="3" fill="#065f46" />
                        <text x="140" y="81" fill="#d1fae5" fontSize="8" fontFamily="monospace" textAnchor="middle">
                          PEELING ANGLE θ ≈ 30°
                        </text>
                        {[70, 100, 130, 160, 190].map((x, i) => (
                          <line key={i} x1={x} y1="85" x2={x} y2="105" stroke="#34d399" strokeWidth="4" strokeLinecap="round" />
                        ))}
                      </g>

                      <rect x="20" y="135" width="240" height="30" rx="4" fill="#78350f" />
                      <text x="140" y="153" fill="#fef3c7" fontSize="9" fontFamily="monospace" textAnchor="middle">
                        EPIDERMIS INTACT — ZERO STRIPPING &amp; ZERO GLUE RESIDUE
                      </text>
                    </svg>
                    <div className="text-emerald-300 text-xs font-mono mt-1">
                      Zipper-like sequential release requires negligible work, preventing tissue trauma
                    </div>
                  </div>
                )}

              </div>

              {/* Status bar */}
              <div className="w-full pt-2 border-t border-emerald-900/60 flex items-center justify-between text-[11px] text-emerald-300/80 font-mono">
                <span>Phase {currentStep} of 5</span>
                <span className="text-emerald-400">Reversible Biomimetic Cycle</span>
              </div>
            </div>

            {/* Scientific Explanation Column */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 font-mono">
                  Mechanics Detail
                </span>
                <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                  {steps[currentStep - 1].title}
                </h4>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {steps[currentStep - 1].description}
              </p>

              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                <div className="text-xs font-mono font-bold text-emerald-900 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-emerald-700" />
                  Governing Physical Law:
                </div>
                <div className="text-xs sm:text-sm text-emerald-800 font-mono font-semibold">
                  {steps[currentStep - 1].physicsText}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    if (currentStep < 5) setCurrentStep(currentStep + 1);
                    else setCurrentStep(1);
                  }}
                  className="w-full py-2.5 rounded-xl text-sm font-semibold bg-emerald-800 text-white hover:bg-emerald-900 transition-colors shadow-xs cursor-pointer"
                >
                  {currentStep === 5 ? 'Restart Adhesion Cycle' : 'Explore Next Step →'}
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* Interactive Peel Angle Demonstration */}
        <div className="bg-[#f7faf7] rounded-3xl border border-emerald-900/10 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-3">
              <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-100/80 px-2.5 py-0.5 rounded-full">
                Mechanical Anisotropy
              </span>
              <h3 className="text-2xl font-bold text-slate-900">
                Peel Angle Dependence: Strong Hold vs Effortless Removal
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Gecko feet attach firmly under shear load parallel to the surface (0° angle) but release effortlessly when peeled at angles greater than ~30°. 
                Try adjusting the peel slider to see how detachment resistance drops dramatically!
              </p>

              {/* Slider Control */}
              <div className="bg-white p-4 rounded-2xl border border-emerald-900/10 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700">Peel Detachment Angle (θ):</span>
                  <span className="font-mono text-emerald-800 font-bold text-sm bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
                    {peelAngle}°
                  </span>
                </div>
                
                <input 
                  type="range" 
                  min="0" 
                  max="90" 
                  value={peelAngle}
                  onChange={(e) => setPeelAngle(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />

                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>0° (Parallel Shear Grip)</span>
                  <span className="text-emerald-700 font-bold">30° (Gecko Detach)</span>
                  <span>90° (Normal Pull-Off)</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-emerald-900/10 shadow-xs flex flex-col justify-between h-full">
              <div>
                <div className="text-xs font-mono font-bold uppercase text-slate-500 mb-1">
                  Kendall Peel Model Prediction:
                </div>
                <div className="text-2xl font-extrabold text-slate-900 mb-2">
                  {peelAngle < 15 ? (
                    <span className="text-emerald-700">Maximum Shear Holding Power</span>
                  ) : peelAngle <= 45 ? (
                    <span className="text-green-600">Optimal Effortless Peeling (~30°)</span>
                  ) : (
                    <span className="text-slate-700">Low Normal Fracture Resistance</span>
                  )}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {peelAngle < 15
                    ? 'At low angles parallel to skin, all micro-pillars share tensile and shear stress simultaneously, generating maximum resistance against falling sensor payloads.'
                    : peelAngle <= 45
                    ? 'At the natural ~30° gecko peeling angle, fracture energy concentrates on just a single row of pillars at a time. The patch unzips with virtually zero skin pulling force.'
                    : 'Normal tensile pull-off creates rapid crack propagation along pillar mushroom edges, resulting in detachment.'}
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="space-y-1.5 pt-3 border-t border-slate-100">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-600">Relative Resistance to Peeling:</span>
                  <span className="font-mono font-bold text-emerald-800">{relativePeelDifficulty}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-lime-500 transition-all duration-200" 
                    style={{ width: `${relativePeelDifficulty}%` }}
                  />
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
