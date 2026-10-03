
import React, { useState } from 'react';
import { cn } from "@/lib/utils";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from '@/hooks/use-mobile';
import { useScroll } from '@/hooks/use-scroll';
import { useNavigation } from '@/hooks/use-navigation';
import { BrandLogo } from './navigation/BrandLogo';
import { NavLinks } from './navigation/NavLinks';
import { MobileMenu } from './navigation/MobileMenu';

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const isScrolled = useScroll({ threshold: 20 });
  const { handleNavClick, handleKeyboardNavigation } = useNavigation();
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/#services' },
    { name: 'Projects', path: '/#gallery' },
    { name: 'About', path: '/#about' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
          isScrolled ? "bg-white/90 backdrop-blur-sm shadow-sm py-3" : "bg-transparent py-5"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center">
            <BrandLogo isScrolled={isScrolled} />
          </div>

          {!isMobile && (
            <nav className="hidden md:flex items-center space-x-8" aria-label="Desktop navigation">
              <NavLinks links={navLinks} isScrolled={isScrolled} />
            </nav>
          )}

          <div className="flex items-center">
            {!isMobile && (
              <Button 
                onClick={() => handleNavClick('/#contact')}
                onKeyDown={(e) => handleKeyboardNavigation(e, '/#contact')}
                className={cn(
                  "btn-hover-effect mr-4 rounded-md transition-all duration-300",
                  isScrolled 
                    ? "bg-apex-green text-white hover:bg-apex-light-green" 
                    : "bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
                )}
                aria-label="Contact us - navigates to contact form"
              >
                <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
                Contact Us
              </Button>
            )}

            {isMobile && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={cn(
                  "p-2 rounded-md transition-colors duration-300",
                  isScrolled ? "text-apex-dark" : "text-white"
                )}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-controls="mobile-navigation"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      {isMobile && (
        <MobileMenu 
          isOpen={mobileMenuOpen} 
          onClose={() => setMobileMenuOpen(false)}
          navLinks={navLinks}
        />
      )}
    </>
  );
};

export default Navigation;
