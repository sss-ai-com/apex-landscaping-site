
import React from 'react';
import { Button } from '@/components/ui/button';

const GalleryCTA = () => {
  return (
    <div className="text-center mt-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
      <Button 
        className="bg-apex-tan hover:bg-apex-light-tan text-apex-dark px-8 py-6 rounded-md btn-hover-effect"
        onClick={() => {
          const contactSection = document.getElementById('contact');
          if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      >
        Request A Quote
      </Button>
    </div>
  );
};

export default GalleryCTA;
