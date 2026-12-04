import React, { useState } from 'react';
import { 
  GraduationCap, 
  Menu, 
  X, 
  Leaf, 
  Sprout 
} from 'lucide-react';

interface NavbarProps {
  onOpenTeacherGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTeacherGuide }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: '1. The Problem', href: '#problem' },
    { label: '2. Our Approach', href: '#approach' },
    { label: '3. Working Demo', href: '#demo', badge: 'Live Demo' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#f7faf7]/95 backdrop-blur-md border-b border-emerald-900/10 shadow-xs transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Logo & Nature Tagline */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-600 via-green-700 to-emerald-900 flex items-center justify-center text-emerald-100 shadow-md shadow-emerald-900/20 group-hover:scale-105 transition-transform border border-emerald-400/30">
              <div className="relative flex items-center justify-center">
                <Leaf className="w-5 h-5 text-emerald-200 fill-emerald-300/40" />
                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-lime-400 ring-2 ring-emerald-800"></span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-emerald-800 transition-colors">
                  GECKO<span className="text-emerald-600">SKIN</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100/90 text-emerald-800 border border-emerald-300">
                  <Sprout className="w-3 h-3 text-emerald-600" />
                  <span>Biomimicry Concept</span>
                </span>
              </div>
              <p className="text-[11px] font-medium text-emerald-800/80 leading-none">
                Nature's Grip. Gentle on Skin.
              </p>
            </div>
          </a>

          {/* Desktop 3-Step Navigation */}
          <nav className="hidden md:flex items-center gap-2 text-sm font-semibold text-slate-700">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-xl hover:text-emerald-900 hover:bg-emerald-100/70 transition-colors flex items-center gap-1.5"
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-200 text-emerald-900 uppercase">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>

          {/* Teacher Presentation Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenTeacherGuide}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white shadow-sm hover:shadow-emerald-800/30 transition-all cursor-pointer border border-emerald-500/50"
            >
              <GraduationCap className="w-4 h-4 text-emerald-200" />
              <span>Teacher Presentation</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-emerald-900 hover:bg-emerald-100/80 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-b border-emerald-900/10 px-4 pt-2 pb-5 space-y-1.5 shadow-xl animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 transition-colors"
            >
              <span>{link.label}</span>
              {link.badge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-900">
                  {link.badge}
                </span>
              )}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
