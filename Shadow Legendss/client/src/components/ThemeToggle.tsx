import { useTheme } from '@/contexts/ThemeContext';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center transition-all duration-500 ease-in-out hover:scale-110 shadow-lg hover:shadow-xl"
      data-testid="theme-toggle"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Sun Icon */}
      <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
        isDark ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
      }`}>
        <i className="fas fa-sun text-yellow-500 text-lg"></i>
      </div>
      
      {/* Moon Icon */}
      <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
        isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
      }`}>
        <i className="fas fa-moon text-blue-400 text-lg"></i>
      </div>
      
      {/* Background Animation */}
      <div className={`absolute inset-0 rounded-full transition-all duration-500 ${
        isDark 
          ? 'bg-gradient-to-br from-gray-800 to-gray-900' 
          : 'bg-gradient-to-br from-yellow-200 to-orange-200'
      }`}></div>
    </button>
  );
}
