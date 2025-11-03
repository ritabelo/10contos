import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Tag, Plus } from 'lucide-react';

interface BottomNavigationProps {
  onAddClick: () => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ onAddClick }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/deals', label: 'Deals', icon: Tag },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 z-50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="container-mobile">
        <div className="flex items-center justify-between py-2 px-4">
          {/* Left side - Home */}
          {navItems.slice(0, 1).map(({ path, label, icon: Icon }) => {
            const isActive = location.pathname === path;
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className="flex flex-col items-center gap-1 py-2 px-4 transition-colors min-h-[44px]"
              >
                <Icon
                  size={24}
                  className={isActive ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}
                />
                <span
                  className={`text-xs ${
                    isActive ? 'text-primary font-medium' : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}

          {/* Center - Add button */}
          <button
            onClick={onAddClick}
            className="flex flex-col items-center gap-1 py-2 px-6 transition-colors min-h-[44px]"
          >
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
              <Plus size={28} className="text-white" />
            </div>
          </button>

          {/* Right side - Deals */}
          {navItems.slice(1, 2).map(({ path, label, icon: Icon }) => {
            const isActive = location.pathname === path;
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className="flex flex-col items-center gap-1 py-2 px-4 transition-colors min-h-[44px]"
              >
                <Icon
                  size={24}
                  className={isActive ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}
                />
                <span
                  className={`text-xs ${
                    isActive ? 'text-primary font-medium' : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};