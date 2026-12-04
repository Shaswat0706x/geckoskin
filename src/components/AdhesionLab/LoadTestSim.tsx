import React, { useState } from 'react';
import { SURFACE_CONDITIONS } from '../../data/scientificData';
import type { SurfaceCondition } from '../../types';
import { 
  ShieldCheck, 
  AlertTriangle, 
  ShieldAlert, 
  Calculator, 
  RotateCcw,
  Leaf
} from 'lucide-react';

export const LoadTestSim: React.FC = () => {
  // Inputs
  const [sensorMassGrams, setSensorMassGrams] = useState<number>(25); // 10g to 200g
  const [patchAreaCm2, setPatchAreaCm2] = useState<number>(4.0); // 1 to 16 cm2
  const [adhesionStrengthKPa, setAdhesionStrengthKPa] = useState<number>(20); // 10 to 40 kPa (tau)
  const [condition, setCondition] = useState<SurfaceCondition>('dry');

  // Physics constants & calculations
  const g = 9.81; // m/s^2
  const massKg = sensorMassGrams / 1000.0;
  const loadForceN = massKg * g; // F_load = m * g

  const areaM2 = patchAreaCm2 * 0.0001; // cm2 to m2
  const tauPa = adhesionStrengthKPa * 1000; // kPa to N/m2
  const eta = SURFACE_CONDITIONS[condition].contactEfficiency;

  // F_adhesion = tau * A_effective * eta
  const adhesionForceN = tauPa * areaM2 * eta;

  // Safety Factor = F_adhesion / F_load
  const safetyFactor = loadForceN > 0 ? adhesionForceN / loadForceN : 999;

  // Status classification
  const isStable = safetyFactor >= 1.5;
  const isMarginal = safetyFactor >= 1.0 && safetyFactor < 1.5;
  const isDetached = safetyFactor < 1.0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-600" />
            <span>Experiment C: Gravity Load &amp; Safety Factor Physics Simulator</span>
          </h4>
          <p className="text-xs text-slate-500">
            Calculate shear load capacity against gravitational pull on vertical skin surface using the simplified model.
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300">
          <Calculator className="w-3.5 h-3.5 text-emerald-700" />
          <span>F_adhesion = τ × A × η</span>
        </div>
      </div>

      {/* Main Simulation Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Controls Column */}
        <div className="lg:col-span-6 bg-white p-5 rounded-3xl border border-emerald-900/10 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase text-emerald-900 tracking-wider">
              Simulation Parameters (Hypothetical)
            </span>
            <button
              onClick={() => {
                setSensorMassGrams(25);
                setPatchAreaCm2(4.0);
                setAdhesionStrengthKPa(20);
                setCondition('dry');
              }}
              className="text-xs text-emerald-700 hover:text-emerald-900 font-medium flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset Defaults
            </button>
          </div>

          {/* Slider 1: Sensor Mass */}
          <div className="bg-[#f7faf7] p-3.5 rounded-2xl border border-emerald-900/10 space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">Sensor Payload Mass (m):</span>
              <span className="font-mono text-emerald-800 font-bold bg-white px-2.5 py-0.5 rounded-lg border border-emerald-200">
                {sensorMassGrams} grams
              </span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="200" 
              step="5"
              value={sensorMassGrams}
              onChange={(e) => setSensorMassGrams(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>10 g (Tiny Thermistor)</span>
              <span>75 g (Holter Node)</span>
              <span>200 g (Heavy Sensor)</span>
            </div>
          </div>

          {/* Slider 2: Patch Area */}
          <div className="bg-[#f7faf7] p-3.5 rounded-2xl border border-emerald-900/10 space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">Effective Patch Area (A):</span>
              <span className="font-mono text-emerald-800 font-bold bg-white px-2.5 py-0.5 rounded-lg border border-emerald-200">
                {patchAreaCm2.toFixed(1)} cm²
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="16" 
              step="0.5"
              value={patchAreaCm2}
              onChange={(e) => setPatchAreaCm2(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>1 cm² (Micro)</span>
              <span>4 cm² (Nominal 2x2cm)</span>
              <span>16 cm² (Large 4x4cm)</span>
            </div>
          </div>

          {/* Surface Condition Selector */}
          <div className="bg-[#f7faf7] p-3.5 rounded-2xl border border-emerald-900/10 space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 block">
              Skin Surface Condition (η):
            </label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value as SurfaceCondition)}
              className="w-full bg-white border border-emerald-300 rounded-xl p-2 text-xs font-medium text-slate-800 focus:outline-emerald-600"
            >
              <option value="dry">Clean &amp; Dry Skin (η = 1.00 - 100%)</option>
              <option value="damp">Damp / Sweaty Skin (η = 0.58 - 58%)</option>
              <option value="oily">Oily / Sebum Skin (η = 0.35 - 35%)</option>
              <option value="rough">Rough / Hairy Skin (η = 0.62 - 62%)</option>
            </select>
          </div>

          {/* Adhesion Strength Assumption */}
          <div className="bg-[#f7faf7] p-3.5 rounded-2xl border border-emerald-900/10 space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">Assumed Shear Adhesion Strength (τ):</span>
              <span className="font-mono text-emerald-800 font-bold">
                {adhesionStrengthKPa} kPa ({adhesionStrengthKPa / 10} N/cm²)
              </span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="40" 
              step="2"
              value={adhesionStrengthKPa}
              onChange={(e) => setAdhesionStrengthKPa(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <span className="text-[10px] text-slate-400 font-mono block">
              Literature benchmark for PDMS micropillars: ~15 to 30 kPa
            </span>
          </div>

        </div>

        {/* Results & Live Physics Display in Deep Jungle Theme */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
          
          {/* Vertical Wall Visualization */}
          <div className="bg-gradient-to-b from-[#032318] to-[#01140d] rounded-3xl p-5 border border-emerald-900/60 h-52 relative flex items-center justify-center overflow-hidden shadow-xl">
            {/* Vertical Skin Wall on Right */}
            <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-orange-200/90 to-amber-100 border-l-2 border-orange-300 flex items-center justify-center">
              <span className="text-[10px] font-mono text-orange-950 font-bold -rotate-90 whitespace-nowrap">
                VERTICAL SKIN PHANTOM
              </span>
            </div>

            {/* Mounted Patch & Load Box */}
            <div 
              className={`absolute right-28 transition-all duration-300 flex items-center ${
                isDetached ? 'translate-y-24 rotate-45 opacity-50' : ''
              }`}
            >
              {/* Shear Adhesion Force Vector (Upward) */}
              <div className="absolute -top-10 right-4 flex flex-col items-center">
                <span className="text-[10px] font-mono text-lime-300 font-bold">
                  F_adh = {adhesionForceN.toFixed(2)} N ↑
                </span>
                <div className="w-0.5 h-6 bg-lime-400"></div>
                <div className="w-2 h-2 border-t-2 border-l-2 border-lime-400 rotate-45 -mt-1"></div>
              </div>

              {/* Patch Body */}
              <div className="w-24 h-16 bg-gradient-to-r from-emerald-700 to-green-800 rounded-l-xl border-l-2 border-y-2 border-emerald-400 p-2 text-white flex flex-col justify-between shadow-lg">
                <div className="text-[9px] font-mono font-bold truncate">GECKOSKIN</div>
                <div className="text-center font-bold text-xs">
                  {sensorMassGrams}g Sensor
                </div>
                <div className="text-[8px] font-mono text-emerald-200 text-right">
                  {patchAreaCm2} cm²
                </div>
              </div>

              {/* Gravity Load Vector (Downward) */}
              <div className="absolute -bottom-10 right-4 flex flex-col items-center">
                <div className="w-2 h-2 border-b-2 border-r-2 border-rose-400 rotate-45 -mb-1"></div>
                <div className="w-0.5 h-6 bg-rose-400"></div>
                <span className="text-[10px] font-mono text-rose-300 font-bold">
                  ↓ F_load = {loadForceN.toFixed(2)} N
                </span>
              </div>
            </div>

            {/* Detachment Alert Graphic if fallen */}
            {isDetached && (
              <div className="absolute inset-0 bg-rose-950/80 backdrop-blur-2xs flex flex-col items-center justify-center text-rose-200 p-4 text-center">
                <ShieldAlert className="w-8 h-8 text-rose-400 mb-1 animate-bounce" />
                <div className="font-bold text-sm">SLIP / DETACHMENT PREDICTED</div>
                <div className="text-xs text-rose-300 font-mono">
                  Load ({loadForceN.toFixed(2)} N) exceeds holding capacity ({adhesionForceN.toFixed(2)} N)
                </div>
              </div>
            )}
          </div>

          {/* Calculated Output Card */}
          <div className="bg-white p-5 rounded-3xl border border-emerald-900/10 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono font-bold uppercase text-slate-500">
                  Predicted Attachment Status:
                </div>
                <div className="text-xl font-extrabold">
                  {isStable ? (
                    <span className="text-emerald-600 flex items-center gap-1.5">
                      <ShieldCheck className="w-5 h-5" /> STABLE RETENTION (SF &gt; 1.5)
                    </span>
                  ) : isMarginal ? (
                    <span className="text-amber-600 flex items-center gap-1.5">
                      <AlertTriangle className="w-5 h-5" /> CRITICAL MARGIN (1.0 ≤ SF &lt; 1.5)
                    </span>
                  ) : (
                    <span className="text-rose-600 flex items-center gap-1.5">
                      <ShieldAlert className="w-5 h-5" /> INSUFFICIENT GRIP (SF &lt; 1.0)
                    </span>
                  )}
                </div>
              </div>

              {/* Safety Factor Number Display */}
              <div className="text-right">
                <div className="text-[10px] font-mono text-slate-500 uppercase">Safety Factor</div>
                <div className={`text-2xl font-mono font-black ${
                  isStable ? 'text-emerald-600' : isMarginal ? 'text-amber-600' : 'text-rose-600'
                }`}>
                  {safetyFactor.toFixed(2)}x
                </div>
              </div>
            </div>

            {/* Calculations Breakdown */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs font-mono">
              <div className="bg-[#f7faf7] p-2 rounded-xl">
                <span className="text-slate-500">F_load (m × g):</span>
                <span className="font-bold text-slate-900 block">{loadForceN.toFixed(3)} N</span>
              </div>
              <div className="bg-[#f7faf7] p-2 rounded-xl">
                <span className="text-slate-500">F_adhesion (τ × A × η):</span>
                <span className="font-bold text-emerald-800 block">{adhesionForceN.toFixed(3)} N</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      <div className="text-[11px] text-slate-400 font-mono text-center">
        * Theoretical educational approximation: Real skin adhesion also involves viscoelastic peeling, skin fold shear, and dynamic body movement.
      </div>
    </div>
  );
};
