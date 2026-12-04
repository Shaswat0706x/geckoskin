import React, { useState } from 'react';
import { 
  Database, 
  FlaskConical, 
  AlertTriangle, 
  CheckCircle2, 
  Leaf,
  Sprout
} from 'lucide-react';

export const ResultsDashboard: React.FC = () => {
  const [dataFilter, setDataFilter] = useState<'all' | 'literature' | 'simulated' | 'physical'>('all');

  const dataRecords = [
    {
      sourceType: 'literature',
      badge: 'Peer-Reviewed Published Literature',
      parameter: 'Single Tokay Seta Shear Force',
      value: '194 ± 25 μN',
      benchmark: 'Autumn et al. (2000) Nature',
      notes: 'Direct MEMS piezoresistive cantilever pull-off measurement on isolated beta-keratin hair.',
      reliability: 'Empirically Validated (Gold Standard)'
    },
    {
      sourceType: 'literature',
      badge: 'Peer-Reviewed Published Literature',
      parameter: 'Synthetic Polyimide Hair Adhesion',
      value: '3.0 N / cm²',
      benchmark: 'Geim et al. (2003) Nature Materials',
      notes: 'Microfabricated 2 μm flexible stalks tested on smooth glass substrate.',
      reliability: 'Empirically Validated'
    },
    {
      sourceType: 'simulated',
      badge: 'In Silico Educational Model',
      parameter: 'Predicted Clean Skin Adhesion',
      value: '2.0 N / cm² (20 kPa)',
      benchmark: 'GeckoSkin Physics Model',
      notes: 'Derived from assumed PDMS mushroom-tip contact mechanics under 0.1 N normal preload.',
      reliability: 'Theoretical Educational Approximation'
    },
    {
      sourceType: 'simulated',
      badge: 'In Silico Educational Model',
      parameter: 'Max Simulated Sensor Payload',
      value: '142 g (4 cm² Patch)',
      benchmark: 'Safety Factor SF = 2.8x',
      notes: 'Assumes clean, dry epidermis with 85% conformal pillar engagement.',
      reliability: 'Theoretical Educational Approximation'
    },
    {
      sourceType: 'simulated',
      badge: 'In Silico Educational Model',
      parameter: 'Retained Adhesion after 50 Cycles',
      value: '89% (With Saline Cleaning)',
      benchmark: 'Cyclic Wear Simulator',
      notes: 'Models mechanical tip fatigue with complete particulate wash-off.',
      reliability: 'Theoretical Educational Approximation'
    },
    {
      sourceType: 'physical',
      badge: 'Physical GeckoSkin Lab Prototype',
      parameter: 'Direct Benchtop Tensile Measurement',
      value: 'Pending Cleanroom Molding',
      benchmark: 'Stage 6 Protocol (ASTM D3330)',
      notes: 'Physical micro-casting of PDMS Sylgard 184 sheets planned in future university lab phase.',
      reliability: 'Not Yet Measured (No Physical Data Claimed)'
    }
  ];

  const filteredRecords = dataRecords.filter(r => 
    dataFilter === 'all' || r.sourceType === dataFilter
  );

  return (
    <section id="results" className="py-16 md:py-24 bg-[#f4f8f4] border-b border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-300 inline-flex items-center gap-1.5">
            <Sprout className="w-3.5 h-3.5 text-emerald-700" />
            <span>Section 09 • Scientific Data Integrity</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Testing &amp; Results Dashboard
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            In accordance with academic rigor, this dashboard strictly segregates verified peer-reviewed literature, educational simulation outputs, and future physical prototype milestones.
          </p>
        </div>

        {/* 3-Tier Data Provenance Triptych Banners in Nature Greens */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          
          <div className="bg-emerald-50/90 border-2 border-emerald-300 rounded-3xl p-5 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase font-mono mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Tier 1: Published Research</span>
              </div>
              <p className="text-xs text-emerald-950 leading-relaxed">
                Empirical experimental data extracted directly from cited peer-reviewed literature (Nature, PNAS, Adv. Funct. Mater.).
              </p>
            </div>
            <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full mt-3 inline-block self-start border border-emerald-200">
              Status: Verified Scientific Baseline
            </span>
          </div>

          <div className="bg-green-50/90 border-2 border-green-300 rounded-3xl p-5 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-2 text-green-900 font-bold text-xs uppercase font-mono mb-2">
                <FlaskConical className="w-4 h-4 text-green-700" />
                <span>Tier 2: In Silico Simulation</span>
              </div>
              <p className="text-xs text-green-950 leading-relaxed">
                Computational models illustrating force equations (F = τ × A × η). Designed for student demonstration and parametric exploration.
              </p>
            </div>
            <span className="text-[10px] font-mono font-bold text-green-800 bg-green-100 px-2.5 py-0.5 rounded-full mt-3 inline-block self-start border border-green-200">
              Status: Illustrative Mathematical Model
            </span>
          </div>

          <div className="bg-amber-50/90 border-2 border-amber-300/80 rounded-3xl p-5 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase font-mono mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
                <span>Tier 3: Physical Device Testing</span>
              </div>
              <p className="text-xs text-amber-950 leading-relaxed">
                Physical hardware characterization. Transparently declared: No physical GeckoSkin prototype has been tested on human patients.
              </p>
            </div>
            <span className="text-[10px] font-mono font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full mt-3 inline-block self-start border border-amber-200">
              Status: Future Cleanroom Roadmap
            </span>
          </div>

        </div>

        {/* Dashboard Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-900 font-bold">
            <Database className="w-4 h-4 text-emerald-700" />
            <span>FILTER PROVENANCE DATA:</span>
          </div>

          <div className="flex bg-white p-1 rounded-2xl border border-emerald-900/10 text-xs font-medium shadow-2xs">
            <button
              onClick={() => setDataFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                dataFilter === 'all' ? 'bg-emerald-700 text-white font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Records ({dataRecords.length})
            </button>
            <button
              onClick={() => setDataFilter('literature')}
              className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                dataFilter === 'literature' ? 'bg-emerald-700 text-white font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Literature Data
            </button>
            <button
              onClick={() => setDataFilter('simulated')}
              className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                dataFilter === 'simulated' ? 'bg-emerald-700 text-white font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Simulation Data
            </button>
            <button
              onClick={() => setDataFilter('physical')}
              className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                dataFilter === 'physical' ? 'bg-emerald-700 text-white font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Physical Lab Data
            </button>
          </div>
        </div>

        {/* Data Records Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRecords.map((record, idx) => (
            <div 
              key={idx}
              className={`bg-white rounded-3xl p-6 border-2 shadow-2xs flex flex-col justify-between transition-all ${
                record.sourceType === 'literature' ? 'border-emerald-200 hover:border-emerald-400' :
                record.sourceType === 'simulated' ? 'border-green-200 hover:border-green-400' :
                'border-amber-200 hover:border-amber-400'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                    record.sourceType === 'literature' ? 'bg-emerald-100 text-emerald-900' :
                    record.sourceType === 'simulated' ? 'bg-green-100 text-green-900' :
                    'bg-amber-100 text-amber-950'
                  }`}>
                    {record.badge}
                  </span>
                </div>

                <div className="text-xs text-slate-500 font-mono">
                  {record.parameter}
                </div>

                <div className="text-2xl font-black text-slate-900 font-mono my-1.5">
                  {record.value}
                </div>

                <div className="text-xs font-semibold text-emerald-700">
                  {record.benchmark}
                </div>

                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {record.notes}
                </p>
              </div>

              <div className="pt-3 mt-4 border-t border-slate-100 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <span>Data Classification:</span>
                <span className="font-bold text-slate-700">{record.reliability}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
