import React, { useState } from 'react';
import { newsAndEvents } from '../data/schoolData';
import { Bell, Calendar, Clock, ChevronRight, Check } from 'lucide-react';

export default function NewsAndEvents() {
  const [category, setCategory] = useState('All');
  const [rsvpedEvents, setRsvpedEvents] = useState([]);

  const filteredItems = category === 'All'
    ? newsAndEvents
    : newsAndEvents.filter(item => item.category === category);

  const toggleRsvp = (id) => {
    if (rsvpedEvents.includes(id)) {
      setRsvpedEvents(rsvpedEvents.filter(eId => eId !== id));
    } else {
      setRsvpedEvents([...rsvpedEvents, id]);
    }
  };

  return (
    <section id="news" className="py-20 bg-cream-100 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-maroon-800 dark:text-gold-400 bg-maroon-100 dark:bg-maroon-900/40 px-3.5 py-1 rounded-full border border-maroon-200 dark:border-maroon-800">
              Campus Updates & Notices
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">
              News, Events & <span className="text-maroon-800 dark:text-gold-400">Circulars</span>
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {['All', 'Academic', 'Circular', 'Sports', 'Cultural'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  category === cat
                    ? 'bg-maroon-800 text-white shadow'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-maroon-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => {
            const isRsvped = rsvpedEvents.includes(item.id);
            return (
              <div
                key={item.id}
                className="glass-card p-6 sm:p-8 rounded-3xl border border-gold-500/20 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-gold-100 dark:bg-gold-900/40 text-gold-800 dark:text-gold-300 text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-md">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <Calendar size={13} className="text-maroon-700 dark:text-gold-400" />
                      {item.date}
                    </div>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white hover:text-maroon-800 transition">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock size={13} /> {item.readTime}
                  </span>

                  <button
                    onClick={() => toggleRsvp(item.id)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                      isRsvped
                        ? 'bg-emerald-600 text-white'
                        : 'bg-maroon-800 text-white hover:bg-maroon-700'
                    }`}
                  >
                    {isRsvped ? (
                      <> <Check size={14} /> RSVP Saved </>
                    ) : (
                      <> Save to Calendar </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
