
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TestimonialCarouselNavProps {
  activeIndex: number;
  itemCount: number;
  displayCount: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}

const TestimonialCarouselNav: React.FC<TestimonialCarouselNavProps> = ({
  activeIndex,
  itemCount,
  displayCount,
  onPrev,
  onNext,
  onSelect
}) => {
  return (
    <>
      {/* Navigation Arrows */}
      <Button 
        variant="outline" 
        size="icon" 
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:translate-x-0 bg-white/10 border-white/20 text-white hover:bg-white/20 z-10"
        onClick={onPrev}
        disabled={activeIndex === 0}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      
      <Button 
        variant="outline" 
        size="icon" 
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:translate-x-0 bg-white/10 border-white/20 text-white hover:bg-white/20 z-10"
        onClick={onNext}
        disabled={activeIndex >= itemCount - displayCount}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
      
      {/* Pagination Indicators */}
      <div className="flex justify-center mt-8 gap-2">
        {Array.from({ length: itemCount - displayCount + 1 }).map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-6 bg-white' : 'bg-white/50'}`}
            onClick={() => onSelect(index)}
          />
        ))}
      </div>
    </>
  );
};

export default TestimonialCarouselNav;
