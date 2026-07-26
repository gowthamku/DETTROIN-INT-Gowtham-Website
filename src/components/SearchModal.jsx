import React, { useState } from 'react';
import { Search, X, ArrowRight, BookOpen, MapPin, Calculator, Calendar } from 'lucide-react';

export default function SearchModal({ isOpen, onClose, onNavigate }) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const searchItems = [
    { title: 'Admissions 2026-27 Registration', section: 'admissions', icon: BookOpen, desc: 'Online application wizard for Pre-School to Class XI' },
    { title: 'Fee Estimator & Calculator', section: 'fees', icon: Calculator, desc: 'Quarterly tuition, transport zones, and scholarship calculator' },
    { title: 'Cambridge IGCSE & A-Levels Pathway', section: 'academics', icon: BookOpen, desc: 'International curriculum details and subject options' },
    { title: 'Interactive Virtual Campus Tour', section: 'virtual-tour', icon: MapPin, desc: '360 photos of amphitheatre, robotics lab, and sports complex' },
    { title: 'CBSE Class XII Board Results & Achievements', section: 'news', icon: Calendar, desc: '95%+ aggregate scores and top national ranks' },
    { title: 'Book Campus Tour Visit', section: 'contact', icon: MapPin, desc: 'Schedule a physical visit to our 8-acre Vasant Kunj campus' },
  ];

  const results = query.trim() === ''
    ? searchItems
    : searchItems.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.desc.toLowerCase().includes(query.toLowerCase())
      );

  const handleItemClick = (section) => {
    onClose();
    onNavigate(section);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="glass-card max-w-xl w-full rounded-3xl overflow-hidden shadow-2xl border border-gold-500/30 bg-white dark:bg-slate-900">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search size={20} className="text-maroon-800 dark:text-gold-400 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search Vasant Valley School (e.g. Fees, Admissions, IGCSE, Virtual Tour)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 rounded-lg"
          >
            <X size={18} />
          </button>
        </div>

        {/* Results List */}
        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-2">
          {results.length === 0 ? (
            <p className="text-center text-xs text-slate-500 py-6">No matching sections found for "{query}"</p>
          ) : (
            results.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  onClick={() => handleItemClick(item.section)}
                  className="p-3 rounded-xl hover:bg-maroon-50 dark:hover:bg-slate-800/80 cursor-pointer transition flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gold-100 dark:bg-slate-800 text-maroon-800 dark:text-gold-400 flex items-center justify-center shrink-0">
                      <Icon size={16} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-maroon-800 dark:group-hover:text-gold-400">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}
