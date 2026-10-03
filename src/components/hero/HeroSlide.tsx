
import React, { useState, useEffect } from 'react';
import { type SlideImage } from './types';

interface HeroSlideProps {
  image: SlideImage;
}

const HeroSlide = ({ image }: HeroSlideProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 3;
  
  // Track the current image URL that we're trying to display
  const [currentSrc, setCurrentSrc] = useState(image.src);

  useEffect(() => {
    // Reset states when image changes
    console.log(`Attempting to load image: ${image.src}`);
    setImageLoaded(false);
    setImageError(false);
    setRetryCount(0);
    setCurrentSrc(image.src);
  }, [image.src]);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    console.error(`Failed to load image: ${currentSrc}`);
    
    // For Imgur URLs, try direct .jpg or .png extensions if not working
    if (currentSrc.includes('imgur.com') && !imageError && retryCount === 0) {
      const imgurId = currentSrc.split('/').pop()?.split('.')[0];
      
      if (imgurId) {
        // Try a different format for Imgur
        // For multi-image album links like a/k8zz0DT, try direct access
        const newSrc = currentSrc.includes('/a/') 
          ? `https://i.imgur.com/${imgurId.replace('a/', '')}.jpg`
          : `https://i.imgur.com/${imgurId}.jpg`;
          
        console.log(`Trying alternative Imgur URL: ${newSrc}`);
        setCurrentSrc(newSrc);
        setRetryCount(1);
        return;
      }
    }
    
    // For single-image Imgur URLs that might be missing extension
    if (currentSrc.includes('imgur.com') && !currentSrc.includes('.jpg') && !currentSrc.includes('.png') && retryCount === 1) {
      const imgurId = currentSrc.split('/').pop();
      if (imgurId) {
        // Try with direct i.imgur.com URL
        const newSrc = `https://i.imgur.com/${imgurId}.jpg`;
        console.log(`Trying i.imgur.com URL: ${newSrc}`);
        setCurrentSrc(newSrc);
        setRetryCount(2);
        return;
      }
    }
    
    if (retryCount < maxRetries) {
      setRetryCount(prevCount => prevCount + 1);
      
      // Add a cache-busting parameter
      const cacheBuster = `?cb=${Date.now()}`;
      const newSrc = currentSrc.includes('?') 
        ? `${currentSrc}&retry=${retryCount}${cacheBuster}`
        : `${currentSrc}?retry=${retryCount}${cacheBuster}`;
        
      console.log(`Retrying with: ${newSrc} (Attempt ${retryCount + 1}/${maxRetries})`);
      setCurrentSrc(newSrc);
    } else {
      setImageError(true);
      // Use a placeholder image
      e.currentTarget.src = '/placeholder.svg';
    }
  };

  return (
    <div className="relative w-full h-full">
      {/* Background Image with better error handling */}
      <img 
        src={currentSrc}
        alt={image.alt}
        className="absolute inset-0 w-full h-full object-cover object-center"
        onLoad={() => {
          console.log(`Successfully loaded image: ${currentSrc}`);
          setImageLoaded(true);
        }}
        onError={handleImageError}
        style={{ 
          opacity: imageLoaded ? 1 : 0.5,
          transition: 'opacity 0.3s ease' 
        }}
      />
      
      {/* Show loading state if image isn't loaded yet */}
      {!imageLoaded && !imageError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/30">
          <div className="animate-pulse text-white">Loading image...</div>
        </div>
      )}
      
      {/* Show error message if image fails to load */}
      {imageError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200/50">
          <p className="text-red-500 bg-white/80 p-2 rounded">
            Image failed to load
          </p>
        </div>
      )}
      
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
};

export default HeroSlide;
