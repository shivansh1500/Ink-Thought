import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2.5 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-200 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
      aria-label="Toggle theme"
      id="theme-toggle-btn"
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        {isDark ? (
          <Sun className="w-5 h-5 text-amber-400 transform rotate-0 transition-transform duration-500 ease-in-out" />
        ) : (
          <Moon className="w-5 h-5 text-slate-700 transform rotate-0 transition-transform duration-500 ease-in-out" />
        )}
      </div>
    </button>
  );
};

export default ThemeToggle;
