import React, { useState } from 'react';
import { RefreshCw, Leaf } from 'lucide-react';

export const ReusabilitySim: React.FC = () => {
  const [cycleCount, setCycleCount] = useState<number>(30); // 1 to 100
  const [withCleaning, setWithCleaning] = useState<boolean>(true);

  const calculateAdhesionPercent = (cycles: number, cleaned: boolean) => {
    if (cleaned) {
      return Math.max(40, Math.round(100 - cycles * 0.22));
    } else {
      return Math.max(10, Math.round(100 * Math.exp(-0.045 * cycles)));
    }
  };

  const currentEfficiency = calculateAdhesionPercent(cycleCount, withCleaning);

  const generateCurvePoints = (cleaned: boolean) => {
    const points: string[] = [];
    for (let c = 0; c <= 100; c += 5) {
      const eff = calculateAdhesionPercent(c, cleaned);
      const x = 30 + (c / 100) * 240;
      const y = 130 - (eff / 100) * 110;
      points.push(`${x},${y}`);
    }
    return points.join(' ');
  };

  const currentX = 30 + (cycleCount / 100) * 240;
  const currentY = 130 - (currentEfficiency / 100) * 110;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-600" />
            <span>Experiment E: Reusability Cycles &amp; Cleaning Maintenance</span>
          </h4>
          <p className="text-xs text-slate-500">
            Simulate cyclic attach-detach wear and compare maintained vs fouled micropillar interfaces.
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300">
          <RefreshCw className="w-3.5 h-3.5 text-emerald-700" />
          <span>Cyclic Longevity Model</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Controls Column */}
        <div className="lg:col-span-5 bg-white p-5 rounded-3xl border border-emerald-900/10 space-y-4 shadow-sm">
          
          {/* Cycle Slider */}
          <div className="bg-[#f7faf7] p-4 rounded-2xl border border-emerald-900/10 space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">Attachment / Removal Cycles:</span>
              <span className="font-mono text-emerald-800 font-bold bg-white px-2.5 py-0.5 rounded-lg border border-emerald-200">
                {cycleCount} Cycles
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="100" 
              value={cycleCount}
              onChange={(e) => setCycleCount(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>1 Cycle (New)</span>
              <span>50 Cycles</span>
              <span>100 Cycles</span>
            </div>
          </div>

          {/* Cleaning Maintenance Toggle */}
          <div className="bg-[#f7faf7] p-4 rounded-2xl border border-emerald-900/10 space-y-2">
            <label className="text-xs font-semibold text-slate-700 block">
              Maintenance Protocol:
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium">
              <button
                onClick={() => setWithCleaning(true)}
                className={`py-2 px-3 rounded-xl border transition-all cursor-pointer ${
                  withCleaning 
                    ? 'bg-emerald-700 text-white font-bold border-emerald-700 shadow-xs' 
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50'
                }`}
              >
                ✓ Routine Saline Rinse
              </button>
              <button
                onClick={() => setWithCleaning(false)}
                className={`py-2 px-3 rounded-xl border transition-all cursor-pointer ${
                  !withCleaning 
                    ? 'bg-amber-600 text-white font-bold border-amber-600 shadow-xs' 
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
                }`}
              >
                ✕ Without Cleaning (Fouled)
              </button>
            </div>
          </div>

          <div className="bg-[#f7faf7] p-4 rounded-2xl border border-emerald-900/10">
            <div className="text-xs text-slate-500 font-mono uppercase mb-1">
              Retained Shear Adhesion:
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl font-black font-mono ${
                currentEfficiency >= 75 ? 'text-emerald-600' :
                currentEfficiency >= 50 ? 'text-amber-600' : 'text-rose-600'
              }`}>
                {currentEfficiency}%
              </span>
              <span className="text-xs text-slate-500">of original baseline capacity</span>
            </div>
          </div>

        </div>

        {/* Dynamic Degradation Chart in Forest Theme */}
        <div className="lg:col-span-7 bg-gradient-to-b from-[#032318] to-[#01140d] p-6 rounded-3xl border border-emerald-900/60 text-white space-y-3 shadow-xl">
          <div className="flex items-center justify-between text-xs font-mono text-emerald-300">
            <span>CYCLIC DEGRADATION TRAJECTORY</span>
            <span className="text-lime-300 font-bold">100 CYCLE SIMULATION</span>
          </div>

          {/* SVG Graph */}
          <div className="relative w-full h-48 flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 300 150" fill="none">
              {/* Axes */}
              <line x1="30" y1="20" x2="30" y2="130" stroke="#065f46" strokeWidth="1" />
              <line x1="30" y1="130" x2="280" y2="130" stroke="#065f46" strokeWidth="1" />

              {/* Grid Lines */}
              <line x1="30" y1="20" x2="280" y2="20" stroke="#043d2c" strokeDasharray="2 2" />
              <line x1="30" y1="75" x2="280" y2="75" stroke="#043d2c" strokeDasharray="2 2" />

              {/* Axis Labels */}
              <text x="25" y="24" fill="#a7f3d0" fontSize="8" fontFamily="monospace" textAnchor="end">100%</text>
              <text x="25" y="79" fill="#a7f3d0" fontSize="8" fontFamily="monospace" textAnchor="end">50%</text>
              <text x="25" y="133" fill="#a7f3d0" fontSize="8" fontFamily="monospace" textAnchor="end">0%</text>

              <text x="30" y="144" fill="#a7f3d0" fontSize="8" fontFamily="monospace" textAnchor="middle">0</text>
              <text x="150" y="144" fill="#a7f3d0" fontSize="8" fontFamily="monospace" textAnchor="middle">50 Cycles</text>
              <text x="270" y="144" fill="#a7f3d0" fontSize="8" fontFamily="monospace" textAnchor="middle">100</text>

              {/* Curve 1: Cleaned maintenance (Lime green line) */}
              <polyline
                points={generateCurvePoints(true)}
                stroke="#4ade80"
                strokeWidth={withCleaning ? "3" : "1"}
                opacity={withCleaning ? "1" : "0.3"}
                fill="none"
              />

              {/* Curve 2: Uncleaned degradation (Orange line) */}
              <polyline
                points={generateCurvePoints(false)}
                stroke="#f59e0b"
                strokeWidth={!withCleaning ? "3" : "1"}
                opacity={!withCleaning ? "1" : "0.3"}
                fill="none"
              />

              {/* Active Point Circle */}
              <circle
                cx={currentX}
                cy={currentY}
                r="6"
                fill={withCleaning ? "#4ade80" : "#f59e0b"}
                stroke="#ffffff"
                strokeWidth="2"
                className="animate-pulse"
              />

              <line x1="30" y1="75" x2="280" y2="75" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
              <text x="275" y="71" fill="#fca5a5" fontSize="7" fontFamily="monospace" textAnchor="end">Min Safe Margin</text>
            </svg>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono pt-1 text-slate-300">
            <span className="flex items-center gap-1.5 text-lime-300">
              <span className="w-2.5 h-0.5 bg-lime-400 inline-block"></span>
              Routine Saline Rinse (&gt;75% retention @ 100 cycles)
            </span>
            <span className="flex items-center gap-1.5 text-amber-300">
              <span className="w-2.5 h-0.5 bg-amber-400 inline-block"></span>
              Uncleaned (Fouled by sebum &amp; dead skin cells)
            </span>
          </div>

        </div>

      </div>

      <div className="text-[11px] text-slate-400 font-mono text-center">
        * Simulation hypothesis: The cycle count is a mathematical demonstration model. Physical prototype fatigue and sterilizability must be experimentally characterized.
      </div>
    </div>
  );
};
