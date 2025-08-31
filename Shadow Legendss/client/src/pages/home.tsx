import { useEffect } from "react";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Features from "@/components/features";
import Screenshots from "@/components/screenshots";
import CTA from "@/components/cta";
import Footer from "@/components/footer";

export default function Home() {
  useEffect(() => {
    // Add smooth scroll behavior
    document.documentElement.classList.add('smooth-scroll');
    
    // Intersection Observer for animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, observerOptions);

    // Observe animated elements
    const animatedElements = document.querySelectorAll('[data-testid*="card"], [data-testid*="feature"], [data-testid*="screenshot"]');
    animatedElements.forEach(el => {
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('smooth-scroll');
    };
  }, []);

  return (
    <div className="min-h-screen bg-black transition-all duration-300" data-testid="page-home">
      <Header />
      <Hero />
      <Features />
      <Screenshots />
      <CTA />
      <Footer />
    </div>
  );
}
