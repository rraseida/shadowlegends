export default function Footer() {
  const footerSections = [
    {
      title: "Game",
      links: [
        { text: "Download", href: "#" },
        { text: "System Requirements", href: "#" },
        { text: "Game Guide", href: "#" },
        { text: "Updates", href: "#" }
      ]
    },
    {
      title: "Community",
      links: [
        { text: "Forums", href: "#" },
        { text: "Discord", href: "#" },
        { text: "Social Media", href: "#" },
        { text: "News", href: "#" }
      ]
    },
    {
      title: "Support",
      links: [
        { text: "Help Center", href: "#" },
        { text: "Contact Us", href: "#" },
        { text: "Bug Reports", href: "#" },
        { text: "FAQ", href: "#" }
      ]
    },
    {
      title: "Legal",
      links: [
        { text: "Privacy Policy", href: "#" },
        { text: "Terms of Service", href: "#" },
        { text: "EULA", href: "#" },
        { text: "Cookies", href: "#" }
      ]
    }
  ];

  return (
    <footer className="bg-black text-white py-16" data-testid="footer-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-8 mb-8">
          {/* Company Info */}
          <div className="col-span-1">
            <div className="flex items-center mb-4" data-testid="footer-logo">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <i className="fas fa-shield-alt text-white text-lg"></i>
              </div>
              <span className="ml-3 text-xl font-semibold">Shadow Legends</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4" data-testid="footer-description">
              Epic fantasy RPG adventure with strategic combat, hero collection, and immersive world exploration.
            </p>
            <div className="flex space-x-4" data-testid="social-links">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-discord">
                <i className="fab fa-discord"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-youtube">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
          
          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index} data-testid={`footer-section-${section.title.toLowerCase()}`}>
              <h3 className="text-lg font-semibold mb-4" data-testid={`footer-title-${section.title.toLowerCase()}`}>
                {section.title}
              </h3>
              <ul className="space-y-2 text-gray-400">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href={link.href} 
                      className="hover:text-white transition-colors"
                      data-testid={`footer-link-${link.text.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm" data-testid="footer-copyright">
            © 2024 Shadow Legends. All rights reserved.
          </p>
          <div className="flex items-center mt-4 md:mt-0 text-sm text-gray-400" data-testid="footer-info">
            <i className="fas fa-gamepad mr-2"></i>
            <span>Available on PC and Mac</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
