import React, { useState } from 'react';
import { virtualTourSpots } from '../data/schoolData';
import { Compass, Eye, MapPin, Tag, X, Sparkles } from 'lucide-react';

export default function VirtualTour() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeSpotModal, setActiveSpotModal] = useState(null);

  const categories = ['All', 'Campus & Architecture', 'Academics', 'Sports', 'Creative Arts'];

  const filteredSpots = selectedCategory === 'All'
    ? virtualTourSpots
    : virtualTourSpots.filter(spot => spot.category === selectedCategory);

  return (
    <section id="virtual-tour" className="py-20 bg-cream-100 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-maroon-800 dark:text-gold-400 bg-maroon-100 dark:bg-maroon-900/40 px-3.5 py-1 rounded-full border border-maroon-200 dark:border-maroon-800">
            Interactive Campus Experience
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">
            Explore Vasant Valley <span className="text-maroon-800 dark:text-gold-400">Campus</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light">
            Take a virtual walkthrough of our 8-acre architectural haven in Vasant Kunj, New Delhi.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-maroon-800 text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-maroon-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Virtual Tour Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSpots.map((spot) => (
            <div
              key={spot.id}
              onClick={() => setActiveSpotModal(spot)}
              className="group glass-card rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 border border-gold-500/20 transform hover:-translate-y-1.5"
            >
              <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={spot.image}
                  alt={spot.title}
                  onError={(e) => { e.currentTarget.src = "/images/football.svg"; }}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                <span className="absolute top-3 left-3 bg-maroon-800/90 text-white text-[10px] uppercase font-bold px-2.5 py-1 rounded-md backdrop-blur-sm">
                  {spot.category}
                </span>
                <button
                  className="absolute bottom-3 right-3 bg-gold-500 text-maroon-950 p-2 rounded-full shadow-lg group-hover:scale-110 transition-transform"
                  title="View Spot Details"
                >
                  <Eye size={18} />
                </button>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-white group-hover:text-maroon-800 dark:group-hover:text-gold-400 transition">
                  {spot.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {spot.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-4 border-t border-slate-200 dark:border-slate-800">
                  {spot.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] font-semibold text-slate-700 dark:text-slate-300 bg-slate-200/70 dark:bg-slate-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Tag size={10} className="text-gold-600 dark:text-gold-400" /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Spot Detail Modal */}
      {activeSpotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="glass-card max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl border border-gold-500/30">
            <div className="relative h-72 bg-slate-100 dark:bg-slate-800">
              <img
                src={activeSpotModal.image}
                alt={activeSpotModal.title}
                onError={(e) => { e.currentTarget.src = "/images/football.svg"; }}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveSpotModal(null)}
                className="absolute top-4 right-4 bg-slate-950/70 text-white p-2 rounded-full hover:bg-maroon-800 transition"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-4 left-4 bg-maroon-800/90 text-white text-xs font-bold px-3 py-1 rounded-lg">
                {activeSpotModal.category}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white">
                {activeSpotModal.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeSpotModal.description}
              </p>

              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <MapPin size={16} className="text-gold-500" /> Vasant Kunj Campus Spot
                </div>
                <button
                  onClick={() => setActiveSpotModal(null)}
                  className="px-5 py-2 text-xs font-bold text-maroon-950 bg-gold-400 hover:bg-gold-300 rounded-xl"
                >
                  Close Tour View
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
