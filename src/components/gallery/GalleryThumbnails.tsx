
import React from 'react';
import { SliderImage } from './types';

interface GalleryThumbnailsProps {
  sliderImages: SliderImage[];
  currentSlide: number;
  onThumbnailClick: (index: number) => void;
}

const GalleryThumbnails = ({ sliderImages, currentSlide, onThumbnailClick }: GalleryThumbnailsProps) => {
  return (
    <>
      {/* First row of thumbnails */}
      <div className="grid grid-cols-4 md:grid-cols-10 gap-2 max-w-5xl mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
        {sliderImages.slice(0, 10).map((image, index) => (
          <div 
            key={image.id}
            className={`cursor-pointer overflow-hidden rounded transition-all duration-300 ${
              currentSlide === index ? "ring-2 ring-apex-green" : "opacity-70 hover:opacity-100"
            }`}
            onClick={() => onThumbnailClick(index)}
          >
            <div className="aspect-w-1 aspect-h-1">
              <img 
                src={image.url} 
                alt={`Thumbnail ${index + 1}`} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error(`Failed to load thumbnail: ${image.url}`);
                  e.currentTarget.src = "https://imgur.com/wWgLMg0.jpg"; // Fallback image
                }}
              />
            </div>
          </div>
        ))}
      </div>
      
      {/* Second row of thumbnails */}
      <div className="grid grid-cols-4 md:grid-cols-10 gap-2 max-w-5xl mx-auto mt-2 opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
        {sliderImages.slice(10, 20).map((image, index) => (
          <div 
            key={image.id}
            className={`cursor-pointer overflow-hidden rounded transition-all duration-300 ${
              currentSlide === index + 10 ? "ring-2 ring-apex-green" : "opacity-70 hover:opacity-100"
            }`}
            onClick={() => onThumbnailClick(index + 10)}
          >
            <div className="aspect-w-1 aspect-h-1">
              <img 
                src={image.url} 
                alt={`Thumbnail ${index + 11}`} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error(`Failed to load thumbnail: ${image.url}`);
                  e.currentTarget.src = "https://imgur.com/wWgLMg0.jpg"; // Fallback image
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default GalleryThumbnails;
