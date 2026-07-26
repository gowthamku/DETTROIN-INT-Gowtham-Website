import React, { useState } from 'react';
import { galleryItems } from '../data/schoolData';
import { Image as ImageIcon, Maximize2, X } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filteredGallery = filter === 'All'
    ? galleryItems
    : galleryItems.filter(g => g.category === filter);

  return (
    <section id="gallery" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-maroon-800 dark:text-gold-400 bg-maroon-100 dark:bg-maroon-900/40 px-3.5 py-1 rounded-full border border-maroon-200 dark:border-maroon-800">
            Life at Vasant Valley
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">
            Photo & Activity <span className="text-maroon-800 dark:text-gold-400">Gallery</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light">
            Moments of passion, creativity, sportsmanship, and joy across our campus.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {['All', 'Sports', 'Academics', 'Arts', 'Campus'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                filter === cat
                  ? 'bg-maroon-800 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-maroon-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-slate-100 dark:bg-slate-800"
            >
              <img
                src={item.image}
                alt={item.title}
                onError={(e) => { e.currentTarget.src = "/images/football.svg"; }}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] uppercase font-bold text-gold-400">
                  {item.category}
                </span>
                <h4 className="text-lg font-serif font-bold text-white mt-0.5">
                  {item.title}
                </h4>
                <div className="mt-2 text-xs font-semibold text-slate-200 flex items-center gap-1">
                  <Maximize2 size={14} /> Click to Expand
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
          <div className="relative max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl bg-black">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 bg-slate-900/80 text-white p-2 rounded-full hover:bg-maroon-800 transition z-10"
            >
              <X size={24} />
            </button>
            <img
              src={lightboxImage.image}
              alt={lightboxImage.title}
              onError={(e) => { e.currentTarget.src = "/images/football.svg"; }}
              className="w-full max-h-[80vh] object-contain mx-auto"
            />
            <div className="p-4 bg-slate-900 text-white flex justify-between items-center">
              <div>
                <span className="text-xs uppercase font-bold text-gold-400">{lightboxImage.category}</span>
                <h4 className="text-lg font-serif font-bold">{lightboxImage.title}</h4>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
