
import React from 'react';
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  isScrolled: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ isScrolled }) => {
  return (
    <a 
      href="/" 
      className="text-xl md:text-2xl font-display font-bold whitespace-nowrap"
      aria-label="Apex Landscaping & Construction LLC - Home"
    >
      <span className={cn(
        "transition-colors duration-300",
        isScrolled ? "text-apex-dark" : "text-white"
      )}>
        APEX
      </span>
      <span className={cn(
        "text-apex-green ml-1 transition-colors duration-300 text-sm md:text-base",
        isScrolled ? "opacity-100" : "opacity-90"
      )}>
        Landscaping & Construction LLC
      </span>
    </a>
  );
};
