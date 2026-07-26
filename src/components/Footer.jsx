import React from 'react';
import { schoolInfo } from '../data/schoolData';
import { GraduationCap, Award, Shield, Mail, Phone, MapPin, Heart, ExternalLink } from 'lucide-react';

export default function Footer({ onOpenAdmissions }) {
  return (
    <footer className="bg-maroon-950 text-slate-300 pt-16 pb-12 border-t border-gold-600/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: School Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-maroon-800 p-1.5 flex items-center justify-center text-gold-400 border border-gold-500 shadow">
                <GraduationCap className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl text-white tracking-tight">
                  {schoolInfo.name}
                </h3>
                <p className="text-xs text-gold-400 font-serif italic">
                  {schoolInfo.tagline} • {schoolInfo.mottoSanskrit}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Established in 1990, Vasant Valley School is a premier co-educational day school in New Delhi delivering CBSE & Cambridge CAIE international curricula across an 8-acre eco-friendly campus.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-white/10 text-gold-300 px-2.5 py-1 rounded-md border border-gold-500/20 flex items-center gap-1">
                <Award size={12} /> CBSE Affiliated #2730164
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-white/10 text-gold-300 px-2.5 py-1 rounded-md border border-gold-500/20 flex items-center gap-1">
                <Shield size={12} /> Cambridge Center IN882
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-serif font-bold text-white uppercase tracking-wider mb-4 border-b border-gold-500/30 pb-1.5 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-gold-400 transition">About Vasant Valley</a></li>
              <li><a href="#academics" className="hover:text-gold-400 transition">Curriculum Pathways</a></li>
              <li><a href="#virtual-tour" className="hover:text-gold-400 transition">Interactive Campus Tour</a></li>
              <li><a href="#fees" className="hover:text-gold-400 transition">Fee Structure & Calculator</a></li>
              <li><a href="#news" className="hover:text-gold-400 transition">Latest Circulars & Events</a></li>
            </ul>
          </div>

          {/* Column 3: Admissions */}
          <div>
            <h4 className="text-sm font-serif font-bold text-white uppercase tracking-wider mb-4 border-b border-gold-500/30 pb-1.5 inline-block">
              Admissions 2026
            </h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={onOpenAdmissions} className="hover:text-gold-400 transition text-left">Pre-School Application Form</button></li>
              <li><button onClick={onOpenAdmissions} className="hover:text-gold-400 transition text-left">Cambridge IGCSE Admissions</button></li>
              <li><button onClick={onOpenAdmissions} className="hover:text-gold-400 transition text-left">Class XI Stream Selection</button></li>
              <li><a href="#contact" className="hover:text-gold-400 transition">Book Campus Tour</a></li>
              <li><a href="#fees" className="hover:text-gold-400 transition">Scholarship Policy</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-sm font-serif font-bold text-white uppercase tracking-wider mb-4 border-b border-gold-500/30 pb-1.5 inline-block">
              Stay Informed
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Subscribe to the Vasant Valley Monthly Gazette & Event Circulars.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to Vasant Valley Newsletter!'); }} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Enter parent email..."
                className="w-full p-2.5 text-xs rounded-xl bg-white/10 text-white placeholder-slate-400 border border-white/20 focus:outline-none focus:ring-1 focus:ring-gold-400"
              />
              <button
                type="submit"
                className="w-full py-2 text-xs font-bold text-maroon-950 bg-gold-400 hover:bg-gold-300 rounded-xl transition"
              >
                Subscribe Newsletter
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Copyright & Accreditation Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {schoolInfo.name}, New Delhi. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="https://www.vasantvalley.org/" target="_blank" rel="noreferrer" className="hover:text-gold-400 flex items-center gap-1">
              Original Website <ExternalLink size={12} />
            </a>
            <span>•</span>
            <span className="text-slate-300 font-mono">
              Designed for DETTROIN Full Stack Developer Internship
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
