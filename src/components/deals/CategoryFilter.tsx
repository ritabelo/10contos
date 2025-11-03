import React from 'react';
import { Category } from '../../types';

interface CategoryFilterProps {
  activeCategory: Category | 'all';
  onCategoryChange: (category: Category | 'all') => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ 
  activeCategory, 
  onCategoryChange 
}) => {
  const categories: { value: Category | 'all'; label: string }[] = [
    { value: 'discount', label: 'Discount' },
    { value: 'free', label: 'Free' },
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onCategoryChange(value)}
          className={`px-6 py-2 rounded-full whitespace-nowrap transition-all duration-200 min-h-[44px] ${
            activeCategory === value
              ? 'bg-primary text-white'
              : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};