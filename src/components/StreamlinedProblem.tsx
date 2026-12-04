import React from 'react';
import { HeartCrack, AlertTriangle, Ban, Trash2, Check, X, Leaf } from 'lucide-react';

export const StreamlinedProblem: React.FC = () => {
  return (
    <section id="problem" className="py-16 md:py-20 bg-white border-b border-emerald-900/10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            <span>Part 1: The Problem</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Conventional Medical Tape Fails Patients
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Standard medical tapes rely on chemical pressure-sensitive adhesives that bond aggressively to delicate skin cells, causing acute trauma and immense material waste.
          </p>
        </div>

        {/* 4 Core Pain Points */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          
          <div className="bg-[#fcfdfc] p-5 rounded-2xl border border-emerald-900/10 hover:border-emerald-300 transition-all shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center mb-3">
              <HeartCrack className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm mb-1.5">
              Epidermal Stripping
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Chemical glue bonds stronger than the superficial skin layer. Peeling tears off stratum corneum cells, causing pain, open sores, and infections.
            </p>
          </div>

          <div className="bg-[#fcfdfc] p-5 rounded-2xl border border-emerald-900/10 hover:border-emerald-300 transition-all shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm mb-1.5">
              Contact Dermatitis
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Acrylate monomers and tackifiers cause allergic redness, itching, and rashes—especially in chronic cardiac and diabetic monitoring patients.
            </p>
          </div>

          <div className="bg-[#fcfdfc] p-5 rounded-2xl border border-emerald-900/10 hover:border-emerald-300 transition-all shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
              <Ban className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm mb-1.5">
              Sticky Chemical Residue
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Standard glue shears upon removal, leaving persistent sticky gunk on patient skin that requires rubbing or harsh chemical wipes to dissolve.
            </p>
          </div>

          <div className="bg-[#fcfdfc] p-5 rounded-2xl border border-emerald-900/10 hover:border-emerald-300 transition-all shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center mb-3">
              <Trash2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm mb-1.5">
              Single-Use Plastic Waste
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Adhesive patches lose tack once removed and cannot be reapplied. Billions of non-biodegradable adhesive plastic backings are incinerated yearly.
            </p>
          </div>

        </div>

        {/* Quick Head-to-Head Comparison Card */}
        <div className="bg-gradient-to-r from-slate-900 via-[#032318] to-emerald-950 text-white rounded-3xl p-6 sm:p-8 border border-emerald-900/60 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            {/* The Old Way */}
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-rose-300 text-xs font-mono font-bold uppercase">
                <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                <span>Conventional Adhesive Tape</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <X className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Aggressive chemical acrylic glue</span>
                </li>
                <li className="flex items-center gap-2">
                  <X className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Painful removal tears fragile skin</span>
                </li>
                <li className="flex items-center gap-2">
                  <X className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Leaves sticky residues on epidermis</span>
                </li>
                <li className="flex items-center gap-2">
                  <X className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>100% disposable after a single use</span>
                </li>
              </ul>
            </div>

            {/* The GeckoSkin Way */}
            <div className="bg-emerald-900/40 rounded-2xl p-5 border border-emerald-500/50 space-y-3">
              <div className="flex items-center gap-2 text-lime-300 text-xs font-mono font-bold uppercase">
                <Leaf className="w-4 h-4 text-lime-300" />
                <span>GeckoSkin Reversible Dry Adhesion</span>
              </div>
              <ul className="space-y-2 text-xs text-emerald-100">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-lime-400 shrink-0" />
                  <span><strong>100% physical dry grip</strong> (Van der Waals forces)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-lime-400 shrink-0" />
                  <span><strong>Pain-free directional peeling</strong> (~30° peel angle)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-lime-400 shrink-0" />
                  <span><strong>Zero chemical residue</strong> left on patient skin</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-lime-400 shrink-0" />
                  <span><strong>Reusable &amp; washable</strong> over dozens of cycles</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
