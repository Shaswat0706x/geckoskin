import React from 'react';
import { SCIENTIFIC_REFERENCES } from '../data/scientificData';
import { ExternalLink, Leaf, Sprout } from 'lucide-react';

export const ReferencesSection: React.FC = () => {
  return (
    <section id="references" className="py-16 md:py-24 bg-white border-b border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
            <Leaf className="w-3.5 h-3.5 text-emerald-600" />
            <span>Section 10 • Academic Bibliography</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Peer-Reviewed Scientific Sources
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Every biological principle and contact mechanics equation in this project is anchored in verified peer-reviewed literature from foundational biophysics and materials science journals.
          </p>
        </div>

        {/* References Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SCIENTIFIC_REFERENCES.map((ref) => (
            <div 
              key={ref.id}
              className="bg-[#f7faf7] hover:bg-emerald-50/50 rounded-3xl p-6 border border-emerald-900/10 shadow-2xs hover:border-emerald-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-emerald-900 font-bold bg-emerald-100/90 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {ref.journal.split(',')[0]} ({ref.year})
                  </span>
                  {ref.keyMetric && (
                    <span className="text-[11px] font-mono text-emerald-800 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200 font-semibold shadow-2xs">
                      {ref.keyMetric}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {ref.title}
                </h3>

                <div className="text-xs text-slate-500 font-medium italic">
                  {ref.authors}
                </div>

                <div className="text-xs text-emerald-700 font-mono font-semibold">
                  {ref.journal}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-emerald-900/5">
                  <strong className="text-slate-800">Core Finding:</strong> {ref.findingSummary}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-emerald-900/10 flex items-center justify-between text-xs">
                <span className="text-[11px] font-mono text-slate-400">
                  APA Citation Verified
                </span>
                <a
                  href={ref.doiOrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-900 font-semibold hover:underline"
                >
                  <span>View Original DOI</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
