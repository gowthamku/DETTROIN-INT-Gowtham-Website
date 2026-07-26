import React from 'react';
import { statistics } from '../data/schoolData';
import { Award, BookOpen, Users, TreePine, Sparkles, Globe } from 'lucide-react';

export default function StatsCounter() {
  const getIcon = (index) => {
    switch (index) {
      case 0: return <Award className="w-8 h-8 text-gold-600 dark:text-gold-400" />;
      case 1: return <BookOpen className="w-8 h-8 text-maroon-700 dark:text-maroon-400" />;
      case 2: return <Users className="w-8 h-8 text-gold-600 dark:text-gold-400" />;
      case 3: return <TreePine className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />;
      case 4: return <Sparkles className="w-8 h-8 text-maroon-700 dark:text-maroon-400" />;
      default: return <Globe className="w-8 h-8 text-gold-600 dark:text-gold-400" />;
    }
  };

  return (
    <section className="py-12 bg-white dark:bg-slate-900 border-y border-gold-600/20 shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {statistics.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl glass-card text-center transform hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-maroon-50 dark:bg-slate-800 flex items-center justify-center">
                {getIcon(idx)}
              </div>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-maroon-900 dark:text-gold-400">
                {stat.value}{stat.suffix}
              </div>
              <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300 leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
