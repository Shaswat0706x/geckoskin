import React, { useState } from 'react';
import { BIO_ZOOM_LEVELS } from '../data/scientificData';
import { 
  ZoomIn, 
  AlertCircle, 
  ChevronRight, 
  Layers, 
  Leaf,
  Sprout,
  Compass
} from 'lucide-react';

export const BiologySection: React.FC = () => {
  const [selectedLevelId, setSelectedLevelId] = useState<string>('foot');

  const currentLevel = BIO_ZOOM_LEVELS.find(l => l.id === selectedLevelId) || BIO_ZOOM_LEVELS[0];

  return (
    <section id="biology" className="py-16 md:py-24 bg-[#f4f8f4] border-b border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-300 inline-flex items-center gap-1.5">
            <Leaf className="w-3.5 h-3.5 text-emerald-700" />
            <span>Section 03 • Evolutionary Biology</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Nature’s Nano-Engineered Footwear
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            The Tokay gecko (<em>Gekko gecko</em>) can sprint up vertical jungle leaves and glass canopies, supporting 130 Newtons of adhesive force without sticky chemical glues or suction cups.
          </p>
        </div>

        {/* Essential Scientific Correction Banner */}
        <div className="mb-12 bg-amber-50/90 border-2 border-amber-300/80 rounded-3xl p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-200 text-amber-900 flex items-center justify-center shrink-0">
              <AlertCircle className="w-6 h-6 text-amber-800" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-amber-950 flex items-center gap-2">
                <span>Critical Scientific Correction: Geckos Do NOT Use Vacuum Suction</span>
                <span className="text-xs font-mono font-normal bg-amber-200/80 px-2 py-0.5 rounded text-amber-900">
                  Biophysics Reality
                </span>
              </h3>
              <p className="text-sm text-amber-900 leading-relaxed">
                Popular myth assumes geckos hold foliage like suction cups. In 2000 &amp; 2002, landmark research by Autumn et al. proved that gecko adhesion functions perfectly in a full vacuum chamber and on dry hydrophobic surfaces. Their grip arises entirely from <strong>electrodynamic Van der Waals forces</strong> between millions of microscopic keratin hair tips and surface atoms.
              </p>
            </div>
          </div>
        </div>

        {/* Multi-Scale Interactive Zoom Explorer */}
        <div className="bg-white rounded-3xl border border-emerald-900/10 shadow-xl overflow-hidden">
          
          {/* Zoom Breadcrumbs / Scale Tabs */}
          <div className="bg-emerald-50/70 p-2 sm:p-3 border-b border-emerald-900/10 flex flex-wrap gap-2 items-center justify-between">
            <div className="flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-emerald-900 uppercase tracking-wider font-mono">
              <ZoomIn className="w-4 h-4 text-emerald-700" />
              <span>Multi-Scale Zoom Sequence:</span>
            </div>

            <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
              {BIO_ZOOM_LEVELS.map((level, idx) => (
                <button
                  key={level.id}
                  onClick={() => setSelectedLevelId(level.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                    selectedLevelId === level.id
                      ? 'bg-emerald-700 text-white font-bold shadow-xs'
                      : 'bg-white text-emerald-900 hover:bg-emerald-100/70 border border-emerald-200'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-emerald-900/10 flex items-center justify-center text-[10px] font-mono">
                    {idx + 1}
                  </span>
                  <span>{level.name.split(' ')[0]}</span>
                  <span className="text-[10px] opacity-75 hidden md:inline font-mono">
                    ({level.scale.split(' ')[0]})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Stage & Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 items-center">
            
            {/* Visual Anatomical Diagram Box in Deep Rainforest Canopy */}
            <div className="lg:col-span-6 bg-gradient-to-b from-[#032318] via-[#021f15] to-[#01160e] rounded-3xl p-6 relative overflow-hidden border border-emerald-900/80 flex flex-col items-center justify-center min-h-[380px] shadow-2xl">
              
              {/* Scale & Magnification Badge */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <span className="px-3 py-1 rounded-full bg-emerald-900/90 text-emerald-200 text-xs font-mono font-semibold border border-emerald-500/40">
                  Scale: {currentLevel.scale}
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-900/80 text-emerald-300 text-xs font-mono">
                  {currentLevel.magnification}
                </span>
              </div>

              {/* Dynamic SVG Visuals based on Level */}
              <div className="w-full flex items-center justify-center py-6">
                
                {/* Level 1: Macro Gecko Foot */}
                {currentLevel.id === 'foot' && (
                  <div className="text-center animate-in zoom-in-95 duration-300">
                    <svg className="w-64 h-64 text-emerald-400" viewBox="0 0 200 200" fill="none">
                      {/* Palm & Wrist */}
                      <path d="M80 170 C70 140, 70 120, 85 95 C95 80, 115 80, 125 95 C140 120, 140 140, 130 170 Z" fill="#065f46" stroke="#34d399" strokeWidth="3" />
                      {/* Digit 1 */}
                      <path d="M85 95 C70 85, 45 75, 30 65 C25 60, 30 50, 40 55 C55 65, 75 75, 90 90" stroke="#34d399" strokeWidth="8" strokeLinecap="round" />
                      {/* Digit 2 */}
                      <path d="M90 85 C80 65, 65 40, 60 20 C60 10, 70 10, 75 20 C85 40, 95 65, 100 80" stroke="#34d399" strokeWidth="9" strokeLinecap="round" />
                      {/* Digit 3 (Middle) */}
                      <path d="M105 80 C105 55, 105 30, 105 10 C105 2, 115 2, 115 10 C115 30, 115 55, 115 80" stroke="#4ade80" strokeWidth="9" strokeLinecap="round" />
                      {/* Digit 4 */}
                      <path d="M120 85 C130 65, 145 40, 150 20 C150 10, 140 10, 135 20 C125 40, 115 65, 110 80" stroke="#34d399" strokeWidth="9" strokeLinecap="round" />
                      {/* Digit 5 */}
                      <path d="M125 95 C140 85, 165 75, 180 65 C185 60, 180 50, 170 55 C155 65, 135 75, 120 90" stroke="#34d399" strokeWidth="8" strokeLinecap="round" />
                      
                      {/* Lamellae ridges on digits */}
                      {[25, 40, 55, 70].map(y => (
                        <line key={y} x1="100" y1={y} x2="120" y2={y} stroke="#d1fae5" strokeWidth="2" strokeLinecap="round" />
                      ))}
                    </svg>
                    <div className="text-emerald-300 text-xs font-mono mt-2">
                      5 Flexible digits with hyper-extensible joints
                    </div>
                  </div>
                )}

                {/* Level 2: Toe Pad & Lamellae */}
                {currentLevel.id === 'lamellae' && (
                  <div className="text-center animate-in zoom-in-95 duration-300 w-full">
                    <svg className="w-72 h-60" viewBox="0 0 280 180" fill="none">
                      {/* Toe pad outline */}
                      <rect x="40" y="20" width="200" height="140" rx="20" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
                      {/* Overlapping Lamellae flaps */}
                      {[35, 60, 85, 110, 135].map((y, i) => (
                        <g key={i}>
                          <path d={`M 50 ${y} Q 140 ${y+12} 230 ${y}`} stroke="#4ade80" strokeWidth="5" fill="none" strokeLinecap="round" />
                          {/* Micro-hairs emerging from ridge edge */}
                          {Array.from({ length: 15 }).map((_, j) => (
                            <line 
                              key={j} 
                              x1={60 + j * 11} 
                              y1={y + 5} 
                              x2={62 + j * 11} 
                              y2={y + 12} 
                              stroke="#d1fae5" 
                              strokeWidth="1.5" 
                            />
                          ))}
                        </g>
                      ))}
                    </svg>
                    <div className="text-emerald-300 text-xs font-mono mt-2">
                      Lamellae ridges peel sequentially like unzipping tape
                    </div>
                  </div>
                )}

                {/* Level 3: Setae Array */}
                {currentLevel.id === 'setae' && (
                  <div className="text-center animate-in zoom-in-95 duration-300 w-full">
                    <svg className="w-80 h-60" viewBox="0 0 300 180" fill="none">
                      {/* Epidermal base */}
                      <rect x="20" y="145" width="260" height="25" rx="6" fill="#064e3b" />
                      <text x="150" y="162" fill="#a7f3d0" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                        EPIDERMAL BASE (~14,400 setae / mm²)
                      </text>

                      {/* Beta-keratin curved stalk setae */}
                      {[40, 75, 110, 145, 180, 215, 250].map((x, i) => (
                        <g key={i}>
                          {/* Curved stalk */}
                          <path 
                            d={`M ${x} 145 C ${x+15} 95, ${x-5} 55, ${x+20} 25`} 
                            stroke="#34d399" 
                            strokeWidth="5" 
                            fill="none" 
                            strokeLinecap="round" 
                          />
                          {/* Branching apex */}
                          <path d={`M ${x+20} 25 Q ${x+10} 15 ${x} 12`} stroke="#6ee7b7" strokeWidth="2" fill="none" />
                          <path d={`M ${x+20} 25 Q ${x+25} 12 ${x+30} 10`} stroke="#6ee7b7" strokeWidth="2" fill="none" />
                          <path d={`M ${x+20} 25 Q ${x+20} 14 ${x+20} 8`} stroke="#6ee7b7" strokeWidth="2" fill="none" />
                        </g>
                      ))}
                    </svg>
                    <div className="text-emerald-300 text-xs font-mono mt-2">
                      Curved beta-keratin stalks bend elastically to bridge microscopic roughness
                    </div>
                  </div>
                )}

                {/* Level 4: Spatulae Terminals */}
                {currentLevel.id === 'spatulae' && (
                  <div className="text-center animate-in zoom-in-95 duration-300 w-full">
                    <svg className="w-80 h-60" viewBox="0 0 300 180" fill="none">
                      {/* Distal branch */}
                      <path d="M 150 160 Q 150 110 150 80" stroke="#047857" strokeWidth="8" strokeLinecap="round" />
                      
                      {/* Fan-out nano branches */}
                      <path d="M 150 80 Q 110 50 70 35" stroke="#10b981" strokeWidth="3" />
                      <path d="M 150 80 Q 130 45 115 30" stroke="#10b981" strokeWidth="3" />
                      <path d="M 150 80 Q 160 45 175 30" stroke="#10b981" strokeWidth="3" />
                      <path d="M 150 80 Q 190 50 230 35" stroke="#10b981" strokeWidth="3" />

                      {/* Triangular flattened spatula blades */}
                      <polygon points="60,35 80,35 70,20" fill="#6ee7b7" stroke="#d1fae5" strokeWidth="1" />
                      <polygon points="105,30 125,30 115,15" fill="#6ee7b7" stroke="#d1fae5" strokeWidth="1" />
                      <polygon points="165,30 185,30 175,15" fill="#6ee7b7" stroke="#d1fae5" strokeWidth="1" />
                      <polygon points="220,35 240,35 230,20" fill="#6ee7b7" stroke="#d1fae5" strokeWidth="1" />

                      {/* Target substrate line */}
                      <line x1="30" y1="12" x2="270" y2="12" stroke="#f59e0b" strokeWidth="3" strokeDasharray="3 3" />
                      <text x="150" y="6" fill="#fde68a" fontSize="8" fontFamily="monospace" textAnchor="middle">
                        SUBSTRATE ATOMS (GAP &lt; 1 nm)
                      </text>
                    </svg>
                    <div className="text-emerald-300 text-xs font-mono mt-2">
                      Spoon-shaped triangular blades (~200 nm) conform to molecular contours
                    </div>
                  </div>
                )}

                {/* Level 5: Van der Waals Atomic Force */}
                {currentLevel.id === 'vdw' && (
                  <div className="text-center animate-in zoom-in-95 duration-300 w-full">
                    <svg className="w-80 h-60" viewBox="0 0 300 180" fill="none">
                      {/* Spatula Keratin Molecule row */}
                      <g>
                        <text x="150" y="24" fill="#6ee7b7" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                          SPATULA ATOMS (FLUCTUATING DIPOLES δ⁺ / δ⁻)
                        </text>
                        {[50, 90, 130, 170, 210, 250].map((x, i) => (
                          <g key={i}>
                            <circle cx={x} cy="45" r="14" fill="#047857" stroke="#34d399" strokeWidth="2" />
                            <text x={x} y="49" fill="#ecfdf5" fontSize="9" fontFamily="monospace" textAnchor="middle">
                              {i % 2 === 0 ? 'δ⁺' : 'δ⁻'}
                            </text>
                          </g>
                        ))}
                      </g>

                      {/* Intermolecular force lines (Van der Waals) */}
                      {[50, 90, 130, 170, 210, 250].map((x, i) => (
                        <g key={i}>
                          <line x1={x} y1="62" x2={x} y2="108" stroke="#fcd34d" strokeWidth="2" strokeDasharray="2 3" />
                          <circle cx={x} cy="85" r="3" fill="#f59e0b" className="animate-ping" />
                        </g>
                      ))}

                      {/* Substrate atom row */}
                      <g>
                        {[50, 90, 130, 170, 210, 250].map((x, i) => (
                          <g key={i}>
                            <circle cx={x} cy="125" r="14" fill="#78350f" stroke="#f59e0b" strokeWidth="2" />
                            <text x={x} y="129" fill="#fef3c7" fontSize="9" fontFamily="monospace" textAnchor="middle">
                              {i % 2 === 0 ? 'δ⁻' : 'δ⁺'}
                            </text>
                          </g>
                        ))}
                        <text x="150" y="160" fill="#fcd34d" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                          SUBSTRATE ATOMS (INDUCED COMPLEMENTARY DIPOLES)
                        </text>
                      </g>
                    </svg>
                    <div className="text-amber-300 text-xs font-mono mt-1">
                      Quantum electrodynamic London dispersion forces (~0.4 nm distance)
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom Nav Helper */}
              <div className="w-full flex items-center justify-between pt-2 border-t border-emerald-900/60 text-[11px] text-emerald-300/80 font-mono">
                <span>Click tabs above to step through scale</span>
                <span className="text-emerald-400">10 mm ➔ 0.4 nm Zoom</span>
              </div>
            </div>

            {/* Scientific Explanation Column */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 font-mono flex items-center gap-1.5">
                  <Sprout className="w-3.5 h-3.5" />
                  <span>Scale Level {BIO_ZOOM_LEVELS.findIndex(l => l.id === currentLevel.id) + 1} of 5</span>
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  {currentLevel.name}
                </h3>
              </div>

              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {currentLevel.description}
              </p>

              {/* Key Morphological Structures */}
              <div className="bg-[#f7faf7] rounded-2xl p-4 border border-emerald-900/10">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 mb-2.5 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-700" />
                  Key Biological Features:
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                  {currentLevel.structures.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Physical Insight Callout */}
              <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-4">
                <div className="text-xs font-mono font-bold text-emerald-900 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-emerald-700" />
                  Biomechanics Insight:
                </div>
                <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed font-medium">
                  {currentLevel.keyInsight}
                </p>
                <div className="mt-2 text-xs text-emerald-800 font-mono">
                  <strong>Physics Role:</strong> {currentLevel.physicsRole}
                </div>
              </div>

              {/* Stepper Buttons */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => {
                    const currentIndex = BIO_ZOOM_LEVELS.findIndex(l => l.id === selectedLevelId);
                    if (currentIndex > 0) setSelectedLevelId(BIO_ZOOM_LEVELS[currentIndex - 1].id);
                  }}
                  disabled={selectedLevelId === BIO_ZOOM_LEVELS[0].id}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-emerald-200 text-slate-700 hover:bg-emerald-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  ← Zoom Out
                </button>

                <button
                  onClick={() => {
                    const currentIndex = BIO_ZOOM_LEVELS.findIndex(l => l.id === selectedLevelId);
                    if (currentIndex < BIO_ZOOM_LEVELS.length - 1) setSelectedLevelId(BIO_ZOOM_LEVELS[currentIndex + 1].id);
                  }}
                  disabled={selectedLevelId === BIO_ZOOM_LEVELS[BIO_ZOOM_LEVELS.length - 1].id}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1.5"
                >
                  <span>Zoom Deeper</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
