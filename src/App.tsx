import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StreamlinedProblem } from './components/StreamlinedProblem';
import { StreamlinedApproach } from './components/StreamlinedApproach';
import { StreamlinedDemo } from './components/StreamlinedDemo';
import { TeacherWalkthroughModal } from './components/TeacherWalkthroughModal';
import { Footer } from './components/Footer';

export function App() {
  const [isTeacherGuideOpen, setIsTeacherGuideOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#f7faf7] text-slate-800 font-sans selection:bg-emerald-200 selection:text-emerald-950">
      {/* Sticky Top Navigation */}
      <Navbar onOpenTeacherGuide={() => setIsTeacherGuideOpen(true)} />

      {/* Main 3-Part Streamlined Flow */}
      <main className="flex-grow">
        {/* Hero: Concept Introduction & Nature Vibe */}
        <HeroSection />

        {/* 1. This is the problem */}
        <StreamlinedProblem />

        {/* 2. This is our approach (Nature's Secret + 4-Layer Solution) */}
        <StreamlinedApproach />

        {/* 3. This is the working demo (Live Interactive Simulator) */}
        <StreamlinedDemo />
      </main>

      {/* Streamlined Footer */}
      <Footer />

      {/* 5-Step Teacher Presentation Modal */}
      <TeacherWalkthroughModal
        isOpen={isTeacherGuideOpen}
        onClose={() => setIsTeacherGuideOpen(false)}
      />
    </div>
  );
}

export default App;
