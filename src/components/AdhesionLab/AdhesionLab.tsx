import React, { useState } from 'react';
import { AttachDetachSim } from './AttachDetachSim';
import { SurfaceConditionSim } from './SurfaceConditionSim';
import { LoadTestSim } from './LoadTestSim';
import { ContactAreaSim } from './ContactAreaSim';
import { ReusabilitySim } from './ReusabilitySim';
import { 
  FlaskConical, 
  Play, 
  Droplets, 
  Scale, 
  Grid, 
  RefreshCw, 
  AlertCircle,
  Leaf,
  Sprout
} from 'lucide-react';

export const AdhesionLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'attach' | 'surface' | 'load' | 'area' | 'reuse'>('attach');

  const labExperiments = [
    {
      id: 'attach',
      title: 'A. Attach & Detach',
      subtitle: 'Kinematic & Peel Mechanics',
      icon: Play
    },
    {
      id: 'surface',
      title: 'B. Surface Conditions',
      subtitle: 'Dry vs Damp vs Oily vs Rough',
      icon: Droplets
    },
    {
      id: 'load',
      title: 'C. Gravity Load Test',
      subtitle: 'Payload vs Safety Factor',
      icon: Scale
    },
    {
      id: 'area',
      title: 'D. Contact Area & Density',
      subtitle: 'Pillar Force Multiplication',
      icon: Grid
    },
    {
      id: 'reuse',
      title: 'E. Reusability & Cleaning',
      subtitle: '100 Cyclic Wear Curves',
      icon: RefreshCw
    }
  ];

  return (
    <section id="lab" className="py-16 md:py-24 bg-white border-b border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-950 border border-emerald-300 shadow-2xs">
            <FlaskConical className="w-4 h-4 text-emerald-700 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Section 06 • Virtual Science Laboratory</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Live Adhesion Experimentation Laboratory
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Interact with the biophysical adhesion model across five controlled virtual experiments. Explore how moisture, payload mass, contact area, and cyclic reuse govern performance.
          </p>
        </div>

        {/* Mandatory Research Integrity Banner */}
        <div className="mb-10 bg-amber-50/90 border-2 border-amber-300/80 rounded-3xl p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
            <strong className="font-bold">CRITICAL RESEARCH INTEGRITY NOTICE:</strong> All values, curves, and force calculations in this laboratory are <strong>in silico educational simulations</strong> based on published contact mechanics approximations (Kendall peel model, Autumn et al. micro-force equations). They do NOT represent measured clinical trial data from an approved physical GeckoSkin device.
          </div>
        </div>

        {/* Lab Workbench Container */}
        <div className="bg-[#f7faf7] rounded-3xl border border-emerald-900/10 shadow-xl overflow-hidden">
          
          {/* Experiment Navigation Tabs */}
          <div className="bg-emerald-50/70 p-2 sm:p-3 border-b border-emerald-900/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {labExperiments.map((exp) => {
              const Icon = exp.icon;
              const isSelected = activeTab === exp.id;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveTab(exp.id as any)}
                  className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-emerald-700 text-white shadow-md font-bold'
                      : 'bg-white/80 text-emerald-950 hover:bg-white border border-emerald-900/10'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-lime-200' : 'text-emerald-700'}`} />
                    <span className="text-xs font-bold truncate">{exp.title}</span>
                  </div>
                  <span className={`text-[10px] font-mono truncate ${isSelected ? 'text-emerald-100' : 'text-slate-500'}`}>
                    {exp.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Experiment Viewport */}
          <div className="p-6 sm:p-8 lg:p-10">
            {activeTab === 'attach' && <AttachDetachSim />}
            {activeTab === 'surface' && <SurfaceConditionSim />}
            {activeTab === 'load' && <LoadTestSim />}
            {activeTab === 'area' && <ContactAreaSim />}
            {activeTab === 'reuse' && <ReusabilitySim />}
          </div>

        </div>

      </div>
    </section>
  );
};
