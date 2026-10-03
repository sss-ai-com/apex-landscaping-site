
import React from 'react';
import { cn } from "@/lib/utils";
import { useNavigation, NavLink } from '@/hooks/use-navigation';

interface NavLinksProps {
  links: NavLink[];
  isScrolled: boolean;
  isMobile?: boolean;
  onNavClick?: () => void;
}

export const NavLinks: React.FC<NavLinksProps> = ({ 
  links, 
  isScrolled, 
  isMobile = false,
  onNavClick
}) => {
  const { handleNavClick, handleKeyboardNavigation } = useNavigation();

  const handleClick = (path: string) => {
    handleNavClick(path, onNavClick);
  };

  const handleKeyDown = (e: React.KeyboardEvent, path: string) => {
    handleKeyboardNavigation(e, path, onNavClick);
  };

  return (
    <>
      {links.map((link) => (
        <button
          key={link.name}
          onClick={() => handleClick(link.path)}
          onKeyDown={(e) => handleKeyDown(e, link.path)}
          className={cn(
            isMobile 
              ? "text-apex-dark text-2xl font-medium hover:text-apex-green transition-colors" 
              : "text-sm font-medium link-underline transition-colors duration-300",
            !isMobile && (isScrolled ? "text-apex-dark" : "text-white")
          )}
          aria-label={`Navigate to ${link.name}`}
        >
          {link.name}
        </button>
      ))}
    </>
  );
};
