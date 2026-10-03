
import React from 'react';

interface HeroIndicatorsProps {
  totalSlides: number;
  currentSlide: number;
  onSelectSlide: (index: number) => void;
}

const HeroIndicators = ({ totalSlides, currentSlide, onSelectSlide }: HeroIndicatorsProps) => {
  return (
    <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <button
          key={index}
          onClick={() => onSelectSlide(index)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            currentSlide === index ? 'bg-white scale-125' : 'bg-white/50'
          }`}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
  );
};

export default HeroIndicators;
