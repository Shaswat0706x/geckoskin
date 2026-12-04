import React, { useState } from 'react';
import { 
  Play, 
  RotateCcw, 
  ArrowDown, 
  Compass, 
  ShieldCheck, 
  AlertTriangle, 
  ShieldAlert, 
  FlaskConical,
  Leaf,
  Sprout,
  Droplets,
  RefreshCw,
  Scale
} from 'lucide-react';

export const StreamlinedDemo: React.FC = () => {
  // Mechanical animation state
  const [simState, setSimState] = useState<'idle' | 'approaching' | 'attached' | 'loaded' | 'peeling'>('attached');

  // Physical parameters
  const [sensorMassGrams, setSensorMassGrams] = useState<number>(25); // 10g to 150g
  const [condition, setCondition] = useState<'dry' | 'damp' | 'oily'>('dry');
  const [cycles, setCycles] = useState<number>(15);
  const [isCleaned, setIsCleaned] = useState<boolean>(true);

  // Surface multiplier (eta)
  const surfaceEfficiency = condition === 'dry' ? 1.0 : condition === 'damp' ? 0.58 : 0.35;

  // Cyclic wear multiplier
  const cycleFactor = isCleaned ? Math.max(0.7, 1 - cycles * 0.002) : Math.max(0.15, Math.exp(-0.04 * cycles));

  // Physics calculation
  const g = 9.81;
  const loadForceN = (sensorMassGrams / 1000) * g; // F = m * g
  const baseAdhesionN = 0.8; // Baseline for ~4 cm2 patch
  const currentAdhesionN = baseAdhesionN * surfaceEfficiency * cycleFactor;
  const safetyFactor = loadForceN > 0 ? currentAdhesionN / loadForceN : 99;

  const isStable = safetyFactor >= 1.5;
  const isMarginal = safetyFactor >= 1.0 && safetyFactor < 1.5;
  const isDetached = safetyFactor < 1.0;

  // Animation handlers
  const handleAttach = () => {
    setSimState('approaching');
    setTimeout(() => setSimState('attached'), 500);
  };

  const handleApplyWeight = () => {
    if (simState === 'attached') {
      setSimState('loaded');
    }
  };

  const handlePeel = () => {
    setSimState('peeling');
    setTimeout(() => setSimState('idle'), 1100);
  };

  return (
    <section id="demo" className="py-16 md:py-20 bg-white border-b border-emerald-900/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
          <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
            <FlaskConical className="w-3.5 h-3.5 text-emerald-700" />
            <span>Part 3: Working Demonstration</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            See How Things Work in Real-Time
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Test the live biophysical adhesion model below. Attach the patch, load sensor weight, change skin moisture, and observe the zero-pain peeling release.
          </p>
        </div>

        {/* Unified Interactive Simulator Box */}
        <div className="bg-[#f7faf7] rounded-3xl border border-emerald-900/10 shadow-xl overflow-hidden p-6 sm:p-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual Mechanical Stage (Left) */}
            <div className="lg:col-span-7 flex flex-col space-y-4">
              
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-emerald-900 font-bold flex items-center gap-1.5">
                  <Leaf className="w-4 h-4 text-emerald-700" />
                  <span>INTERACTIVE ADHESION STAGE</span>
                </span>
                <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase ${
                  simState === 'attached' || simState === 'loaded' 
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' 
                    : 'bg-slate-200 text-slate-700'
                }`}>
                  {simState === 'idle' ? 'Disengaged' : simState}
                </span>
              </div>

              {/* Graphic Stage Window */}
              <div className="bg-gradient-to-b from-[#032318] to-[#01140d] rounded-3xl p-6 border border-emerald-900/60 relative h-64 sm:h-72 flex flex-col items-center justify-between overflow-hidden shadow-inner">
                
                {/* Visual Patch */}
                <div 
                  className={`w-56 transition-all duration-500 relative z-10 ${
                    simState === 'idle' ? '-translate-y-6 opacity-60' :
                    simState === 'approaching' ? 'translate-y-4 opacity-90' :
                    simState === 'attached' ? 'translate-y-8 opacity-100' :
                    simState === 'loaded' ? 'translate-y-8 translate-x-1 opacity-100' :
                    'rotate-[-22deg] translate-x-12 -translate-y-8 opacity-40'
                  }`}
                >
                  {/* Sensor Node Top */}
                  <div className="bg-emerald-700 text-white rounded-t-xl p-2.5 border-t border-x border-emerald-400 shadow-lg flex items-center justify-between text-xs">
                    <span className="font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse"></span>
                      GeckoSkin Node
                    </span>
                    <span className="text-[10px] font-mono text-emerald-200">{sensorMassGrams}g Payload</span>
                  </div>

                  {/* Micro-Pillars Array */}
                  <div className="bg-emerald-950/90 py-1.5 px-3 border-x border-emerald-500 flex justify-around">
                    {[1, 2, 3, 4, 5, 6].map((p) => (
                      <div key={p} className="flex flex-col items-center">
                        <div className={`w-1.5 bg-emerald-300 rounded-t transition-all ${
                          simState === 'loaded' ? 'h-5 rotate-12' : 'h-4'
                        }`} />
                        <div className="w-3 h-1 bg-lime-300 rounded-full" />
                      </div>
                    ))}
                  </div>

                  {/* Van der Waals Green Glow */}
                  {(simState === 'attached' || simState === 'loaded') && !isDetached && (
                    <div className="absolute -bottom-2 inset-x-2 h-2 bg-gradient-to-b from-lime-400/80 to-transparent blur-2xs animate-pulse"></div>
                  )}
                </div>

                {/* Simulated Skin Base */}
                <div className="w-full bg-gradient-to-r from-amber-200/90 via-orange-100 to-amber-200/90 h-14 rounded-b-2xl border-t-2 border-orange-300 relative flex items-center justify-center shadow-inner">
                  <span className="text-[11px] font-mono text-orange-950 font-bold">
                    HUMAN EPIDERMIS ({condition.toUpperCase()} SURFACE)
                  </span>
                </div>

                {/* Live Physics Vector Overlay */}
                {simState === 'loaded' && (
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-xs p-2.5 rounded-xl border border-emerald-500/40 text-[10px] font-mono text-white space-y-1">
                    <div className="text-lime-300 font-bold">↑ F_adhesion: {currentAdhesionN.toFixed(2)} N</div>
                    <div className="text-rose-300 font-bold">↓ F_load: {loadForceN.toFixed(2)} N</div>
                  </div>
                )}

                {/* Detachment Alert Overlay */}
                {isDetached && simState !== 'idle' && simState !== 'peeling' && (
                  <div className="absolute inset-0 bg-rose-950/80 backdrop-blur-2xs flex flex-col items-center justify-center text-rose-200 p-4 text-center z-20">
                    <ShieldAlert className="w-8 h-8 text-rose-400 mb-1 animate-bounce" />
                    <div className="font-bold text-sm">PREDICTED SLIP / DETACHMENT</div>
                    <div className="text-xs text-rose-300 font-mono">
                      Weight exceeds holding capacity under {condition} conditions!
                    </div>
                  </div>
                )}

              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  onClick={handleAttach}
                  disabled={simState === 'attached' || simState === 'loaded'}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>1. Attach Patch</span>
                </button>

                <button
                  onClick={handleApplyWeight}
                  disabled={simState !== 'attached'}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-green-700 text-white hover:bg-green-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>2. Apply Weight</span>
                </button>

                <button
                  onClick={handlePeel}
                  disabled={simState !== 'attached' && simState !== 'loaded'}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white hover:bg-amber-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>3. Peel (30° Angle)</span>
                </button>

                <button
                  onClick={() => setSimState('attached')}
                  className="p-2 rounded-xl text-xs font-medium bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                  title="Reset Stage"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

            {/* Interactive Parameter Controls (Right) */}
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-emerald-900/10 shadow-sm space-y-5">
              
              <div className="flex items-center justify-between pb-3 border-b border-emerald-900/10">
                <span className="text-xs font-mono font-bold uppercase text-emerald-900">
                  Live Parameters
                </span>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  isStable ? 'bg-emerald-100 text-emerald-900' :
                  isMarginal ? 'bg-amber-100 text-amber-900' : 'bg-rose-100 text-rose-900'
                }`}>
                  {isStable ? 'Stable Hold' : isMarginal ? 'Critical Margin' : 'Slip Risk'}
                </span>
              </div>

              {/* Control 1: Payload Weight Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 flex items-center gap-1">
                    <Scale className="w-3.5 h-3.5 text-emerald-600" /> Sensor Mass:
                  </span>
                  <span className="font-mono text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                    {sensorMassGrams} g
                  </span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="150" 
                  step="5"
                  value={sensorMassGrams}
                  onChange={(e) => setSensorMassGrams(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>10g (Thermistor)</span>
                  <span>75g (ECG Holter)</span>
                  <span>150g (Heavy)</span>
                </div>
              </div>

              {/* Control 2: Skin Surface Condition Buttons */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 block flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-emerald-600" /> Skin Condition:
                </label>
                <div className="grid grid-cols-3 gap-1.5 text-xs font-medium">
                  <button
                    onClick={() => setCondition('dry')}
                    className={`py-1.5 px-2 rounded-xl border transition-all cursor-pointer ${
                      condition === 'dry' 
                        ? 'bg-emerald-700 text-white font-bold border-emerald-700 shadow-2xs' 
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Clean/Dry (100%)
                  </button>
                  <button
                    onClick={() => setCondition('damp')}
                    className={`py-1.5 px-2 rounded-xl border transition-all cursor-pointer ${
                      condition === 'damp' 
                        ? 'bg-emerald-700 text-white font-bold border-emerald-700 shadow-2xs' 
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Damp (58%)
                  </button>
                  <button
                    onClick={() => setCondition('oily')}
                    className={`py-1.5 px-2 rounded-xl border transition-all cursor-pointer ${
                      condition === 'oily' 
                        ? 'bg-emerald-700 text-white font-bold border-emerald-700 shadow-2xs' 
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Oily (35%)
                  </button>
                </div>
              </div>

              {/* Control 3: Reusability Cycles & Routine Rinse */}
              <div className="space-y-1.5 pt-2 border-t border-emerald-900/10">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 flex items-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5 text-emerald-600" /> Reuse Cycles:
                  </span>
                  <span className="font-mono text-emerald-800 font-bold">
                    {cycles} Cycles
                  </span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="60" 
                  value={cycles}
                  onChange={(e) => setCycles(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
                
                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="text-slate-500 text-[11px]">Maintenance:</span>
                  <button
                    onClick={() => setIsCleaned(!isCleaned)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isCleaned ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-amber-100 text-amber-900 border border-amber-300'
                    }`}
                  >
                    {isCleaned ? '✓ Routine Saline Rinse' : '✕ Uncleaned (Fouled)'}
                  </button>
                </div>
              </div>

              {/* Physics HUD Box */}
              <div className="bg-[#f7faf7] p-3 rounded-2xl border border-emerald-900/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Calculated Safety Factor</span>
                  <span className={`text-xl font-mono font-black ${
                    isStable ? 'text-emerald-700' : isMarginal ? 'text-amber-600' : 'text-rose-600'
                  }`}>
                    {safetyFactor.toFixed(2)}x
                  </span>
                </div>
                <div className="text-right text-[11px] font-mono text-slate-600">
                  <div>Load: {loadForceN.toFixed(2)} N</div>
                  <div className="text-emerald-800 font-bold">Hold: {currentAdhesionN.toFixed(2)} N</div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
