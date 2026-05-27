import { useTheme } from "./ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      className="
        fixed top-8 right-8 z-40
        flex items-center justify-center
        w-14 h-14 md:w-16 md:h-16
        rounded-full
        text-white font-bold text-2xl md:text-3xl
        shadow-lg hover:shadow-2xl hover:scale-110
        transition-all duration-300
        border-2
        backdrop-blur-sm
        active:scale-95
        bg-gradient-to-br from-[#9333EA] to-[#7B2CBF]
        dark:from-[#B500FF] dark:to-[#FF006E]
        border-[#EC4899] dark:border-[#00D9FF]
      "
      aria-label="Toggle theme"
    >
      <span className="transition-transform duration-300 hover:rotate-20 inline-block">
        {theme === "light" ? "🌙" : "☀️"}
      </span>
    </button>
  );
};

export default ThemeToggle;