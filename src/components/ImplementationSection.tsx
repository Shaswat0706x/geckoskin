import React, { useState } from 'react';
import { RD_STAGES } from '../data/scientificData';
import { 
  CheckCircle2, 
  AlertCircle, 
  Leaf,
  Sprout
} from 'lucide-react';

export const ImplementationSection: React.FC = () => {
  const [activeStageStep, setActiveStageStep] = useState<number>(1);

  const activeStage = RD_STAGES.find(s => s.step === activeStageStep) || RD_STAGES[0];

  return (
    <section id="implementation" className="py-16 md:py-24 bg-white border-b border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
            <Leaf className="w-3.5 h-3.5 text-emerald-600" />
            <span>Section 08 • Translation Roadmap</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Development &amp; Implementation Pathway
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Transitioning a biological concept into a certified medical-grade wearable requires a rigorous eight-stage research, engineering, and regulatory pipeline.
          </p>
        </div>

        {/* 8-Stage Timeline Navigation Tracker */}
        <div className="bg-[#f7faf7] rounded-3xl border border-emerald-900/10 p-6 sm:p-8 mb-12 shadow-sm">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-emerald-900/10">
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sprout className="w-5 h-5 text-emerald-700" />
                <span>Staged R&amp;D Pipeline (Stage {activeStageStep} of 8)</span>
              </h3>
              <p className="text-xs text-slate-500">
                Click any milestone to inspect technical objectives and engineering hurdles
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                activeStage.status === 'Literature Validated' ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' :
                activeStage.status === 'In Silico Modeled' ? 'bg-green-100 text-green-900 border border-green-300' :
                activeStage.status === 'Proposed Architecture' ? 'bg-teal-100 text-teal-900 border border-teal-300' :
                'bg-slate-200 text-slate-700'
              }`}>
                {activeStage.status}
              </span>
            </div>
          </div>

          {/* Stepper Buttons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-8">
            {RD_STAGES.map((stage) => {
              const isSelected = activeStageStep === stage.step;
              return (
                <button
                  key={stage.step}
                  onClick={() => setActiveStageStep(stage.step)}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-emerald-700 text-white shadow-md font-bold border-emerald-700'
                      : 'bg-white hover:bg-emerald-50/60 text-slate-700 border-emerald-900/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono font-bold opacity-80">
                      Phase 0{stage.step}
                    </span>
                    {stage.step <= 2 && <CheckCircle2 className="w-3.5 h-3.5 text-lime-300" />}
                  </div>
                  <div className="text-xs font-bold leading-tight line-clamp-2">
                    {stage.phase}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-800 uppercase tracking-wider">
                  Stage {activeStage.step}: {activeStage.phase} Phase
                </span>
                <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                  {activeStage.title}
                </h4>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-emerald-900/10 shadow-2xs">
                <span className="text-xs font-mono text-slate-500 uppercase block mb-1">
                  Primary Technical Objective:
                </span>
                <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                  {activeStage.objective}
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider block">
                  Core Engineering Tasks:
                </span>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                  {activeStage.tasks.map((task, i) => (
                    <li key={i} className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-emerald-900/5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0"></span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-b from-[#032318] to-[#01140d] text-white p-6 rounded-3xl border border-emerald-900/60 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-amber-300 font-mono text-xs uppercase tracking-wide">
                <AlertCircle className="w-4 h-4" />
                <span>Primary Technical Bottleneck:</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-emerald-950/70 p-3.5 rounded-2xl border border-emerald-800/80">
                {activeStage.challenges}
              </p>

              <div className="pt-2 border-t border-emerald-900/80 text-xs space-y-2">
                <div className="flex justify-between text-emerald-300/80 font-mono">
                  <span>Current Project Stage:</span>
                  <span className="text-lime-300 font-bold">Stage 1–3 Complete</span>
                </div>
                <div className="flex justify-between text-emerald-300/80 font-mono">
                  <span>Next Milestone:</span>
                  <span className="text-emerald-400 font-bold">Cleanroom Photolithography</span>
                </div>
              </div>

              <div className="pt-2 flex justify-between">
                <button
                  onClick={() => {
                    if (activeStageStep > 1) setActiveStageStep(activeStageStep - 1);
                  }}
                  disabled={activeStageStep === 1}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-950 text-emerald-300 hover:bg-emerald-900 disabled:opacity-30 disabled:cursor-not-allowed border border-emerald-800 cursor-pointer"
                >
                  ← Prev Stage
                </button>
                <button
                  onClick={() => {
                    if (activeStageStep < 8) setActiveStageStep(activeStageStep + 1);
                  }}
                  disabled={activeStageStep === 8}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shadow-xs"
                >
                  Next Stage →
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
