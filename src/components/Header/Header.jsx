import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export const Header = ({ onAboutClick, onContactClick, currentPage }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-[#9333EA] via-[#EC4899] to-[#F59E0B] dark:from-[#B500FF] dark:via-[#FF006E] dark:to-[#00D9FF] border-b-2 border-[#7B2CBF] dark:border-[#00D9FF] px-4 md:px-6 lg:px-8 py-5 md:py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6 shadow-xl dark:shadow-2xl transition-all duration-300 backdrop-blur-sm">
      <button
        onClick={() => {
          if (currentPage !== 'home') {
            window.location.href = '#home';
            window.location.reload();
          }
        }}
        className="px-4 py-2 md:py-3 font-mono text-base md:text-3xl font-bold text-white tracking-widest uppercase drop-shadow-lg hover:opacity-80 transition-opacity"
      >
        📚 anumegha infrastructure wtp 
      </button>

      {/* Navigation and Theme Toggle */}
      <div className="flex flex-wrap gap-2 md:gap-3 items-center">
        {/* About Us Button */}
        <button
          onClick={onAboutClick}
          className="px-4 py-2 text-sm md:text-base text-white font-semibold hover:bg-white/20 rounded-lg transition-all duration-200"
        >
          About Us
        </button>

        {/* Contact Us Button */}
        <button
          onClick={onContactClick}
          className="px-4 py-2 text-sm md:text-base text-white font-semibold hover:bg-white/20 rounded-lg transition-all duration-200"
        >
          Contact Us
        </button>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          className="
            flex items-center justify-center
            w-10 h-10 md:w-12 md:h-12
            rounded-lg
            text-white font-bold text-lg md:text-xl
            shadow-lg hover:shadow-2xl hover:scale-110
            transition-all duration-300
            border-2
            bg-white/20 hover:bg-white/30
            border-white/40
            active:scale-95
          "
          aria-label="Toggle theme"
        >
          <span className="transition-transform duration-300 hover:rotate-20 inline-block">
            {theme === "light" ? "🌙" : "☀️"}
          </span>
        </button>
      </div>
    </header>
  );
};

