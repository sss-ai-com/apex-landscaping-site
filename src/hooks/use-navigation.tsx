
import { useNavigate } from 'react-router-dom';

export interface NavLink {
  name: string;
  path: string;
}

export function useNavigation() {
  const navigate = useNavigate();

  const handleNavClick = (path: string, callback?: () => void) => {
    if (callback) {
      callback();
    }
    
    if (path.includes('#')) {
      const id = path.split('#')[1];
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(path);
    }
  };

  const handleKeyboardNavigation = (e: React.KeyboardEvent, path: string, callback?: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleNavClick(path, callback);
    }
  };

  return { handleNavClick, handleKeyboardNavigation };
}
