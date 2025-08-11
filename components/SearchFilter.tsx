'use client';

import { Search, Filter, X } from 'lucide-react';
import { useState } from 'react';
import { categories } from '@/lib/use-cases';

interface SearchFilterProps {
  onSearchChange: (search: string) => void;
  onCategoryChange: (category: string | null) => void;
  onStatusChange: (status: string | null) => void;
}

export default function SearchFilter({ onSearchChange, onCategoryChange, onStatusChange }: SearchFilterProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    onSearchChange(value);
  };

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
    onCategoryChange(category);
  };

  const handleStatusChange = (status: string | null) => {
    setSelectedStatus(status);
    onStatusChange(status);
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory(null);
    setSelectedStatus(null);
    onSearchChange('');
    onCategoryChange(null);
    onStatusChange(null);
  };

  const hasActiveFilters = search || selectedCategory || selectedStatus;

  const categoryColors = {
    content: 'bg-blue-50 text-blue-700 border-blue-200',
    data: 'bg-green-50 text-green-700 border-green-200',
    automation: 'bg-purple-50 text-purple-700 border-purple-200',
    analysis: 'bg-orange-50 text-orange-700 border-orange-200'
  };

  return (
    <div className="mb-8">
      {/* Search Bar */}
      <div className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Search use cases..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white rounded-lg focus:ring-2 focus:ring-[#43807F] focus:border-transparent outline-none text-gray-900 placeholder-gray-400 border border-gray-200 shadow-sm"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-4 py-3 rounded-lg transition-colors flex items-center gap-2 ${
            showFilters ? 'bg-[#43807F] text-white shadow-md' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 shadow-sm'
          }`}
        >
          <Filter className="w-5 h-5" />
          <span className="hidden sm:inline">Filters</span>
        </button>
      </div>

      {/* Filter Options */}
      {showFilters && (
        <div className="bg-white rounded-lg p-4 space-y-4 border border-gray-200 shadow-sm">
          {/* Categories */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Category</h3>
            <div className="flex flex-wrap gap-2">
              {Object.entries(categories).map(([key, category]) => (
                <button
                  key={key}
                  onClick={() => handleCategoryChange(selectedCategory === key ? null : key)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors border ${
                    selectedCategory === key
                      ? categoryColors[key as keyof typeof categoryColors]
                      : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Status</h3>
            <div className="flex flex-wrap gap-2">
              {['live', 'beta', 'coming-soon'].map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(selectedStatus === status ? null : status)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors border ${
                    selectedStatus === status
                      ? 'bg-[#43807F] text-white border-[#43807F]'
                      : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                  }`}
                >
                  {status === 'coming-soon' ? 'Coming Soon' : status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-red-600 hover:text-red-700 transition-colors inline-flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}