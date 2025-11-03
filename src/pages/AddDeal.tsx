import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Category } from '../types';

export const AddDeal: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    vendor: '',
    title: '',
    discount: '',
    category: 'discount' as Category,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically save the deal to a backend or state management
    console.log('New deal:', formData);
    // Navigate back to deals page
    navigate('/');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen pb-20">
      <Header showLogo={false} />
      
      <div className="container-mobile py-6">
        <h1 className="text-2xl font-bold mb-6">Add New Deal</h1>
        
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="vendor" className="block text-sm font-medium mb-2">
                Vendor Name *
              </label>
              <input
                type="text"
                id="vendor"
                name="vendor"
                value={formData.vendor}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 border-none focus:outline-none focus:ring-2 focus:ring-primary text-gray-900 dark:text-white"
                placeholder="e.g., Rekkerd, Plugin Boutique"
              />
            </div>

            <div>
              <label htmlFor="title" className="block text-sm font-medium mb-2">
                Deal Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 border-none focus:outline-none focus:ring-2 focus:ring-primary text-gray-900 dark:text-white"
                placeholder="e.g., Save 50% on all plugins"
              />
            </div>

            <div>
              <label htmlFor="discount" className="block text-sm font-medium mb-2">
                Discount *
              </label>
              <input
                type="text"
                id="discount"
                name="discount"
                value={formData.discount}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 border-none focus:outline-none focus:ring-2 focus:ring-primary text-gray-900 dark:text-white"
                placeholder="e.g., 50%, $20, FREE"
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium mb-2">
                Category *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 border-none focus:outline-none focus:ring-2 focus:ring-primary text-gray-900 dark:text-white"
              >
                <option value="discount">Discount</option>
                <option value="free">Free</option>
              </select>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium mb-2">
                Description (Optional)
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 border-none focus:outline-none focus:ring-2 focus:ring-primary text-gray-900 dark:text-white resize-none"
                placeholder="Additional details about the deal..."
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/')}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                className="flex-1"
              >
                Add Deal
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};