import { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      setIsScrolled(scrollTop > 10);
      
      if (scrollTop > lastScrollTop && scrollTop > 100) {
        setHeaderVisible(false);
      } else {
        setHeaderVisible(true);
      }
      
      setLastScrollTop(scrollTop);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollTop]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header 
      className={`bg-black/90 shadow-sm border-b border-gray-800 sticky top-0 z-50 header-transition transition-all duration-300 ${
        headerVisible ? 'translate-y-0' : '-translate-y-full'
      } ${isScrolled ? 'shadow-lg' : ''}`}
      data-testid="header-main"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center" data-testid="logo-section">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <i className="fas fa-shield-alt text-white text-lg"></i>
              </div>
              <span className="ml-3 text-xl font-semibold text-white">Shadow Legends</span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => scrollToSection("features")}
                className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                data-testid="nav-features"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection("screenshots")}
                className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                data-testid="nav-screenshots"
              >
                Screenshots
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                data-testid="nav-pricing"
              >
                Pricing
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <a 
              href="https://www.microsoft.com/store/apps/9NBLGGH4R2RL"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium shadow-lg"
              data-testid="button-download-header"
            >
              Download
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
