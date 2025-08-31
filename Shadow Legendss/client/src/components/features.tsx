export default function Features() {
  const features = [
    {
      icon: "fas fa-sword",
      title: "Strategic Combat",
      description: "Master turn-based combat with deep strategy. Each battle requires tactical thinking and careful planning.",
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-gray-900 to-gray-800",
      borderColor: "border-gray-700",
      hoverBorder: "hover:border-gray-600",
      textColor: "text-white"
    },
    {
      icon: "fas fa-users",
      title: "Hero Collection",
      description: "Discover and recruit dozens of unique heroes, each with their own abilities and storylines.",
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-gray-900 to-gray-800",
      borderColor: "border-gray-700",
      hoverBorder: "hover:border-gray-600",
      textColor: "text-white"
    },
    {
      icon: "fas fa-globe",
      title: "Vast World",
      description: "Explore multiple realms, from ancient forests to mystical mountains, each with unique challenges.",
      gradient: "from-green-500 to-green-600",
      bgGradient: "from-gray-900 to-gray-800",
      borderColor: "border-gray-700",
      hoverBorder: "hover:border-gray-600",
      textColor: "text-white"
    },
    {
      icon: "fas fa-trophy",
      title: "Progression System",
      description: "Level up your heroes, unlock new abilities, and customize your playstyle with deep progression.",
      gradient: "from-orange-500 to-orange-600",
      bgGradient: "from-gray-900 to-gray-800",
      borderColor: "border-gray-700",
      hoverBorder: "hover:border-gray-600",
      textColor: "text-white"
    }
  ];

  return (
    <section id="features" className="py-20 bg-black" data-testid="section-features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-testid="features-title">
            Game Features
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto" data-testid="features-subtitle">
            Discover what makes Shadow Legends a unique and engaging RPG experience.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-br ${feature.bgGradient} p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border ${feature.borderColor} ${feature.hoverBorder} transform hover:-translate-y-1`}
              data-testid={`feature-card-${index}`}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                <i className={`${feature.icon} text-white text-2xl`}></i>
              </div>
              <h3 className={`text-xl font-bold ${feature.textColor} mb-4`} data-testid={`feature-title-${index}`}>
                {feature.title}
              </h3>
              <p className={`${feature.textColor} leading-relaxed`} data-testid={`feature-description-${index}`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
