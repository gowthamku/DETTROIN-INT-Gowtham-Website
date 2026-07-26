import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <button
      onClick={toggleDarkMode}
      className="p-2 rounded-full text-slate-700 dark:text-gold-400 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors duration-200 relative focus:outline-none focus:ring-2 focus:ring-gold-500"
      title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      aria-label="Toggle Dark Mode"
    >
      {darkMode ? (
        <Sun size={20} className="transform rotate-0 transition-transform duration-500 text-gold-400" />
      ) : (
        <Moon size={20} className="transform rotate-0 transition-transform duration-500 text-maroon-800" />
      )}
    </button>
  );
}
