import React from 'react';
import { ShieldCheck, ArrowRight, Compass, Calculator, Sparkles, Award } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';

export default function Hero({ onOpenAdmissions, onScrollToSection }) {
  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16 lg:py-24">
      {/* Background Image with Dark & Glass Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=2000&q=80"
          alt="Vasant Valley School Campus"
          className="w-full h-full object-cover object-center filter brightness-50 dark:brightness-40 transform scale-105 transition-transform duration-10000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cream-100 via-maroon-950/70 to-maroon-950/90 dark:from-slate-950 dark:via-slate-950/80 dark:to-slate-950/95" />
      </div>

      {/* Floating Decorative Glow Spheres */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-gold-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-maroon-600/30 rounded-full blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        
        {/* Accreditation & Ranking Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 dark:bg-slate-900/60 backdrop-blur-md border border-gold-400/40 text-gold-300 text-xs sm:text-sm font-medium mb-6 animate-fade-in shadow-lg">
          <Award size={16} className="text-gold-400 animate-bounce" />
          <span>Ranked #1 Co-Ed Day School in New Delhi</span>
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
          <span className="text-white font-normal hidden sm:inline">CBSE & CAIE Cambridge</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-white leading-tight max-w-5xl mx-auto drop-shadow-md">
          Empowering Minds, <br />
          Inspiring <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-amber-200">Excellence in Deed</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-200 dark:text-slate-300 max-w-3xl mx-auto font-sans font-light leading-relaxed">
          Welcome to <strong className="font-semibold text-white">{schoolInfo.name}</strong>. A vibrant 8-acre educational sanctuary in Vasant Kunj, New Delhi where academic rigor, holistic values, and lifelong learning unite.
        </p>

        {/* Call-to-Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onOpenAdmissions}
            className="px-7 py-3.5 text-sm sm:text-base font-bold text-maroon-950 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 rounded-xl shadow-xl hover:shadow-gold-500/30 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
          >
            <Sparkles size={18} /> Apply Online for 2026-27 <ArrowRight size={18} />
          </button>

          <button
            onClick={() => onScrollToSection('virtual-tour')}
            className="px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 dark:bg-slate-900/60 dark:hover:bg-slate-800/80 backdrop-blur-md rounded-xl border border-white/20 hover:border-gold-400/50 transition-all duration-300 flex items-center gap-2"
          >
            <Compass size={18} className="text-gold-400" /> Virtual Campus Tour
          </button>

          <button
            onClick={() => onScrollToSection('fees')}
            className="px-5 py-3.5 text-sm sm:text-base font-medium text-slate-200 hover:text-white bg-transparent hover:bg-white/10 rounded-xl border border-white/10 transition flex items-center gap-2"
          >
            <Calculator size={18} className="text-gold-400" /> Fee Estimator
          </button>
        </div>

        {/* Floating Quick Stats Pills */}
        <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="glass-card p-4 rounded-xl backdrop-blur-lg bg-white/10 dark:bg-slate-900/40 border-white/10">
            <span className="text-2xl sm:text-3xl font-bold font-serif text-gold-400">34+</span>
            <p className="text-xs text-slate-300 font-medium">Years of Leadership</p>
          </div>

          <div className="glass-card p-4 rounded-xl backdrop-blur-lg bg-white/10 dark:bg-slate-900/40 border-white/10">
            <span className="text-2xl sm:text-3xl font-bold font-serif text-gold-400">10:1</span>
            <p className="text-xs text-slate-300 font-medium">Teacher-Student Ratio</p>
          </div>

          <div className="glass-card p-4 rounded-xl backdrop-blur-lg bg-white/10 dark:bg-slate-900/40 border-white/10">
            <span className="text-2xl sm:text-3xl font-bold font-serif text-gold-400">8 Acres</span>
            <p className="text-xs text-slate-300 font-medium">Lush Eco Campus</p>
          </div>

          <div className="glass-card p-4 rounded-xl backdrop-blur-lg bg-white/10 dark:bg-slate-900/40 border-white/10">
            <span className="text-2xl sm:text-3xl font-bold font-serif text-gold-400">100%</span>
            <p className="text-xs text-slate-300 font-medium">CBSE & IGCSE Pass Rate</p>
          </div>
        </div>

      </div>
    </section>
  );
}
