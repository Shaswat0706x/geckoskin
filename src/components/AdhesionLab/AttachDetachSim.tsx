import React, { useState } from 'react';
import { 
  Play, 
  RotateCcw, 
  ArrowDown, 
  Compass, 
  HelpCircle,
  Leaf
} from 'lucide-react';

export const AttachDetachSim: React.FC = () => {
  const [simState, setSimState] = useState<'idle' | 'approaching' | 'attached' | 'loaded' | 'peeling'>('idle');

  const handleAttach = () => {
    setSimState('approaching');
    setTimeout(() => {
      setSimState('attached');
    }, 600);
  };

  const handleApplyLoad = () => {
    if (simState === 'attached') {
      setSimState('loaded');
    }
  };

  const handlePeel = () => {
    setSimState('peeling');
    setTimeout(() => {
      setSimState('idle');
    }, 1200);
  };

  const handleReset = () => {
    setSimState('idle');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-600" />
            <span>Experiment A: Reversible Mechanical Attachment &amp; Detachment</span>
          </h4>
          <p className="text-xs text-slate-500">
            Simulate normal compressive engagement, lateral shear retention, and directional 30° peel detachment.
          </p>
        </div>

        {/* State Indicator Badge */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-mono">Current State:</span>
          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider ${
            simState === 'attached' ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' :
            simState === 'loaded' ? 'bg-green-100 text-green-900 border border-green-300' :
            simState === 'peeling' ? 'bg-amber-100 text-amber-900 border border-amber-300' :
            'bg-slate-100 text-slate-700 border border-slate-300'
          }`}>
            {simState === 'idle' ? 'Unattached' : simState}
          </span>
        </div>
      </div>

      {/* Interactive Simulation Graphic Window */}
      <div className="bg-gradient-to-b from-[#032318] to-[#01140d] rounded-3xl p-6 border border-emerald-900/60 relative h-72 sm:h-80 flex flex-col items-center justify-center overflow-hidden shadow-xl">
        
        {/* Dynamic Canvas Simulation */}
        <div className="relative w-full max-w-md h-full flex flex-col justify-between items-center py-4">
          
          {/* Patch Assembly Graphic */}
          <div 
            className={`w-64 transition-all duration-500 relative ${
              simState === 'idle' ? '-translate-y-8 opacity-75' :
              simState === 'approaching' ? 'translate-y-2 opacity-95 scale-98' :
              simState === 'attached' ? 'translate-y-8 opacity-100' :
              simState === 'loaded' ? 'translate-y-8 translate-x-1 opacity-100' :
              'rotate-[-20deg] translate-x-12 -translate-y-10 opacity-60'
            }`}
          >
            {/* Top Substrate & Sensor */}
            <div className="bg-emerald-700 text-white rounded-t-xl p-3 border-t-2 border-x-2 border-emerald-400 shadow-xl flex items-center justify-between text-xs">
              <div className="font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse"></span>
                <span>GECKOSKIN SENSOR</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-200">14.2 g</span>
            </div>

            {/* Micropillar array row */}
            <div className="bg-emerald-950/90 py-2 px-3 border-x-2 border-emerald-500 flex justify-around">
              {[1, 2, 3, 4, 5, 6, 7].map((p) => (
                <div key={p} className="flex flex-col items-center">
                  <div className={`w-1.5 bg-emerald-300 rounded-t transition-all ${
                    simState === 'loaded' ? 'h-6 rotate-12' : 
                    simState === 'attached' ? 'h-5' : 'h-6'
                  }`} />
                  <div className={`w-3.5 h-1.5 bg-lime-300 rounded-full transition-transform ${
                    simState === 'attached' || simState === 'loaded' ? 'scale-x-125' : ''
                  }`} />
                </div>
              ))}
            </div>

            {/* Van der Waals field animation when attached */}
            {(simState === 'attached' || simState === 'loaded') && (
              <div className="absolute -bottom-2 inset-x-2 h-2 bg-gradient-to-b from-emerald-400/60 to-transparent blur-2xs animate-pulse"></div>
            )}
          </div>

          {/* Skin Substrate (Static Base) */}
          <div className="w-full bg-gradient-to-r from-amber-200/90 via-orange-100 to-amber-200/90 h-16 rounded-b-2xl border-t-2 border-orange-300 relative flex items-center justify-center shadow-inner">
            <span className="text-xs font-mono text-orange-950 font-bold tracking-wider">
              HUMAN STRATUM CORNEUM (SUBSTRATE)
            </span>
            <div className="absolute top-0 inset-x-0 h-1 bg-[repeating-linear-gradient(90deg,#b45309_0px,#b45309_2px,transparent_2px,transparent_8px)] opacity-30"></div>
          </div>

        </div>

        {/* Live Status Overlay text */}
        <div className="absolute bottom-3 left-4 text-[11px] text-emerald-300/80 font-mono">
          {simState === 'idle' && 'Patch positioned in air above skin (Zero adhesion)'}
          {simState === 'approaching' && 'Applying gentle normal compressive preload (~0.1 N/cm²)...'}
          {simState === 'attached' && 'Pillar spatulae in sub-nanometer contact. Van der Waals engaged!'}
          {simState === 'loaded' && 'Shear load applied: Pillars elastically bent; holding sensor stable.'}
          {simState === 'peeling' && '30° peel angle disengages pillars sequentially with zero skin trauma.'}
        </div>

      </div>

      {/* Control Buttons Bar */}
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
        <button
          onClick={handleAttach}
          disabled={simState === 'attached' || simState === 'loaded'}
          className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs flex items-center gap-2 cursor-pointer"
        >
          <Play className="w-4 h-4 text-emerald-200" />
          <span>1. Attach Patch</span>
        </button>

        <button
          onClick={handleApplyLoad}
          disabled={simState !== 'attached'}
          className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-green-700 text-white hover:bg-green-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs flex items-center gap-2 cursor-pointer"
        >
          <ArrowDown className="w-4 h-4 text-green-200" />
          <span>2. Apply Shear Weight</span>
        </button>

        <button
          onClick={handlePeel}
          disabled={simState !== 'attached' && simState !== 'loaded'}
          className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-amber-600 text-white hover:bg-amber-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs flex items-center gap-2 cursor-pointer"
        >
          <Compass className="w-4 h-4 text-amber-200" />
          <span>3. Peel Detach (~30° Angle)</span>
        </button>

        <button
          onClick={handleReset}
          className="px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white text-slate-700 hover:bg-slate-100 border border-slate-300 transition-colors cursor-pointer"
          title="Reset Experiment"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Educational Note */}
      <div className="bg-[#f7faf7] p-4 rounded-2xl border border-emerald-900/10 text-xs text-slate-600 flex items-start gap-2.5">
        <HelpCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
        <div>
          <strong className="text-slate-800">Observation Guide:</strong> Notice how detachment occurs without stripping superficial skin cells because peeling unzips the contact row by row, unlike conventional sticky tape where pulling tears the whole contact area simultaneously.
        </div>
      </div>
    </div>
  );
};
