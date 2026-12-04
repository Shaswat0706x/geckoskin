import React, { useState } from 'react';
import { SURFACE_CONDITIONS } from '../../data/scientificData';
import type { SurfaceCondition } from '../../types';
import { 
  Info,
  Leaf
} from 'lucide-react';

export const SurfaceConditionSim: React.FC = () => {
  const [selectedCondition, setSelectedCondition] = useState<SurfaceCondition>('dry');

  const currentData = SURFACE_CONDITIONS[selectedCondition];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-600" />
            <span>Experiment B: Epidermal Surface Condition Sensitivity</span>
          </h4>
          <p className="text-xs text-slate-500">
            Select skin boundary conditions to evaluate impact on interfacial intimacy and Van der Waals coupling.
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-950 border border-amber-200">
          <Info className="w-3.5 h-3.5 text-amber-700" />
          <span>Illustrative Sensitivity Model</span>
        </div>
      </div>

      {/* Surface Selector Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {(Object.keys(SURFACE_CONDITIONS) as SurfaceCondition[]).map((condKey) => {
          const item = SURFACE_CONDITIONS[condKey];
          const isSelected = selectedCondition === condKey;
          return (
            <button
              key={condKey}
              onClick={() => setSelectedCondition(condKey)}
              className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/80 shadow-sm ring-2 ring-emerald-500/20'
                  : 'border-emerald-900/10 bg-white hover:bg-emerald-50/40 text-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-900">
                    {item.title.split(' ')[0]}
                  </span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                    item.statusBadge === 'Optimal' ? 'bg-emerald-100 text-emerald-900' :
                    item.statusBadge === 'Degraded' ? 'bg-amber-100 text-amber-900' :
                    item.statusBadge === 'Severe Degradation' ? 'bg-rose-100 text-rose-900' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {item.statusBadge}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500">
                  {item.conditionName}
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-emerald-900/10 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-mono text-[10px]">Efficiency (η):</span>
                <span className="font-mono font-bold text-emerald-800">
                  {(item.contactEfficiency * 100).toFixed(0)}%
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Surface Details & Microscopic Graphic Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Dynamic Graphic Display of Interface in Deep Jungle Tones */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#032318] to-[#01140d] rounded-3xl p-6 border border-emerald-900/60 text-center relative overflow-hidden min-h-[260px] flex flex-col justify-between shadow-xl">
          <div className="flex items-center justify-between text-xs font-mono text-emerald-300">
            <span>MICROSCOPIC INTERFACE</span>
            <span className="text-lime-300 font-bold">η = {currentData.contactEfficiency}</span>
          </div>

          <div className="py-4 flex items-center justify-center">
            <svg className="w-64 h-36" viewBox="0 0 240 120" fill="none">
              <rect x="20" y="10" width="200" height="15" rx="3" fill="#065f46" />
              
              {[40, 70, 100, 130, 160, 190].map((x, i) => (
                <g key={i}>
                  <line x1={x} y1="25" x2={x} y2="60" stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
                  <ellipse cx={x} cy="63" rx="7" ry="2.5" fill="#a7f3d0" />
                </g>
              ))}

              {selectedCondition === 'damp' && (
                <g>
                  {[45, 105, 165].map((x, i) => (
                    <circle key={i} cx={x} cy="68" r="6" fill="#38bdf8" opacity="0.8" />
                  ))}
                  <text x="120" y="80" fill="#38bdf8" fontSize="8" fontFamily="monospace" textAnchor="middle">
                    HYDROPHOBIC WATER MICRO-BEADS
                  </text>
                </g>
              )}

              {selectedCondition === 'oily' && (
                <g>
                  <rect x="20" y="65" width="200" height="8" rx="2" fill="#ca8a04" opacity="0.8" />
                  <text x="120" y="72" fill="#fef08a" fontSize="8" fontFamily="monospace" textAnchor="middle">
                    VISCOUS SEBUM LIPID FILM
                  </text>
                </g>
              )}

              {selectedCondition === 'rough' && (
                <g>
                  <line x1="70" y1="50" x2="65" y2="80" stroke="#78350f" strokeWidth="4" />
                  <line x1="160" y1="48" x2="165" y2="82" stroke="#78350f" strokeWidth="4" />
                  <text x="120" y="80" fill="#fed7aa" fontSize="8" fontFamily="monospace" textAnchor="middle">
                    HAIR FOLLICLES ELEVATING PATCH
                  </text>
                </g>
              )}

              {selectedCondition === 'dry' && (
                <g>
                  {[40, 70, 100, 130, 160, 190].map((x, i) => (
                    <line key={i} x1={x} y1="66" x2={x} y2="76" stroke="#86efac" strokeWidth="1.5" strokeDasharray="1 2" />
                  ))}
                  <text x="120" y="74" fill="#86efac" fontSize="8" fontFamily="monospace" textAnchor="middle">
                    DIRECT SUB-NANOMETER COUPLING
                  </text>
                </g>
              )}

              <rect x="20" y="85" width="200" height="25" rx="3" fill="#78350f" />
              <text x="120" y="101" fill="#fed7aa" fontSize="8" fontFamily="monospace" textAnchor="middle">
                HUMAN STRATUM CORNEUM
              </text>
            </svg>
          </div>

          <div className="text-[11px] text-emerald-300 font-mono">
            {currentData.title}
          </div>
        </div>

        {/* Detailed Scientific Diagnostics */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-emerald-900/10 shadow-2xs space-y-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase text-emerald-800 mb-1">
              Interfacial Physics Diagnosis:
            </div>
            <h5 className="text-lg font-bold text-slate-900">
              {currentData.conditionName}
            </h5>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {currentData.description}
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="bg-[#f7faf7] p-3 rounded-xl border border-emerald-900/10">
              <strong className="text-slate-800">Microscopic Barrier:</strong> {currentData.microscopicMechanism}
            </div>

            <div className="bg-[#f7faf7] p-3 rounded-xl border border-emerald-900/10">
              <strong className="text-slate-800">Impact on Hold:</strong> {currentData.impactOnAdhesion}
            </div>

            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-emerald-950">
              <strong>Recommended Clinical Preparation:</strong> {currentData.recommendedPrep}
            </div>
          </div>

        </div>

      </div>

      <div className="text-[11px] text-slate-400 font-mono text-center">
        * Educational qualitative model: Contact efficiency multipliers (η) are research approximations, not clinical test certificates.
      </div>
    </div>
  );
};
