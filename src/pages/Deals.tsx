import React, { useState, useMemo } from 'react';
import { Header } from '../components/layout/Header';
import { CategoryFilter } from '../components/deals/CategoryFilter';
import { DealCard } from '../components/deals/DealCard';
import { mockDeals } from '../data/mockDeals';
import { Category } from '../types';

export const Deals: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('discount');

  const filteredDeals = useMemo(() => {
    if (activeCategory === 'all') return mockDeals;
    return mockDeals.filter(deal => deal.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <div className="container-mobile py-4">
        <CategoryFilter 
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        
        <div className="mt-6">
          {filteredDeals.length > 0 ? (
            filteredDeals.map(deal => (
              <DealCard key={deal.id} deal={deal} />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No deals found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};