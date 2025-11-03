import React from 'react';
import { Deal } from '../../types';
import { Card } from '../ui/Card';

interface DealCardProps {
  deal: Deal;
  onClick?: () => void;
}

export const DealCard: React.FC<DealCardProps> = ({ deal, onClick }) => {
  return (
    <Card onClick={onClick} className="mb-4">
      <div className="flex gap-4 p-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 bg-gray-300 dark:bg-gray-700 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold">{deal.vendor[0]}</span>
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">{deal.vendor}</span>
          </div>
          
          <h3 className="text-lg font-semibold mb-2 line-clamp-2">{deal.title}</h3>
          
          <p className="text-sm text-gray-500 dark:text-gray-400">{deal.date}</p>
        </div>
        
        <div className="w-24 h-24 flex-shrink-0">
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 dark:from-primary/30 dark:to-primary/10 rounded-xl overflow-hidden flex items-center justify-center">
            {deal.image ? (
              <img 
                src={deal.image} 
                alt={deal.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-2xl font-bold text-primary">{deal.discount}</span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};