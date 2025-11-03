import React from 'react';
import { Moon, Sun, Search } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  showLogo?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ showLogo = true }) => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-50 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="container-mobile flex items-center justify-between relative py-2">
        <button
          onClick={() => navigate('/search')}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Search"
        >
          <Search size={20} />
        </button>

        {showLogo && (
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <img
              src="/logo-light.svg"
              alt="10 Contos"
              className="h-16 object-contain dark:hidden"
            />
            <img
              src="/logo-dark.svg"
              alt="10 Contos"
              className="h-16 object-contain hidden dark:block"
            />
          </div>
        )}

        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
};