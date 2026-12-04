import React, { useState } from 'react';
import { Grid, Leaf } from 'lucide-react';

export const ContactAreaSim: React.FC = () => {
  const [areaCm2, setAreaCm2] = useState<number>(6.0); // 1 to 25 cm2
  const [engagementPercent, setEngagementPercent] = useState<number>(85); // 20% to 100%

  // Constants
  const pillarDensityPerCm2 = 14000; // 14,000 pillars per cm2
  const totalPillars = Math.round(areaCm2 * pillarDensityPerCm2);
  const activePillars = Math.round(totalPillars * (engagementPercent / 100));

  const forcePerPillarN = 0.000000035; 
  const totalEstimatedForceN = activePillars * forcePerPillarN;
  const maxSensorWeightGrams = Math.round((totalEstimatedForceN / 9.81) * 1000);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-600" />
            <span>Experiment D: Contact Area &amp; Micro-Pillar Multiplication</span>
          </h4>
          <p className="text-xs text-slate-500">
            Explore how micro-contact splitting scales cumulative Van der Waals force with geometric area.
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300">
          <Grid className="w-3.5 h-3.5 text-emerald-700" />
          <span>F_total = Σ f_individual</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Sliders Controls */}
        <div className="lg:col-span-6 bg-white p-5 rounded-3xl border border-emerald-900/10 space-y-4 shadow-sm">
          
          {/* Area Slider */}
          <div className="bg-[#f7faf7] p-4 rounded-2xl border border-emerald-900/10 space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">Gross Patch Area:</span>
              <span className="font-mono text-emerald-800 font-bold bg-white px-2.5 py-0.5 rounded-lg border border-emerald-200">
                {areaCm2.toFixed(1)} cm²
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="20" 
              step="0.5"
              value={areaCm2}
              onChange={(e) => setAreaCm2(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>1 cm² (Micro)</span>
              <span>10 cm² (Chest Patch)</span>
              <span>20 cm² (Large Strip)</span>
            </div>
          </div>

          {/* Engagement Percentage Slider */}
          <div className="bg-[#f7faf7] p-4 rounded-2xl border border-emerald-900/10 space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">Active Conformal Engagement (%):</span>
              <span className="font-mono text-emerald-800 font-bold bg-white px-2.5 py-0.5 rounded-lg border border-emerald-200">
                {engagementPercent}%
              </span>
            </div>
            <input 
              type="range" 
              min="20" 
              max="100" 
              step="5"
              value={engagementPercent}
              onChange={(e) => setEngagementPercent(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>20% (Rough Gap)</span>
              <span>60% (Typical Skin)</span>
              <span>100% (Polished Glass)</span>
            </div>
          </div>

          <div className="bg-emerald-50/80 p-3.5 rounded-2xl border border-emerald-200 text-xs text-emerald-950 space-y-1">
            <strong className="block font-bold">Contact Splitting Principle (Arzt et al. 2003):</strong>
            <span>Dividing one continuous flat pad into millions of micro-pillars increases total contact perimeter and prevents crack propagation.</span>
          </div>

        </div>

        {/* Dynamic Pillar Array Display & Stats in Chlorophyll Palette */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Visual Density Grid Mock */}
          <div className="bg-gradient-to-b from-[#032318] to-[#01140d] p-5 rounded-3xl border border-emerald-900/60 text-white shadow-xl">
            <div className="flex justify-between text-xs font-mono text-emerald-300 mb-3">
              <span>MICROSCOPIC PILLAR GRID (~14,000 / cm²)</span>
              <span className="text-lime-300 font-bold">{activePillars.toLocaleString()} ACTIVE PILLARS</span>
            </div>

            {/* Simulated Dot Matrix Grid */}
            <div className="grid grid-cols-12 gap-1.5 p-3 bg-emerald-950/90 rounded-2xl border border-emerald-800/80">
              {Array.from({ length: 72 }).map((_, i) => {
                const isActive = (i / 72) * 100 < engagementPercent;
                return (
                  <div
                    key={i}
                    className={`h-2.5 rounded-full transition-all duration-200 ${
                      isActive ? 'bg-lime-400 shadow-xs shadow-lime-300' : 'bg-slate-700 opacity-30'
                    }`}
                  />
                );
              })}
            </div>

            <div className="text-[10px] font-mono text-emerald-300/80 text-center mt-2">
              Lime nodes = Conformed Van der Waals contacts • Gray = Recessed valleys
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-emerald-900/10 shadow-2xs">
              <span className="text-[11px] font-mono text-slate-500 uppercase">Estimated Force</span>
              <div className="text-xl font-extrabold text-emerald-800 font-mono">
                {totalEstimatedForceN.toFixed(2)} N
              </div>
              <span className="text-[10px] text-slate-400">Sum of micro-contacts</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-emerald-900/10 shadow-2xs">
              <span className="text-[11px] font-mono text-slate-500 uppercase">Max Payload Capacity</span>
              <div className="text-xl font-extrabold text-green-700 font-mono">
                ~{maxSensorWeightGrams} g
              </div>
              <span className="text-[10px] text-slate-400">Vertical shear retention</span>
            </div>
          </div>

        </div>

      </div>

      <div className="text-[11px] text-slate-400 font-mono text-center">
        * Simplified linear contact mechanics model for experiential demonstration.
      </div>
    </div>
  );
};
