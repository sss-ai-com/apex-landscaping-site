
import React, { useState } from 'react';
import GalleryHeader from './gallery/GalleryHeader';
import GalleryCarousel from './gallery/GalleryCarousel';
import GalleryThumbnails from './gallery/GalleryThumbnails';
import GalleryCTA from './gallery/GalleryCTA';
import { sliderImages } from './gallery/types';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleSlideChange = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <GalleryHeader />
        <GalleryCarousel 
          sliderImages={sliderImages} 
          onSlideChange={handleSlideChange} 
        />
        <GalleryThumbnails 
          sliderImages={sliderImages} 
          currentSlide={currentSlide}
          onThumbnailClick={handleSlideChange}
        />
        <GalleryCTA />
      </div>
    </section>
  );
};

export default Gallery;
