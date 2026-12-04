import React, { useState } from 'react';
import { 
  HeartPulse, 
  Thermometer, 
  Activity, 
  Baby, 
  Leaf,
  Sprout,
  ShieldAlert
} from 'lucide-react';

export const ApplicationsSection: React.FC = () => {
  const [selectedApp, setSelectedApp] = useState<number>(0);

  const applications = [
    {
      title: 'Continuous Ambulatory ECG Cardiac Monitor',
      tagline: '72-Hour Arrhythmia Telemetry Without Skin Irritation',
      icon: HeartPulse,
      targetPayloadMass: '12 – 18 grams',
      recommendedSite: 'Subclavicular fossa / Upper chest',
      wearDuration: 'Up to 72 hours (re-attachable after showering)',
      clinicalProblemSolved: 'Standard acrylic Holter patches cause erythema and pruritus in up to 15% of patients, leading to premature detachment and missed arrhythmia diagnoses.',
      geckoskinAdvantage: 'Pain-free peeling allows the patient to remove the patch to bathe, rinse off skin oils, and re-apply without purchasing new disposables.',
      regulatoryNeeds: 'ANSI/AAMI EC12 disposable ECG electrode standards equivalent; noise floor impedance testing on dry skin.'
    },
    {
      title: 'Continuous Core-Skin Temperature Patch',
      tagline: 'Precision Thermal Monitoring for Inpatient & Pediatric Wards',
      icon: Thermometer,
      targetPayloadMass: '6 – 10 grams',
      recommendedSite: 'Axillary region or temple',
      wearDuration: 'Continuous multi-day fever trend monitoring',
      clinicalProblemSolved: 'Traditional adhesive thermometers tear fragile skin upon removal and lose stickiness when the patient sweats feverishly.',
      geckoskinAdvantage: 'Ultra-low mass profile matches minimal required adhesion force, allowing gentle silicone encapsulation and high moisture vapor transmission.',
      regulatoryNeeds: 'ASTM E1112 clinical thermometry accuracy benchmarks (±0.1°C); skin thermal resistance calibration.'
    },
    {
      title: 'Non-Invasive Sweat / Interstitial Biosensors',
      tagline: 'Microfluidic Biomarker Telemetry (Glucose, Lactate, Cortisol)',
      icon: Activity,
      targetPayloadMass: '15 – 22 grams',
      recommendedSite: 'Volar forearm or upper deltoid',
      wearDuration: 'Single work shift or athletic exercise session (4–8 hours)',
      clinicalProblemSolved: 'Commercial sweat sensors rely on aggressive perimeter glues that leave gooey residues and damage stratum corneum barrier function.',
      geckoskinAdvantage: 'Dry micropillars isolate the microfluidic collection orifice cleanly without chemical adhesive polymers leaching into biofluids.',
      regulatoryNeeds: 'Evaluation of microfluidic seal integrity against lateral sweat leakage under shear.'
    },
    {
      title: 'Pediatric & Geriatric Fragile-Skin Telemetry',
      tagline: 'Trauma-Free Monitoring for Neonates and Vulnerable Epidermis',
      icon: Baby,
      targetPayloadMass: '8 – 14 grams',
      recommendedSite: 'Dorsal torso or upper arm',
      wearDuration: 'Intermittent clinical telemetry check-ups',
      clinicalProblemSolved: 'Neonatal skin is up to 30% thinner than adult skin. Routine adhesive peeling can cause epidermal stripping, open wounds, and systemic infection.',
      geckoskinAdvantage: 'Directional 30° peeling eliminates tensile tearing forces, preserving fragile stratum corneum integrity completely.',
      regulatoryNeeds: 'Pediatric clinical trials, stringent ISO 10993 cytotoxicity testing, and zero-residue skin biocompatibility.'
    }
  ];

  return (
    <section id="applications" className="py-16 md:py-24 bg-[#f4f8f4] border-b border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-300 inline-flex items-center gap-1.5">
            <Sprout className="w-3.5 h-3.5 text-emerald-700" />
            <span>Section 07 • Medical Sensor Translation</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Potential Real-World Medical Applications
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            GeckoSkin is engineered specifically for lightweight, non-invasive wearable sensors. Explore four promising healthcare scenarios where reversible dry adhesion offers significant clinical benefits.
          </p>
        </div>

        {/* Interactive Application Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Application Selectors */}
          <div className="lg:col-span-5 space-y-3">
            {applications.map((app, idx) => {
              const Icon = app.icon;
              const isSelected = selectedApp === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedApp(idx)}
                  className={`w-full text-left p-4 rounded-3xl border-2 transition-all cursor-pointer flex items-center gap-4 ${
                    isSelected
                      ? 'border-emerald-600 bg-white shadow-md ring-2 ring-emerald-500/20'
                      : 'border-emerald-900/10 bg-white/70 hover:bg-white text-slate-700'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-emerald-700 text-white' : 'bg-emerald-100/80 text-emerald-800'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {app.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                      {app.tagline}
                    </p>
                  </div>
                </button>
              );
            })}

            <div className="p-4 bg-amber-50/90 rounded-2xl border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>Research Clarification:</strong> These represent proposed target scenarios. Any clinical deployment requires comprehensive biocompatibility, signal quality, and regulatory validation.
              </span>
            </div>
          </div>

          {/* Right: Detailed Application Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-emerald-900/10 shadow-sm p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-emerald-800 mb-2">
                <span>APPLICATION PROFILE 0{selectedApp + 1}</span>
                <span className="font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 text-emerald-900">
                  Target Mass: {applications[selectedApp].targetPayloadMass}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">
                {applications[selectedApp].title}
              </h3>
              <p className="text-sm text-emerald-700 font-semibold mt-1">
                {applications[selectedApp].tagline}
              </p>
            </div>

            {/* Metric Pills */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[#f7faf7] p-3 rounded-2xl border border-emerald-900/10">
                <span className="text-slate-500 block text-[11px] font-mono">Recommended Anatomical Site:</span>
                <strong className="text-slate-900">{applications[selectedApp].recommendedSite}</strong>
              </div>
              <div className="bg-[#f7faf7] p-3 rounded-2xl border border-emerald-900/10">
                <span className="text-slate-500 block text-[11px] font-mono">Intended Wear Duration:</span>
                <strong className="text-slate-900">{applications[selectedApp].wearDuration}</strong>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-200">
                <strong className="text-rose-950 font-bold block mb-1">
                  Conventional Adhesive Challenge:
                </strong>
                <p className="text-rose-900 leading-relaxed">
                  {applications[selectedApp].clinicalProblemSolved}
                </p>
              </div>

              <div className="bg-emerald-50/90 p-4 rounded-2xl border border-emerald-200">
                <strong className="text-emerald-950 font-bold block mb-1 flex items-center gap-1.5">
                  <Leaf className="w-4 h-4 text-emerald-700" /> Proposed GeckoSkin Advantage:
                </strong>
                <p className="text-emerald-950 leading-relaxed">
                  {applications[selectedApp].geckoskinAdvantage}
                </p>
              </div>

              <div className="bg-slate-100/80 p-4 rounded-2xl border border-slate-200 text-slate-700">
                <strong className="text-slate-900 font-bold block mb-1 font-mono text-xs">
                  Required Medical Device Validation:
                </strong>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {applications[selectedApp].regulatoryNeeds}
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
