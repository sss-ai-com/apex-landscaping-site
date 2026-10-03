
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import TestimonialCard from './testimonials/TestimonialCard';
import TestimonialCarouselNav from './testimonials/TestimonialCarouselNav';
import { testimonials } from './testimonials/testimonialData';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayCount, setDisplayCount] = useState(1);
  
  // Determine how many testimonials to show based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setDisplayCount(3);
      } else if (window.innerWidth >= 768) {
        setDisplayCount(2);
      } else {
        setDisplayCount(1);
      }
    };
    
    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % (testimonials.length - displayCount + 1));
  };
  
  const prevSlide = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === 0 
        ? Math.max(0, testimonials.length - displayCount) 
        : prevIndex - 1
    );
  };

  return (
    <section className="py-20 bg-apex-green text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <pattern id="pattern-circles" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
            <circle id="pattern-circle" cx="10" cy="10" r="1.6257413380501518" fill="#fff"></circle>
          </pattern>
          <rect id="rect" x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)"></rect>
        </svg>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 animate-fade-in-up">
          <p className="text-white/80 font-medium text-sm uppercase tracking-wider mb-2">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-white mb-4">What Our Clients Say</h2>
          <p className="text-white/80 text-lg">Real feedback from our satisfied clients throughout Northeast Ohio.</p>
        </div>
        
        <div className="relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100 / displayCount}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <TestimonialCard 
                  key={index}
                  testimonial={testimonial} 
                  isActive={activeIndex === index}
                  displayCount={displayCount}
                />
              ))}
            </div>
          </div>
          
          <TestimonialCarouselNav 
            activeIndex={activeIndex}
            itemCount={testimonials.length}
            displayCount={displayCount}
            onPrev={prevSlide}
            onNext={nextSlide}
            onSelect={setActiveIndex}
          />
        </div>
        
        <div className="text-center mt-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
          <p className="text-white/80 text-lg mb-4">
            Experience the quality service that our clients rave about.
          </p>
          <Button 
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-white text-apex-green hover:bg-white/90"
          >
            Get Your Free Quote
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
