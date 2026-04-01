import React from 'react';

export const Header = () => {
  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-[#9333EA] via-[#EC4899] to-[#F59E0B] dark:from-[#B500FF] dark:via-[#FF006E] dark:to-[#00D9FF] border-b-2 border-[#7B2CBF] dark:border-[#00D9FF] px-4 md:px-6 lg:px-8 py-5 md:py-6 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 shadow-xl dark:shadow-2xl transition-all duration-300 backdrop-blur-sm">
      <div className="px-4 py-2 md:py-3 font-mono text-base md:text-3xl font-bold text-white tracking-widest uppercase drop-shadow-lg">
        📚 anumegha infrastructure wtp 
      </div>
    </header>
  );
};
