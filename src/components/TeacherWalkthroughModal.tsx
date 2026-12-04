import React, { useState } from 'react';
import { 
  GraduationCap, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  ExternalLink, 
  CheckCircle2,
  Volume2,
  Leaf
} from 'lucide-react';

interface TeacherWalkthroughModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TeacherWalkthroughModal: React.FC<TeacherWalkthroughModalProps> = ({ isOpen, onClose }) => {
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);

  const presentationSteps = [
    {
      stepNumber: 1,
      title: '1. The Real-Life Problem: Conventional Medical Tapes',
      sectionTarget: 'problem',
      keyTalkingPoint: 'Standard medical adhesives cause skin tearing in millions of patients yearly, leave sticky chemical residue, and generate vast amounts of non-reusable plastic waste.',
      whatToShow: 'Point out the 4 failure mode cards on screen: Epidermal Stripping, Contact Dermatitis, Chemical Residue, and Single-Use Waste.',
      conclusionTakeaway: 'The research question: Can we anchor medical telemetry sensors using physical microstructures rather than chemical glue?'
    },
    {
      stepNumber: 2,
      title: '2. Nature’s Inspiration: How Geckos Actually Stick',
      sectionTarget: 'approach',
      keyTalkingPoint: 'Crucial scientific fact: Geckos do NOT use suction or sticky fluids! Their dry grip comes from billions of microscopic spatulae engaging sub-nanometer Van der Waals forces.',
      whatToShow: 'Click the "1. Nature’s Biological Blueprint" tab in Our Approach to show the branching seta and spatulae illustration.',
      conclusionTakeaway: 'Evolution solved dry, residue-free, reversible adhesion through contact splitting.'
    },
    {
      stepNumber: 3,
      title: '3. Our Approach: The 4-Layer GeckoSkin Patch',
      sectionTarget: 'approach',
      keyTalkingPoint: 'We translate this biology into an engineered 4-layer patch using micro-molded PDMS elastomer with mushroom-headed micropillars.',
      whatToShow: 'Switch to the "2. The Engineered 4-Layer Patch" tab to show the protective cover, sensor PCB, soft cushion, and micropillar adhesive layer.',
      conclusionTakeaway: 'A compliant polymer matches human skin modulus (~1 MPa) to flex comfortably without tearing.'
    },
    {
      stepNumber: 4,
      title: '4. The Working Demo: Real-Time Attachment & Load Test',
      sectionTarget: 'demo',
      keyTalkingPoint: 'Watch the live simulator: we can attach the patch, load sensor weight, and test how moisture or reusability cycles affect holding capacity.',
      whatToShow: 'Click "Attach Patch", drag the Sensor Mass slider to 50g, and then click "Peel (30° Angle)" to demonstrate effortless release!',
      conclusionTakeaway: 'Demonstrates reversible dry attachment and directional peeling with zero residue.'
    },
    {
      stepNumber: 5,
      title: '5. Concluding Summary & Medical Horizon',
      sectionTarget: 'demo',
      keyTalkingPoint: 'GeckoSkin shows how nature inspires better medical technology, while acknowledging the rigorous testing still needed before clinical human use.',
      whatToShow: 'Read the official project closing statement below to conclude your presentation.',
      conclusionTakeaway: 'A clean, complete journey from biological adaptation to human application.'
    }
  ];

  if (!isOpen) return null;

  const currentStep = presentationSteps[currentStepIdx];
  const isFirst = currentStepIdx === 0;
  const isLast = currentStepIdx === presentationSteps.length - 1;

  const handleJumpToSection = (sectionId: string) => {
    onClose();
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-emerald-900/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#064e3b] to-[#043428] text-white p-5 sm:p-6 flex items-center justify-between border-b border-emerald-700/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-700/80 border border-emerald-400/50 flex items-center justify-center text-lime-300">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-lime-300 font-bold uppercase tracking-wider flex items-center gap-1">
                <Leaf className="w-3 h-3 text-lime-300" />
                <span>Presentation Walkthrough • Step {currentStep.stepNumber} of 5</span>
              </span>
              <h3 className="text-lg font-bold text-white">
                Teacher Demonstration Guide
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-emerald-200 hover:text-white hover:bg-emerald-700/60 transition-colors cursor-pointer"
            aria-label="Close presentation guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-emerald-100/50 h-1.5">
          <div 
            className="bg-emerald-600 h-full transition-all duration-300"
            style={{ width: `${((currentStepIdx + 1) / presentationSteps.length) * 100}%` }}
          />
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-5 overflow-y-auto">
          
          <div>
            <h4 className="text-xl font-extrabold text-slate-900">
              {currentStep.title}
            </h4>
          </div>

          {/* Talking Point */}
          <div className="bg-emerald-50/90 rounded-2xl p-4 border border-emerald-200 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-900 uppercase">
              <Volume2 className="w-4 h-4 text-emerald-700" />
              <span>What to Say to the Teacher:</span>
            </div>
            <p className="text-sm font-semibold text-emerald-950 leading-relaxed">
              "{currentStep.keyTalkingPoint}"
            </p>
          </div>

          {/* What to Show */}
          <div className="bg-[#f7faf7] rounded-2xl p-4 border border-emerald-900/10 space-y-1">
            <span className="text-xs font-mono font-bold text-slate-600 uppercase">
              What to Show on Screen:
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              {currentStep.whatToShow}
            </p>
          </div>

          {/* Takeaway */}
          <div className="bg-green-50/80 rounded-2xl p-4 border border-green-200 space-y-1">
            <span className="text-xs font-mono font-bold text-green-900 uppercase flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
              Key Takeaway:
            </span>
            <p className="text-xs sm:text-sm text-green-950 font-medium">
              {currentStep.conclusionTakeaway}
            </p>
          </div>

          {/* Official Concluding Statement on Step 5 */}
          {isLast && (
            <div className="bg-gradient-to-b from-[#032318] to-[#01140d] text-white p-5 rounded-2xl border border-emerald-900/60 space-y-2 shadow-inner">
              <span className="text-xs font-mono text-lime-300 font-bold uppercase flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5" />
                <span>Official Project Concluding Statement:</span>
              </span>
              <p className="text-xs sm:text-sm text-emerald-100 italic leading-relaxed">
                "GeckoSkin demonstrates how a biological adaptation can inspire a new approach to medical technology. By studying the microscopic structures on gecko feet, we propose a reusable dry-adhesive patch for lightweight wearable sensors. Our digital simulator explores the principles behind this concept and the factors that would need to be tested before it could become a real medical product."
              </p>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="bg-[#f7faf7] p-4 sm:p-5 border-t border-emerald-900/10 flex flex-wrap items-center justify-between gap-3">
          
          <button
            onClick={() => handleJumpToSection(currentStep.sectionTarget)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 hover:underline cursor-pointer"
          >
            <span>Jump to section</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentStepIdx(currentStepIdx - 1)}
              disabled={isFirst}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            {!isLast ? (
              <button
                onClick={() => setCurrentStepIdx(currentStepIdx + 1)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-700 text-white hover:bg-emerald-800 transition-all flex items-center gap-1 shadow-xs cursor-pointer"
              >
                <span>Next Step</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-green-700 text-white hover:bg-green-800 transition-all flex items-center gap-1 shadow-xs cursor-pointer"
              >
                <span>Finish</span>
                <CheckCircle2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
