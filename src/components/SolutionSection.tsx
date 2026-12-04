import React, { useState } from 'react';
import { PATCH_LAYERS } from '../data/scientificData';
import { 
  Layers, 
  AlertTriangle, 
  CheckCircle2, 
  Microscope, 
  Leaf,
  Sprout,
  ShieldCheck
} from 'lucide-react';

export const SolutionSection: React.FC = () => {
  const [selectedLayerId, setSelectedLayerId] = useState<number>(4); // default to adhesive layer

  const selectedLayer = PATCH_LAYERS.find(l => l.id === selectedLayerId) || PATCH_LAYERS[3];

  const attachmentSteps = [
    {
      step: '1. Cleanse & Dry Skin',
      action: 'Swab target epidermal site with alcohol-free saline to remove superficial sebum; allow surface to air dry completely.'
    },
    {
      step: '2. Normal Contact Placement',
      action: 'Gently align the GeckoSkin patch over the sensor zone and apply light thumb pressure (~0.1–0.2 N/cm²) for 2 seconds.'
    },
    {
      step: '3. Micro-Pillar Conformation',
      action: 'Mushroom-capped micropillars conform elastically into epidermal micro-ridges, initiating sub-nanometer Van der Waals coupling.'
    },
    {
      step: '4. Stable Physiological Telemetry',
      action: 'Flexible telemetry electronics stream ECG/temperature data while the compliant elastomer backing flexes with body motion.'
    },
    {
      step: '5. Directional 30° Peel Detachment',
      action: 'Peel the patch corner back at a 30° angle. Pillars unzip sequentially with zero pain, zero skin stripping, and zero sticky residue.'
    },
    {
      step: '6. Rinse & Reusability Protocol',
      action: 'Rinse micropillar surface with saline or mild water if contaminated with debris; dry and store for next cycle.'
    }
  ];

  const realWorldLimitations = [
    {
      title: 'Perspiration & Moisture Film',
      impact: 'Trapped sweat creates a fluid boundary layer that blocks intimate sub-nanometer Van der Waals contact.',
      mitigation: 'Engineered moisture-vapor transmission channels in the backing to facilitate sweat evaporation.'
    },
    {
      title: 'Epidermal Sebum & Lipids',
      impact: 'Natural skin oils act as boundary lubricants, reducing shear adhesion capacity by up to 65%.',
      mitigation: 'Requires brief pre-cleaning protocol and periodical patch sanitization with mild soapy rinse.'
    },
    {
      title: 'Hair Follicles & Skin Grooves',
      impact: 'Dense body hair props the patch away from stratum corneum, reducing engaged contact fraction.',
      mitigation: 'Recommend placement on low-hair sites (inner forearm, subclavicular) or light hair clipping.'
    },
    {
      title: 'Dynamic Skin Strain & Flexure',
      impact: 'Joint rotation and muscle flexing induce shear stress concentrations along patch perimeters.',
      mitigation: 'Low-modulus PDMS buffer substrate (~1 MPa) matches skin compliance and absorbs strain energy.'
    }
  ];

  return (
    <section id="solution" className="py-16 md:py-24 bg-[#f4f8f4] border-b border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-emerald-800 font-bold text-xs tracking-wider uppercase font-mono bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-300 inline-flex items-center gap-1.5">
            <Sprout className="w-3.5 h-3.5 text-emerald-700" />
            <span>Section 05 • Proposed Product Architecture</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The GeckoSkin Patch Concept
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            A flexible, multi-layer dry-adhesive wearable patch engineered to hold lightweight biometric telemetry nodes on human skin without conventional glue.
          </p>
        </div>

        {/* 4-Layer Interactive Architecture */}
        <div className="bg-white rounded-3xl border border-emerald-900/10 p-6 sm:p-8 mb-14 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-emerald-900/10">
            <div>
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-emerald-600" />
                <span>Four-Layer Engineered Stack</span>
              </h3>
              <p className="text-xs text-slate-500">
                Click any layer in the exploded diagram to inspect its materials, dimensions, and role
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200">
              <Layers className="w-3.5 h-3.5 text-emerald-600" />
              <span>Interactive Layer Inspector</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual Exploded Diagram & Layer Selector */}
            <div className="lg:col-span-6 space-y-3">
              {PATCH_LAYERS.map((layer) => {
                const isSelected = selectedLayerId === layer.id;
                return (
                  <button
                    key={layer.id}
                    onClick={() => setSelectedLayerId(layer.id)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/80 shadow-sm ring-2 ring-emerald-500/20'
                        : 'border-slate-200 bg-white hover:bg-emerald-50/40 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                        isSelected ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {layer.id}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {layer.name}
                        </div>
                        <div className="text-xs text-slate-500 font-mono">
                          {layer.candidateMaterial.split(' / ')[0]}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-emerald-100/60 text-emerald-900">
                        {layer.thickness}
                      </span>
                    </div>
                  </button>
                );
              })}

              <div className="text-center pt-2 text-xs text-emerald-800/60 font-mono">
                ↑ Click any tier to load chemical &amp; physical specifications
              </div>
            </div>

            {/* Layer Detail Inspector Card */}
            <div className="lg:col-span-6 bg-gradient-to-b from-[#042319] via-[#021c13] to-[#01140d] text-white rounded-3xl p-6 sm:p-7 border border-emerald-900/60 shadow-xl flex flex-col justify-between min-h-[380px]">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-emerald-300 mb-2">
                  <span>LAYER {selectedLayer.id} OF 4</span>
                  <span>EST. THICKNESS: {selectedLayer.thickness}</span>
                </div>

                <h4 className="text-xl font-bold text-white mb-2">
                  {selectedLayer.name}
                </h4>

                <div className="bg-emerald-950/70 rounded-2xl p-3.5 border border-emerald-700/60 mb-4">
                  <div className="text-[11px] font-mono text-emerald-300 uppercase tracking-wide mb-0.5">
                    Candidate Research Material:
                  </div>
                  <div className="text-sm font-semibold text-emerald-100">
                    {selectedLayer.candidateMaterial}
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="text-xs text-slate-300">
                    <strong className="text-emerald-300">Primary Mechanical Role:</strong> {selectedLayer.role}
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                      Engineering Specifications:
                    </span>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {selectedLayer.engineeringDetails.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-lime-400 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-emerald-900/80 flex items-center justify-between text-[11px] text-emerald-400/80 font-mono">
                <span>Material Safety: ISO 10993 Screening</span>
                <span className="text-lime-300 font-bold">0% Chemical Glue</span>
              </div>
            </div>

          </div>
        </div>

        {/* Material Deep-Dive: Why PDMS? in Lush Forest Tone */}
        <div className="bg-gradient-to-br from-[#064e3b] via-[#065f46] to-[#043328] text-white rounded-3xl p-6 sm:p-8 mb-14 shadow-xl border border-emerald-600/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-10 -mt-10 w-48 h-48 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-900/90 text-emerald-200 border border-emerald-700">
                <Microscope className="w-3.5 h-3.5 text-emerald-300" />
                <span>Polymer Spotlight</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Candidate Polymer: Polydimethylsiloxane (PDMS)
              </h3>
              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
                PDMS (specifically Sylgard 184 formulations) is the gold standard elastomer for micro-molding biomimetic adhesive arrays in academic research. Its siloxane backbone (-Si-O-) provides an exceptionally low glass transition temperature (~ -125°C), ensuring rubbery flexibility at skin temperature.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-emerald-200">
                <div className="bg-emerald-950/70 p-3.5 rounded-2xl border border-emerald-700/80">
                  <div className="font-bold text-white mb-0.5 flex items-center gap-1">
                    <Leaf className="w-3.5 h-3.5 text-lime-400" /> Low Young’s Modulus
                  </div>
                  <div>~0.8 to 1.5 MPa, matching human stratum corneum to conform with skin wrinkles.</div>
                </div>
                <div className="bg-emerald-950/70 p-3.5 rounded-2xl border border-emerald-700/80">
                  <div className="font-bold text-white mb-0.5 flex items-center gap-1">
                    <Sprout className="w-3.5 h-3.5 text-lime-400" /> Soft Lithography Molding
                  </div>
                  <div>Replicates nanoscale features down to 50 nm with high fidelity from silicon master molds.</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-emerald-950/90 p-5 rounded-3xl border border-emerald-700/60 text-xs space-y-3">
              <div className="font-mono text-lime-300 uppercase tracking-wider font-bold">
                R&amp;D Validation Requirements for PDMS:
              </div>
              <p className="text-emerald-200 leading-relaxed">
                PDMS is a <strong>research prototyping candidate</strong>, not an automatic guarantee of clinical readiness. A medical-grade device requires:
              </p>
              <ul className="space-y-1.5 text-emerald-100">
                <li className="flex items-start gap-1.5">
                  <span className="text-amber-400 font-bold">•</span>
                  <span><strong>Uncured Oligomer Leaching:</strong> Extraction of uncrosslinked silicone chains to prevent skin pore clogging.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-amber-400 font-bold">•</span>
                  <span><strong>Sterilization Compatibility:</strong> Ensuring low-temperature Ethylene Oxide (EtO) or Gamma irradiation does not embrittle micro-pillars.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-amber-400 font-bold">•</span>
                  <span><strong>Biocompatibility Testing:</strong> Formally passing ISO 10993 cytotoxicity, sensitization, and intracutaneous reactivity tests.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Attachment & Detachment Sequence */}
        <div className="bg-white rounded-3xl border border-emerald-900/10 p-6 sm:p-8 mb-14 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-emerald-600" />
            <span>Proposed Clinical Attachment &amp; Detachment Protocol</span>
          </h3>
          <p className="text-sm text-slate-500 mb-6">
            Recommended step-by-step procedure for healthcare staff and patients
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {attachmentSteps.map((st, i) => (
              <div key={i} className="bg-[#f7faf7] p-4 rounded-2xl border border-emerald-900/10 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono font-bold text-emerald-700 mb-1">
                    Step {i + 1}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1.5">
                    {st.step.split('. ')[1]}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {st.action}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Candid Disclosure of Design Limitations */}
        <div className="bg-amber-50/80 border border-amber-300/80 rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-700" />
            <h3 className="text-lg font-bold text-amber-950">
              Essential Scientific Limitations &amp; Real-World Challenges
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-amber-900 mb-6 leading-relaxed">
            Gecko feet evolved to climb smooth jungle leaves and rock. Adapting dry adhesives to living human skin introduces challenges that must be transparently addressed:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {realWorldLimitations.map((lim, idx) => (
              <div key={idx} className="bg-white/90 p-4 rounded-2xl border border-amber-200 shadow-2xs">
                <h4 className="text-xs font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  {lim.title}
                </h4>
                <p className="text-xs text-slate-600 mb-2">
                  <strong className="text-slate-700">Physical Impact:</strong> {lim.impact}
                </p>
                <div className="text-xs text-emerald-900 bg-emerald-50 p-2 rounded-xl border border-emerald-200">
                  <strong>Engineering Mitigation:</strong> {lim.mitigation}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
