export default function Testimonials() {
  const testimonials = [
    {
      name: "Alex Thompson",
      position: "Gaming Enthusiast",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
      quote: "Shadow Legends strikes the perfect balance between strategy and storytelling. The character development is incredible and the combat system is both challenging and rewarding.",
      gradient: "from-white to-blue-50",
      borderColor: "border-blue-200",
      textColor: "text-gray-800"
    },
    {
      name: "Sarah Chen",
      position: "RPG Reviewer",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
      quote: "I'm impressed by the depth of the world-building and the quality of the graphics. Each hero feels unique and the progression system keeps me engaged for hours.",
      gradient: "from-white to-purple-50",
      borderColor: "border-purple-200",
      textColor: "text-gray-800"
    },
    {
      name: "Marcus Rodriguez",
      position: "Game Developer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
      quote: "As a developer myself, I can appreciate the craftsmanship that went into Shadow Legends. The attention to detail and polished gameplay make it stand out in the RPG genre.",
      gradient: "from-white to-green-50",
      borderColor: "border-green-200",
      textColor: "text-gray-800"
    }
  ];

  const trustIndicators = [
    { icon: "fas fa-award", text: "Best RPG 2024", color: "text-blue-500" },
    { icon: "fas fa-star", text: "4.7★ Rating", color: "text-yellow-500" },
    { icon: "fas fa-users", text: "2M+ Players", color: "text-green-500" },
    { icon: "fas fa-gamepad", text: "Cross-Platform", color: "text-purple-500" }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="testimonials-title">
            Player Reviews
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="testimonials-subtitle">
            See what players are saying about their Shadow Legends experience.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-br ${testimonial.gradient} p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border ${testimonial.borderColor} transform hover:-translate-y-1`}
              data-testid={`testimonial-card-${index}`}
            >
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image} 
                  alt={`${testimonial.name} profile`} 
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                  data-testid={`testimonial-image-${index}`}
                />
                <div className="ml-4">
                  <h4 className={`text-lg font-semibold ${testimonial.textColor}`} data-testid={`testimonial-name-${index}`}>
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-600" data-testid={`testimonial-position-${index}`}>
                    {testimonial.position}
                  </p>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-4" data-testid={`testimonial-stars-${index}`}>
                {[...Array(5)].map((_, starIndex) => (
                  <i key={starIndex} className="fas fa-star"></i>
                ))}
              </div>
              <p className={`${testimonial.textColor} leading-relaxed`} data-testid={`testimonial-quote-${index}`}>
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
        
        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-75" data-testid="trust-indicators">
            {trustIndicators.map((indicator, index) => (
              <div key={index} className="flex items-center text-gray-600" data-testid={`trust-indicator-${index}`}>
                <i className={`${indicator.icon} mr-2 ${indicator.color}`}></i>
                <span>{indicator.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
