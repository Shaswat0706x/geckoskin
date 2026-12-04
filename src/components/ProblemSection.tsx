import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Trash2, 
  Sparkles, 
  Ban, 
  Droplets, 
  Check, 
  HeartCrack,
  Leaf,
  Sprout,
  ShieldCheck
} from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const [activeComparisonTab, setActiveComparisonTab] = useState<'all' | 'clinical' | 'environmental'>('all');

  const failureModes = [
    {
      title: 'Epidermal Stripping & Painful Removal',
      icon: HeartCrack,
      tag: 'Clinical Trauma',
      description: 'Acrylic pressure-sensitive adhesives form chemical bonds stronger than the cohesive strength of superficial epidermal skin cells, tearing stratum corneum during daily removal.',
      affectedGroups: 'Neonates, elderly patients, cancer chemotherapy patients, and fragile-skin conditions (MARSI).',
      stat: 'Affects up to 15% of hospitalized elderly patients'
    },
    {
      title: 'Contact Dermatitis & Allergic Reaction',
      icon: AlertTriangle,
      tag: 'Immune Response',
      description: 'Residual acrylate monomers, tackifying resins, and latex cross-linkers provoke allergic contact dermatitis, redness, pruritus, and localized inflammation under occlusive tape.',
      affectedGroups: 'Patients undergoing chronic telemetry (holter monitors, insulin pumps, continuous glucose monitors).',
      stat: 'Over 12% of chronic telemetry wearers report erythema'
    },
    {
      title: 'Stubborn Chemical Residue',
      icon: Ban,
      tag: 'Hygiene & Comfort',
      description: 'Glue matrices shear and leave sticky polymerized residues on the patient’s dermis. Cleaning often requires harsh chemical solvents or abrasive scrubbing that further harms skin barrier.',
      affectedGroups: 'All routine clinical adhesive users.',
      stat: 'Requires secondary solvent wipes in >40% of cases'
    },
    {
      title: 'Single-Use Environmental Waste',
      icon: Trash2,
      tag: 'Ecological Impact',
      description: 'Standard medical tapes, ECG pads, and adhesive telemetry patches cannot be reattached once peeled. Billions of non-biodegradable adhesive plastic backings end up in biohazard incinerators.',
      affectedGroups: 'Global healthcare system and ecological footprint.',
      stat: 'Billions of disposable plastic ECG pads incinerated yearly'
    },
    {
      title: 'Adhesion Failure Under Sweat & Sebum',
      icon: Droplets,
      tag: 'Functional Loss',
      description: 'Trapped sweat and sebum soften the chemical glue layer, resulting in premature edge curling, telemetry signal artifact, or complete sensor detachment during patient movement.',
      affectedGroups: 'Ambulatory cardiac patients, active children, and feverish inpatients.',
      stat: 'Leading cause of false telemetry lead disconnect alarms'
    }
  ];

  const comparisonData = [
    {
      parameter: 'Adhesion Mechanism',
      conventional: 'Chemical pressure-sensitive glue (acrylic, silicone gel, tackifiers)',
      geckoskin: 'Sub-nanometer Van der Waals intermolecular physical attraction',
      geckoskinAdvantage: true,
      category: 'clinical'
    },
    {
      parameter: 'Removal Trauma',
      conventional: 'High shear/tensile peel force; frequently strips stratum corneum cells',
      geckoskin: 'Directional peeling (~30° angle) with near-zero normal tensile pulling',
      geckoskinAdvantage: true,
      category: 'clinical'
    },
    {
      parameter: 'Skin Residue',
      conventional: 'Frequent sticky polymer remnants requiring chemical solvent removal',
      geckoskin: '100% dry; leaves zero chemical residue or solvent film on epidermis',
      geckoskinAdvantage: true,
      category: 'clinical'
    },
    {
      parameter: 'Reusability & Life Cycle',
      conventional: 'Strictly single-use; discarded after each inspection or bath',
      geckoskin: 'Re-attachable; washable with saline/alcohol to restore clean pillar contact',
      geckoskinAdvantage: true,
      category: 'environmental'
    },
    {
      parameter: 'Biocompatibility Risk',
      conventional: 'Known monomer sensitizers and allergic contact dermatitis potential',
      geckoskin: 'Inert, medical-grade PDMS elastomer candidate (zero monomer leachable)',
      geckoskinAdvantage: true,
      category: 'clinical'
    },
    {
      parameter: 'Current Clinical Status',
      conventional: 'FDA-cleared, decades of established global hospital supply chains',
      geckoskin: 'Early student research concept; requires formal benchtop & biocompatibility trials',
      geckoskinAdvantage: false,
      category: 'environmental'
    }
  ];

  const filteredComparison = comparisonData.filter(item => 
    activeComparisonTab === 'all' || item.category === activeComparisonTab
  );

  return (
    <section id="problem" className="py-16 md:py-24 bg-white border-b border-emerald-900/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
            <Sprout className="w-3.5 h-3.5 text-emerald-600" />
            <span>The Healthcare &amp; Ecological Challenge</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The Hidden Cost of Conventional Medical Glues
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Medical adhesives are vital in modern care, yet repeated chemical adhesion presents recognized clinical discomfort and massive plastic waste.
            <span className="block text-sm text-slate-500 mt-1 italic">
              (Note: Conventional tapes remain standard care; this analysis focuses on use cases where repeated peeling causes patient distress.)
            </span>
          </p>
        </div>

        {/* Failure Modes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {failureModes.map((mode, index) => {
            const Icon = mode.icon;
            return (
              <div 
                key={index}
                className="bg-[#fcfdfc] hover:bg-emerald-50/40 rounded-3xl p-6 border border-emerald-900/10 transition-all hover:border-emerald-300 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-2xl bg-amber-100/90 text-amber-900 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-amber-700" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/60">
                      {mode.tag}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {mode.title}
                  </h3>
                  
                  <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                    {mode.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-emerald-900/5 space-y-1.5">
                  <div className="text-xs text-slate-500 font-medium">
                    <strong className="text-slate-700">Clinical Focus:</strong> {mode.affectedGroups}
                  </div>
                  <div className="text-xs font-semibold text-emerald-900 bg-emerald-100/70 px-2.5 py-1 rounded-lg inline-block border border-emerald-200/60">
                    {mode.stat}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Central Nature Biomimicry Inquiry Card */}
          <div className="bg-gradient-to-br from-[#064e3b] via-[#065f46] to-[#042f2e] text-white rounded-3xl p-6 border border-emerald-500/40 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-6 -mt-6 w-32 h-32 bg-emerald-400/20 rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-800/90 text-emerald-200 mb-4 border border-emerald-700">
                <Leaf className="w-3.5 h-3.5 text-lime-300" />
                <span>The Nature-Inspired Alternative</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                "What if wearable medical patches attached through reusable physical mechanics rather than chemical glues?"
              </h3>
              <p className="text-sm text-emerald-100/90 leading-relaxed">
                By replacing chemical bonding with microscopic setae-inspired structures, we can investigate zero-residue attachment that can be peeled and reapplied repeatedly without epidermal injury or plastic waste.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-emerald-700/80 relative">
              <a
                href="#biology"
                className="inline-flex items-center gap-2 text-xs font-semibold text-lime-300 hover:text-white transition-colors"
              >
                <span>Discover how forest geckos solved this 50 million years ago</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Head-to-Head Comparison Table */}
        <div className="bg-[#f7faf7] rounded-3xl border border-emerald-900/10 p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-emerald-600" />
                <span>Comparative Engineering Analysis</span>
              </h3>
              <p className="text-sm text-slate-500">
                Conventional synthetic glue vs GeckoSkin nature-inspired dry adhesion
              </p>
            </div>

            <div className="flex bg-white p-1 rounded-2xl border border-emerald-900/10 text-xs font-medium self-start sm:self-auto shadow-2xs">
              <button
                onClick={() => setActiveComparisonTab('all')}
                className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeComparisonTab === 'all' ? 'bg-emerald-700 text-white font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Metrics
              </button>
              <button
                onClick={() => setActiveComparisonTab('clinical')}
                className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeComparisonTab === 'clinical' ? 'bg-emerald-700 text-white font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Clinical &amp; Skin
              </button>
              <button
                onClick={() => setActiveComparisonTab('environmental')}
                className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeComparisonTab === 'environmental' ? 'bg-emerald-700 text-white font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Ecology &amp; Status
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-emerald-900/10 text-xs font-mono uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Evaluation Parameter</th>
                  <th className="py-3 px-4 bg-slate-100/70 rounded-t-xl">Conventional Medical Glue</th>
                  <th className="py-3 px-4 bg-emerald-100/70 rounded-t-xl text-emerald-950 font-bold">
                    GeckoSkin Biomimetic Dry Adhesive
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-900/5 text-sm">
                {filteredComparison.map((row, index) => (
                  <tr key={index} className="hover:bg-white/80 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      {row.parameter}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 bg-slate-100/40">
                      <div className="flex items-start gap-2">
                        <span className="text-amber-600 mt-0.5">•</span>
                        <span>{row.conventional}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-800 bg-emerald-50/50 font-medium">
                      <div className="flex items-start gap-2">
                        {row.geckoskinAdvantage ? (
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <span className="text-amber-600 font-bold shrink-0 mt-0.5">⚠</span>
                        )}
                        <span>{row.geckoskin}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 text-[11px] text-slate-400 font-mono text-center sm:text-left">
            * Note: While GeckoSkin offers physical advantages in skin gentleness and reusability, conventional adhesives have established clinical clearance and lower current unit cost.
          </div>
        </div>

      </div>
    </section>
  );
};
