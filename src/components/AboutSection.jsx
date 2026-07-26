import React from 'react';
import { leadership, schoolInfo } from '../data/schoolData';
import { Quote, Target, Heart, Compass, CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-cream-100 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-maroon-800 dark:text-gold-400 bg-maroon-100 dark:bg-maroon-900/40 px-3.5 py-1 rounded-full border border-maroon-200 dark:border-maroon-800">
            Our Foundation & Philosophy
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">
            Rooted in Values, Dedicated to <span className="text-maroon-800 dark:text-gold-400">Excellence</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
            Established in {schoolInfo.established}, Vasant Valley School combines Indian ethos with international academic standards. We nurture students to become reflective thinkers, compassionate leaders, and lifelong learners.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-2xl border-t-4 border-t-maroon-800 hover:shadow-xl transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-maroon-100 dark:bg-maroon-900/50 text-maroon-800 dark:text-gold-400 flex items-center justify-center mb-6">
              <Target size={26} />
            </div>
            <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-3">Academic Rigor</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Offering dual pathways in CBSE and Cambridge IGCSE / A-Levels, empowering students to achieve top national ranks and placement in elite global universities.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl border-t-4 border-t-gold-600 hover:shadow-xl transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-gold-100 dark:bg-gold-900/50 text-gold-700 dark:text-gold-400 flex items-center justify-center mb-6">
              <Heart size={26} />
            </div>
            <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-3">Holistic Wellbeing</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Every child's emotional, physical, and moral development is valued. We emphasize empathy, inclusivity, environmental stewardship, and community service.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl border-t-4 border-t-maroon-800 hover:shadow-xl transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-maroon-100 dark:bg-maroon-900/50 text-maroon-800 dark:text-gold-400 flex items-center justify-center mb-6">
              <Compass size={26} />
            </div>
            <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-3">Creative Expression</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              From open-air theatre and classical music to robotics, pottery, and competitive sports, students explore their passion without boundaries.
            </p>
          </div>
        </div>

        {/* Leadership Vision Cards */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white">
              Words from Our Leadership
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Guiding Vasant Valley School towards progressive education</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {leadership.map((person, idx) => (
              <div key={idx} className="glass-card p-8 rounded-2xl flex flex-col sm:flex-row gap-6 items-center sm:items-start relative overflow-hidden border border-gold-500/20">
                <Quote className="absolute top-4 right-4 text-gold-500/20 w-16 h-16 pointer-events-none" />
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-gold-500 shadow-md shrink-0"
                />
                <div>
                  <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white">{person.name}</h4>
                  <p className="text-xs font-bold text-maroon-800 dark:text-gold-400 uppercase tracking-wider mt-0.5">{person.title}</p>
                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                    "{person.quote}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
