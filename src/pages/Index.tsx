
import React, { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  useEffect(() => {
    // Scroll to top on initial load
    window.scrollTo(0, 0);
    
    // Implement smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href')?.substring(1);
        if (targetId) {
          const targetElement = document.getElementById(targetId);
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth'
            });
          }
        }
      });
    });
    
    // Add animation to elements when they come into view
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2,
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          // Cast the target to HTMLElement to safely access style property
          const target = entry.target as HTMLElement;
          target.style.opacity = '1';
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    document.querySelectorAll('.opacity-0').forEach(el => {
      observer.observe(el);
    });
    
    // Advanced image debugging - check all images and their load status
    const checkImagesLoaded = () => {
      const images = document.querySelectorAll('img');
      console.log(`Found ${images.length} images on the page`);
      
      images.forEach((img, index) => {
        const complete = img.complete;
        const naturalWidth = img.naturalWidth;
        const src = img.src;
        const loadState = complete && naturalWidth > 0 ? 'loaded' : 'not loaded';
        
        console.log(`Image ${index}: ${loadState}
          - src: ${src}
          - complete: ${complete}
          - naturalWidth: ${naturalWidth}
          - alt: ${img.alt}
          - classList: ${img.className}`);
          
        if (!complete || naturalWidth === 0) {
          console.error(`Image not loaded properly: ${src}`);
          
          // Try to force reload this specific image
          if (img.parentElement) {
            const parent = img.parentElement;
            const newImg = new Image();
            newImg.src = src + '?reload=' + Date.now();
            newImg.alt = img.alt;
            newImg.className = img.className;
            
            Object.keys(img.dataset).forEach(key => {
              newImg.dataset[key] = img.dataset[key] || '';
            });
            
            newImg.onload = () => console.log(`Reloaded image: ${src}`);
            
            // Replace the image
            try {
              parent.replaceChild(newImg, img);
            } catch (e) {
              console.error('Failed to replace image:', e);
            }
          }
        }
      });
    };
    
    // Run image check after initial load and again after a delay
    checkImagesLoaded();
    setTimeout(checkImagesLoaded, 2000);
    setTimeout(checkImagesLoaded, 5000);
    
    return () => {
      observer.disconnect();
    };
  }, []);
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
