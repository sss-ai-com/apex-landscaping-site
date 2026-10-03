
import React from 'react';
import { ChevronDown } from 'lucide-react';

interface HeroScrollIndicatorProps {
  onScroll: () => void;
}

const HeroScrollIndicator = ({ onScroll }: HeroScrollIndicatorProps) => {
  return (
    <div 
      className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white text-center text-shadow-md z-10" 
      aria-hidden="true"
    >
      <div 
        onClick={onScroll} 
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label="Scroll down to explore services"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            onScroll();
          }
        }}
      >
        <p className="text-sm mb-2 font-light">Scroll to explore</p>
        <ChevronDown className="w-6 h-6 mx-auto scroll-indicator" />
      </div>
    </div>
  );
};

export default HeroScrollIndicator;
