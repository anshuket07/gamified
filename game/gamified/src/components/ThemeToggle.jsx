import React from 'react';
import { useTheme } from '../ThemeContext.jsx';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
        isDark
          ? 'bg-gradient-to-r from-purple-600 to-blue-600'
          : 'bg-gradient-to-r from-yellow-400 to-orange-400'
      } shadow-lg hover:shadow-xl transform hover:scale-105`}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {/* Toggle Circle */}
      <div
        className={`absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 transform ${
          isDark
            ? 'translate-x-6 bg-gray-800 shadow-lg'
            : 'translate-x-0.5 bg-white shadow-lg'
        }`}
      >
        {/* Icon */}
        <div className="w-full h-full flex items-center justify-center text-xs">
          {isDark ? '🌙' : '☀️'}
        </div>
      </div>

      {/* Glow Effect */}
      <div
        className={`absolute inset-0 rounded-full transition-opacity duration-300 ${
          isDark
            ? 'opacity-50 bg-gradient-to-r from-purple-400 to-blue-400'
            : 'opacity-50 bg-gradient-to-r from-yellow-300 to-orange-300'
        } blur-sm`}
      ></div>
    </button>
  );
};

export default ThemeToggle;
