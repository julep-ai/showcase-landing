'use client';

import { useState, useMemo } from 'react';
import UseCaseCard from './UseCaseCard';
import SearchFilter from './SearchFilter';
import { useCases } from '@/lib/use-cases';
import { UseCase } from '@/lib/types';

export default function UseCaseGrid() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);

  const filteredUseCases = useMemo(() => {
    return useCases.filter((useCase) => {
      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch = 
          useCase.title.toLowerCase().includes(searchLower) ||
          useCase.description.toLowerCase().includes(searchLower) ||
          useCase.techStack.some(tech => tech.toLowerCase().includes(searchLower));
        
        if (!matchesSearch) return false;
      }

      // Category filter
      if (selectedCategory && useCase.category !== selectedCategory) {
        return false;
      }

      // Status filter
      if (selectedStatus && useCase.status !== selectedStatus) {
        return false;
      }

      return true;
    });
  }, [searchTerm, selectedCategory, selectedStatus]);

  return (
    <section id="use-cases" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Explore AI Use Cases
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover what you can build with Julep. Each demo showcases different capabilities 
          of our AI agent platform.
        </p>
      </div>

      <SearchFilter
        onSearchChange={setSearchTerm}
        onCategoryChange={setSelectedCategory}
        onStatusChange={setSelectedStatus}
      />

      {filteredUseCases.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200 shadow-sm">
          <p className="text-gray-600 text-lg mb-4">No use cases found matching your criteria.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory(null);
              setSelectedStatus(null);
            }}
            className="bg-[#43807F] text-white px-6 py-2 rounded-lg hover:bg-[#366967] transition-colors shadow-sm hover:shadow-md"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUseCases.map((useCase) => (
            <UseCaseCard key={useCase.id} useCase={useCase} />
          ))}
        </div>
      )}
    </section>
  );
}