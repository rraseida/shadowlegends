export default function Screenshots() {
  const screenshots = [
    {
      src: "/screenshot-1.png",
      alt: "Shadow Legends Combat System",
      title: "Combat System",
      description: "Engage in strategic turn-based battles with detailed animations and effects."
    },
    {
      src: "/screenshot-2.png",
      alt: "Shadow Legends Epic Battle Scene",
      title: "Epic Battles",
      description: "Face fierce enemies in intense combat with stunning visual effects and strategic gameplay."
    },
    {
      src: "/screenshot-3.png",
      alt: "Shadow Legends World Exploration",
      title: "World Exploration",
      description: "Explore diverse landscapes and discover hidden treasures in various realms."
    }
  ];

  return (
    <section id="screenshots" className="py-20 bg-black" data-testid="section-screenshots">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-testid="screenshots-title">
            Screenshots
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto" data-testid="screenshots-subtitle">
            See Shadow Legends in action with these gameplay screenshots.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {screenshots.map((screenshot, index) => (
            <div 
              key={index}
              className="bg-gray-900 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-700"
              data-testid={`screenshot-card-${index}`}
            >
              <img 
                src={screenshot.src} 
                alt={screenshot.alt} 
                className="w-full h-48 object-cover"
                data-testid={`screenshot-image-${index}`}
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white mb-2" data-testid={`screenshot-title-${index}`}>
                  {screenshot.title}
                </h3>
                <p className="text-gray-300" data-testid={`screenshot-description-${index}`}>
                  {screenshot.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Main Screenshot */}
        <div className="bg-gray-900 rounded-2xl shadow-xl overflow-hidden border border-gray-700" data-testid="main-screenshot">
          <img 
            src="/main-battle-scene.png" 
            alt="Shadow Legends Epic Battle Scene" 
            className="w-full h-auto"
            data-testid="main-screenshot-image"
          />
        </div>
      </div>
    </section>
  );
}
