import React, { useState } from 'react';
import { testimonials } from '../data/schoolData';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const activeTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 bg-cream-100 dark:bg-slate-950 transition-colors relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-maroon-800 dark:text-gold-400 bg-maroon-100 dark:bg-maroon-900/40 px-3.5 py-1 rounded-full border border-maroon-200 dark:border-maroon-800">
            Voices of Vasant Valley
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">
            What Our Community <span className="text-maroon-800 dark:text-gold-400">Says</span>
          </h2>
        </div>

        {/* Carousel Card */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="glass-card p-8 sm:p-12 rounded-3xl border border-gold-500/30 shadow-2xl relative">
            <Quote className="absolute top-6 left-6 text-gold-500/20 w-20 h-20 pointer-events-none" />

            <div className="flex items-center gap-1 text-gold-500 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
            </div>

            <p className="text-lg sm:text-xl font-serif text-slate-800 dark:text-slate-100 italic leading-relaxed">
              "{activeTestimonial.quote}"
            </p>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={activeTestimonial.image}
                  alt={activeTestimonial.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-gold-500 shadow-md"
                />
                <div>
                  <h4 className="text-base font-serif font-bold text-slate-900 dark:text-white">
                    {activeTestimonial.author}
                  </h4>
                  <p className="text-xs text-maroon-800 dark:text-gold-400 font-semibold">
                    {activeTestimonial.role}
                  </p>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-maroon-800 hover:text-white text-slate-700 dark:text-slate-200 transition"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-maroon-800 hover:text-white text-slate-700 dark:text-slate-200 transition"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
