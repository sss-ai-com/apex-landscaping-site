
import React from 'react';
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from '@/components/ui/carousel';
import { SliderImage } from './types';
import { useEffect } from 'react';

interface GalleryCarouselProps {
  sliderImages: SliderImage[];
  onSlideChange: (index: number) => void;
}

const GalleryCarousel = ({ sliderImages, onSlideChange }: GalleryCarouselProps) => {
  // Use ref to store the carousel API
  const [api, setApi] = React.useState<any>(null);
  
  // Auto-rotation interval (5 seconds)
  const autoRotationInterval = 5000;

  // Set up listener for carousel slide changes
  useEffect(() => {
    if (!api) return;
    
    const onSelect = () => {
      const selectedIndex = api.selectedScrollSnap();
      onSlideChange(selectedIndex);
    };
    
    api.on("select", onSelect);
    
    // Cleanup listener
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSlideChange]);
  
  // Auto-rotation effect
  useEffect(() => {
    if (!api) return;
    
    // Set up interval for auto-rotation
    const autoRotationTimer = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        // Reset to first slide when reaching the end
        api.scrollTo(0);
      }
    }, autoRotationInterval);
    
    // Cleanup timer on component unmount
    return () => {
      clearInterval(autoRotationTimer);
    };
  }, [api, autoRotationInterval]);

  return (
    <div className="relative mx-auto max-w-5xl mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
      <Carousel
        className="w-full"
        setApi={setApi}
      >
        <CarouselContent>
          {sliderImages.map((image, index) => (
            <CarouselItem key={image.id}>
              <div className="relative overflow-hidden rounded-lg shadow-md">
                <div className="aspect-w-16 aspect-h-9 w-full">
                  <img
                    src={image.url}
                    alt={`Project slide ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.error(`Failed to load image: ${image.url}`);
                      e.currentTarget.src = "https://imgur.com/wWgLMg0.jpg"; // Fallback image
                    }}
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm border-white/30 hover:bg-white/40 text-white" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm border-white/30 hover:bg-white/40 text-white" />
      </Carousel>
    </div>
  );
};

export default GalleryCarousel;
