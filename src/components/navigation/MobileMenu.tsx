
import React from 'react';
import { cn } from "@/lib/utils";
import { Phone, Mail, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavLinks } from './NavLinks';
import { NavLink, useNavigation } from '@/hooks/use-navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLink[];
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ 
  isOpen, 
  onClose,
  navLinks
}) => {
  const { handleNavClick, handleKeyboardNavigation } = useNavigation();
  
  return (
    <div 
      id="mobile-navigation"
      className={cn(
        "fixed inset-0 z-40 bg-white/95 backdrop-blur-lg transform transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
      style={{ paddingTop: '76px' }}
      aria-label="Mobile navigation"
      aria-hidden={!isOpen}
    >
      <div className="container mx-auto px-6 py-8 flex flex-col h-full">
        <nav className="flex flex-col space-y-6 mb-auto" aria-label="Mobile navigation links">
          <NavLinks 
            links={navLinks} 
            isScrolled={true} 
            isMobile={true} 
            onNavClick={onClose}
          />
        </nav>
        
        <div className="mt-auto space-y-4 py-6">
          <div className="flex items-center text-apex-gray">
            <Phone className="w-5 h-5 mr-3" aria-hidden="true" />
            <a 
              href="tel:440-821-5584" 
              className="text-lg"
              aria-label="Call us at 440-821-5584"
            >
              440-821-5584
            </a>
          </div>
          <div className="flex items-center text-apex-gray">
            <Mail className="w-5 h-5 mr-3 flex-shrink-0" aria-hidden="true" />
            <a 
              href="mailto:apexlandscapingconstruction@gmail.com" 
              className="text-sm md:text-base truncate"
              aria-label="Email us at apexlandscapingconstruction@gmail.com"
            >
              apexlandscapingconstruction@gmail.com
            </a>
          </div>
          <Button
            onClick={() => handleNavClick('/#contact', onClose)}
            onKeyDown={(e) => handleKeyboardNavigation(e, '/#contact', onClose)}
            className="w-full mt-6 py-6 bg-apex-green text-white hover:bg-apex-light-green btn-hover-effect"
            aria-label="Contact us - navigates to contact form"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
};
