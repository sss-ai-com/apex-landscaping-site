
import React from 'react';
import { Button } from '@/components/ui/button';

const HeroContent = () => {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="container px-4 md:px-6 z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-white mb-6 tracking-tight text-shadow-lg">
            Design. Build. Transform.
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed text-shadow-md">
            Premium landscaping and construction services for 
            properties that make a lasting impact.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-apex-green hover:bg-apex-light-green text-white text-lg px-8 py-6 rounded-md btn-hover-effect"
              aria-label="Get a free quote - navigates to contact form"
            >
              Get a Free Quote
            </Button>
            <Button 
              onClick={() => scrollToSection('services')}
              variant="outline" 
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-xs text-lg px-8 py-6 rounded-md transition-colors duration-300"
              aria-label="Explore services - navigates to services section"
            >
              Explore Services
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroContent;
