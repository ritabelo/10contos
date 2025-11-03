import React, { useState, useMemo } from 'react';
import { Header } from '../components/layout/Header';
import { DealCard } from '../components/deals/DealCard';
import { mockDeals } from '../data/mockDeals';
import { Search as SearchIcon } from 'lucide-react';

export const Search: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDeals = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    return mockDeals.filter(deal => 
      deal.title.toLowerCase().includes(query) ||
      deal.vendor.toLowerCase().includes(query) ||
      deal.description?.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen pb-20">
      <Header showLogo={false} />
      
      <div className="container-mobile py-4">
        <div className="relative mb-6">
          <SearchIcon 
            size={20} 
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search deals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full bg-gray-100 dark:bg-gray-800 border-none focus:outline-none focus:ring-2 focus:ring-primary text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>
        
        <div>
          {searchQuery.trim() === '' ? (
            <div className="text-center py-12">
              <SearchIcon size={48} className="mx-auto mb-4 text-gray-300 dark:text-gray-700" />
              <p className="text-gray-500 dark:text-gray-400">Start typing to search for deals</p>
            </div>
          ) : filteredDeals.length > 0 ? (
            filteredDeals.map(deal => (
              <DealCard key={deal.id} deal={deal} />
            ))
          ) : (
            <div className="text-center py-12">
              <SearchIcon size={48} className="mx-auto mb-4 text-gray-300 dark:text-gray-700" />
              <p className="text-gray-500 dark:text-gray-400">No deals found for "{searchQuery}"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};