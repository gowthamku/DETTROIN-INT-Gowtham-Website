import React, { useState } from 'react';
import { announcements } from '../data/schoolData';
import { Bell, ChevronRight, X } from 'lucide-react';

export default function AnnouncementBar({ onOpenAdmissions }) {
  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!isVisible) return null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % announcements.length);
  };

  return (
    <div className="bg-gradient-to-r from-maroon-900 via-maroon-800 to-maroon-950 text-white text-xs sm:text-sm py-2 px-4 border-b border-gold-600/30 flex items-center justify-between transition-all shadow-sm relative z-50">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-medium overflow-hidden">
          <span className="bg-gold-600 text-maroon-950 text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shrink-0 animate-pulse">
            <Bell size={12} /> News Flash
          </span>
          <p className="truncate transition-all duration-300">
            {announcements[currentIndex]}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenAdmissions}
            className="hidden md:inline-flex items-center gap-1 text-gold-300 hover:text-gold-200 font-semibold underline text-xs transition"
          >
            Apply Online <ChevronRight size={14} />
          </button>
          <button
            onClick={handleNext}
            className="text-slate-300 hover:text-white p-1 rounded transition text-xs font-mono"
            title="Next Announcement"
          >
            Next ({currentIndex + 1}/{announcements.length})
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="text-slate-300 hover:text-white p-1 rounded-full hover:bg-maroon-700/50 transition"
            title="Dismiss Announcement"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
