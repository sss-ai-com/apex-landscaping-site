
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Testimonial {
  name: string;
  location: string;
  quote: string;
  rating: number;
  time: string;
  image?: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  isActive: boolean;
  displayCount: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ 
  testimonial, 
  isActive,
  displayCount 
}) => {
  return (
    <div 
      className={cn(
        "px-4 transition-opacity duration-300",
        { "opacity-60": !isActive },
        { "w-full": displayCount === 1 },
        { "w-1/2": displayCount === 2 },
        { "w-1/3": displayCount === 3 }
      )}
    >
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/10 h-full flex flex-col lg:flex-row gap-6">
        {/* Left Side: Client Info and Rating */}
        <div className="lg:w-1/4 flex flex-col items-start">
          {/* Client Image */}
          {testimonial.image ? (
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 mb-4">
              <img 
                src={testimonial.image} 
                alt={testimonial.name} 
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-16 h-16 bg-apex-light-green rounded-full flex items-center justify-center flex-shrink-0 mb-4">
              <span className="text-white font-bold text-lg">
                {testimonial.name.charAt(0)}
              </span>
            </div>
          )}
          
          {/* Client Details */}
          <div className="mb-4">
            <p className="font-medium text-white">{testimonial.name}</p>
            <p className="text-white/70 text-sm">{testimonial.location}</p>
          </div>
          
          {/* Rating Stars */}
          <div className="flex mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-white text-white mr-1" />
            ))}
          </div>
          
          <span className="text-white/70 text-xs">
            {testimonial.time}
          </span>
        </div>
        
        {/* Right Side: Quote */}
        <div className="lg:w-3/4 relative">
          <Quote className="absolute -top-2 -left-2 text-white/20 w-8 h-8" />
          <blockquote className="text-white/90 text-base md:text-lg ml-4 leading-relaxed">
            "{testimonial.quote}"
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
