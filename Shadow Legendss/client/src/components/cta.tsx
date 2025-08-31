export default function CTA() {
  return (
    <section className="py-20 bg-black" data-testid="section-cta">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" data-testid="cta-title">
          Ready to Start Your Adventure?
        </h2>
        <p className="text-xl text-gray-300 mb-8 leading-relaxed" data-testid="cta-subtitle">
          Download Shadow Legends today and begin your epic journey through mystical realms.
          Join thousands of players in this immersive fantasy RPG experience.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <a 
            href="https://www.microsoft.com/store/apps/9NBLGGH4R2RL"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-300 font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center min-w-[220px] justify-center"
            data-testid="cta-button-windows"
          >
            <i className="fab fa-windows mr-3"></i>
            Download for PC
          </a>
        </div>
        
        <p className="text-gray-400 text-sm" data-testid="cta-benefits">
          ✓ Free to play  ✓ Regular updates  ✓ Cross-platform support  ✓ No ads
        </p>
      </div>
    </section>
  );
}
