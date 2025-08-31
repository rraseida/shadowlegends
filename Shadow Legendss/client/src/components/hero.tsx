import { useState, useEffect } from "react";

export default function Hero() {
  const [playerCount, setPlayerCount] = useState(100);

  useEffect(() => {
    // Daha az değişkenlik için fonksiyon
    const generateRealisticPlayerCount = () => {
      // 97-103 arası random sayı (çok hafif dalgalanma)
      const baseCount = 100;
      const variation = Math.floor(Math.random() * 7) - 3; // -3 ile +3 arası
      return baseCount + variation;
    };

    // Sayfa yüklendiğinde random sayı üret
    setPlayerCount(generateRealisticPlayerCount());

    // Her 60 saniyede bir çok nadir değişiklik
    const interval = setInterval(() => {
      // %10 ihtimalle değiştir (çok nadir)
      if (Math.random() < 0.1) {
        setPlayerCount(generateRealisticPlayerCount());
      }
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden" 
      data-testid="section-hero"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/shadow-legends-hero.png" 
          alt="Shadow Legends Epic Battle Scene" 
          className="w-full h-full object-cover opacity-90"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in" 
            data-testid="hero-title"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
              Shadow
            </span>{" "}
            <span className="text-white">Legends</span>
          </h1>
          
          <p 
            className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto animate-fade-in" 
            data-testid="hero-subtitle"
          >
            Embark on an epic journey through dark realms. Command powerful warriors, 
            master ancient magic, and become the ultimate Shadow Legend.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-fade-in">
            <a
              href="https://www.microsoft.com/store/apps/9NBLGGH4R2RL"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl flex items-center min-w-[220px] justify-center"
              data-testid="button-download-windows"
            >
              <i className="fab fa-windows mr-3"></i>
              Download for PC
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto animate-fade-in">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">{playerCount}+</div>
              <div className="text-gray-400">Active Players</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">4.8★</div>
              <div className="text-gray-400">User Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">50+</div>
              <div className="text-gray-400">Epic Quests</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
