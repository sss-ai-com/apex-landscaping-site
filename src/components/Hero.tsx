
import React from 'react';
import HeroContent from './hero/HeroContent';
import HeroScrollIndicator from './hero/HeroScrollIndicator';
import HeroBackground from './hero/HeroBackground';

const Hero = () => {
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Single hero background image
  const heroImage = {
    src: 'https://imgur.com/I573aNq.jpg',
    alt: 'Beautiful landscaping project with lush greenery'
  };

  return (
    <div 
      className="relative h-screen overflow-hidden"
      role="banner"
      aria-label="Hero section showcasing landscaping excellence"
    >
      {/* Static background image */}
      <HeroBackground image={heroImage} />
      
      {/* Content overlay */}
      <HeroContent />
      
      {/* Scroll indicator */}
      <HeroScrollIndicator onScroll={scrollToServices} />
    </div>
  );
};

export default Hero;
