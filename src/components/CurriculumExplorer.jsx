import React, { useState } from 'react';
import { curriculumPathways } from '../data/schoolData';
import { BookOpen, Check, Download, GraduationCap, Sparkles } from 'lucide-react';

export default function CurriculumExplorer() {
  const [activeTab, setActiveTab] = useState(curriculumPathways[0].id);

  const selectedPathway = curriculumPathways.find(p => p.id === activeTab);

  const handleDownloadSyllabus = (pathwayName) => {
    alert(`Downloading 2026-27 Syllabus Prospectus for ${pathwayName}... (PDF Download initialized)`);
  };

  return (
    <section id="academics" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-maroon-800 dark:text-gold-400 bg-maroon-100 dark:bg-maroon-900/40 px-3.5 py-1 rounded-full border border-maroon-200 dark:border-maroon-800">
            Academic Excellence
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">
            Curriculum Pathways & <span className="text-maroon-800 dark:text-gold-400">Pedagogy</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light">
            Empowering students from early years through high school with national (CBSE) and international (Cambridge CAIE) benchmarks.
          </p>
        </div>

        {/* Tab Selection Navigation */}
        <div className="mt-12 flex flex-wrap justify-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl max-w-4xl mx-auto border border-slate-200 dark:border-slate-700">
          {curriculumPathways.map((pathway) => (
            <button
              key={pathway.id}
              onClick={() => setActiveTab(pathway.id)}
              className={`px-4 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                activeTab === pathway.id
                  ? 'bg-maroon-800 text-white shadow-md'
                  : 'text-slate-700 dark:text-slate-300 hover:text-maroon-800 dark:hover:text-gold-400 hover:bg-slate-200/60 dark:hover:bg-slate-700/50'
              }`}
            >
              <BookOpen size={16} />
              {pathway.level}
            </button>
          ))}
        </div>

        {/* Selected Pathway Content Card */}
        {selectedPathway && (
          <div className="mt-10 glass-card p-6 sm:p-10 rounded-3xl border border-gold-500/20 shadow-xl animate-fade-in">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-gold-700 dark:text-gold-400 bg-gold-100 dark:bg-gold-900/40 px-3 py-1 rounded-md mb-2">
                  <GraduationCap size={16} /> {selectedPathway.grades}
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white">
                  {selectedPathway.level}
                </h3>
              </div>

              <button
                onClick={() => handleDownloadSyllabus(selectedPathway.level)}
                className="px-5 py-2.5 text-xs font-bold text-maroon-900 dark:text-slate-100 bg-gold-400 hover:bg-gold-300 rounded-xl shadow transition flex items-center gap-2"
              >
                <Download size={16} /> Download {selectedPathway.level} Prospectus
              </button>
            </div>

            <p className="mt-6 text-slate-700 dark:text-slate-200 text-base leading-relaxed">
              {selectedPathway.description}
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Core Subjects Covered */}
              <div className="bg-cream-100/80 dark:bg-slate-950/60 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h4 className="text-sm font-bold text-maroon-800 dark:text-gold-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Sparkles size={16} /> Core Subjects & Specializations
                </h4>
                <ul className="space-y-2.5">
                  {selectedPathway.subjects.map((sub, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
                      <div className="w-5 h-5 rounded-full bg-maroon-100 dark:bg-maroon-900/60 text-maroon-800 dark:text-gold-400 flex items-center justify-center shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      {sub}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Special Features & Methodologies */}
              <div className="bg-cream-100/80 dark:bg-slate-950/60 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h4 className="text-sm font-bold text-maroon-800 dark:text-gold-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <BookOpen size={16} /> Key Pedagogical Highlights
                </h4>
                <ul className="space-y-2.5">
                  {selectedPathway.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
                      <div className="w-5 h-5 rounded-full bg-gold-100 dark:bg-gold-900/60 text-gold-700 dark:text-gold-400 flex items-center justify-center shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
