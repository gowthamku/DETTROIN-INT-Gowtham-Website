import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import { Menu, X, Search, UserCheck, GraduationCap, ChevronDown, PhoneCall } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';

export default function Navbar({ onOpenAdmissions, onOpenPortal, onOpenSearch }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [academicsDropdown, setAcademicsDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About Us', href: '#about' },
    { 
      name: 'Academics', 
      href: '#academics',
      hasDropdown: true 
    },
    { name: 'Virtual Tour', href: '#virtual-tour' },
    { name: 'Fee Estimator', href: '#fees' },
    { name: 'News & Events', href: '#news' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'glass-nav shadow-lg py-2.5 border-b border-gold-600/20' 
        : 'bg-cream-100/90 dark:bg-slate-950/90 py-4 border-b border-slate-200/50 dark:border-slate-800'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-maroon-800 p-1.5 flex items-center justify-center text-gold-400 shadow-md group-hover:scale-105 transition-transform duration-300 border border-gold-600">
              <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-lg sm:text-xl text-maroon-900 dark:text-gold-400 tracking-tight leading-none group-hover:text-maroon-700 transition">
                  {schoolInfo.name}
                </span>
                <span className="hidden lg:inline-block text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-maroon-100 text-maroon-800 dark:bg-maroon-900/60 dark:text-gold-300">
                  New Delhi
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tracking-wider uppercase font-serif italic mt-0.5">
                {schoolInfo.tagline} • <span className="text-gold-700 dark:text-gold-400 font-sans">{schoolInfo.mottoSanskrit}</span>
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 font-medium text-sm">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <a
                  href={link.href}
                  className="px-3 py-2 text-slate-700 dark:text-slate-200 hover:text-maroon-800 dark:hover:text-gold-400 rounded-md transition-colors flex items-center gap-1"
                >
                  {link.name}
                  {link.hasDropdown && <ChevronDown size={14} className="opacity-70 group-hover:rotate-180 transition-transform" />}
                </a>

                {link.hasDropdown && (
                  <div className="absolute top-full left-0 mt-1 w-56 rounded-xl glass-card shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 p-2 border border-gold-500/20">
                    <a href="#academics" className="block px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-maroon-50 dark:hover:bg-slate-800 rounded-lg">Junior School (Pre-P to V)</a>
                    <a href="#academics" className="block px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-maroon-50 dark:hover:bg-slate-800 rounded-lg">Middle School (VI - VIII)</a>
                    <a href="#academics" className="block px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-maroon-50 dark:hover:bg-slate-800 rounded-lg">Senior CBSE Track (IX - XII)</a>
                    <a href="#academics" className="block px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-maroon-50 dark:hover:bg-slate-800 rounded-lg">Cambridge IGCSE & A-Levels</a>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenSearch}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 rounded-full transition"
              title="Search Website"
              aria-label="Search"
            >
              <Search size={19} />
            </button>

            <ThemeToggle />

            <button
              onClick={onOpenPortal}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-maroon-900 dark:text-slate-100 bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-lg transition"
            >
              <UserCheck size={15} className="text-maroon-700 dark:text-gold-400" /> Portal Login
            </button>

            <button
              onClick={onOpenAdmissions}
              className="px-4 py-2 text-xs font-bold text-maroon-950 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 rounded-lg shadow-md hover:shadow-gold-500/20 transition-all duration-300 transform active:scale-95 flex items-center gap-1.5"
            >
              Admissions 2026
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden glass-card border-t border-gold-500/20 px-4 pt-3 pb-6 space-y-3 mt-2 shadow-2xl animate-slide-up">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-maroon-100/50 dark:hover:bg-slate-800 rounded-lg transition"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenPortal(); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-200/80 dark:bg-slate-800 rounded-lg"
            >
              <UserCheck size={16} /> Student / Parent Portal Login
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAdmissions(); }}
              className="w-full py-2.5 text-xs font-bold text-maroon-950 bg-gold-500 hover:bg-gold-400 rounded-lg shadow"
            >
              Apply Online for Admissions 2026-27
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
