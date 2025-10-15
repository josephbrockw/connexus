'use client';

import { Search, X, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { ConferenceFilters as FilterType } from '@/lib/filterConferences';

interface ConferenceFiltersProps {
  filters: FilterType;
  onFiltersChange: (filters: FilterType) => void;
  availableCategories: string[];
  priceRange: { min: number; max: number };
}

export function ConferenceFilters({
  filters,
  onFiltersChange,
  availableCategories,
  priceRange,
}: ConferenceFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSearchChange = (query: string) => {
    onFiltersChange({ ...filters, searchQuery: query });
  };

  const handleCategoryToggle = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    
    onFiltersChange({ ...filters, categories: newCategories });
  };

  const handleDateRangeChange = (type: 'start' | 'end', value: string) => {
    const newDateRange = { ...filters.dateRange };
    newDateRange[type] = value ? new Date(value) : null;
    onFiltersChange({ ...filters, dateRange: newDateRange });
  };

  const handlePriceRangeChange = (type: 'min' | 'max', value: number) => {
    const newPriceRange = { ...filters.priceRange };
    newPriceRange[type] = value;
    onFiltersChange({ ...filters, priceRange: newPriceRange });
  };

  const clearFilters = () => {
    onFiltersChange({
      searchQuery: '',
      categories: [],
      dateRange: { start: null, end: null },
      priceRange: { min: 0, max: Infinity },
    });
  };

  const hasActiveFilters =
    filters.searchQuery ||
    filters.categories.length > 0 ||
    filters.dateRange.start ||
    filters.dateRange.end ||
    filters.priceRange.min > 0 ||
    filters.priceRange.max < Infinity;

  return (
    <div className="bg-surface rounded-xl border border-border p-6 mb-8">
      {/* Search Bar */}
      <div className="flex gap-4 items-center mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search conferences by name or description..."
            className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg text-text placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`px-4 py-3 rounded-lg border transition-all flex items-center gap-2 ${
            showAdvanced
              ? 'bg-primary text-white border-primary'
              : 'bg-background border-border text-text hover:bg-surface'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span className="hidden sm:inline">Filters</span>
        </button>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="px-4 py-3 rounded-lg bg-background border border-border text-text hover:bg-surface transition-all flex items-center gap-2"
          >
            <X className="w-5 h-5" />
            <span className="hidden sm:inline">Clear</span>
          </button>
        )}
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="pt-4 border-t border-border space-y-6">
          {/* Categories */}
          <div>
            <label className="block text-sm font-semibold text-text mb-3">
              Categories
            </label>
            <div className="flex flex-wrap gap-2">
              {availableCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryToggle(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    filters.categories.includes(category)
                      ? 'bg-primary text-white'
                      : 'bg-background border border-border text-text hover:bg-surface'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="date-start" className="block text-sm font-semibold text-text mb-2">
                Start Date
              </label>
              <input
                id="date-start"
                type="date"
                value={filters.dateRange.start?.toISOString().split('T')[0] || ''}
                onChange={(e) => handleDateRangeChange('start', e.target.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="date-end" className="block text-sm font-semibold text-text mb-2">
                End Date
              </label>
              <input
                id="date-end"
                type="date"
                value={filters.dateRange.end?.toISOString().split('T')[0] || ''}
                onChange={(e) => handleDateRangeChange('end', e.target.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-semibold text-text mb-3">
              Price Range: ${filters.priceRange.min} - ${filters.priceRange.max === Infinity ? '∞' : filters.priceRange.max}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="price-min" className="block text-xs text-text-secondary mb-2">
                  Min Price
                </label>
                <input
                  id="price-min"
                  type="number"
                  min={priceRange.min}
                  max={priceRange.max}
                  value={filters.priceRange.min}
                  onChange={(e) => handlePriceRangeChange('min', Number(e.target.value))}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="price-max" className="block text-xs text-text-secondary mb-2">
                  Max Price
                </label>
                <input
                  id="price-max"
                  type="number"
                  min={priceRange.min}
                  max={priceRange.max}
                  value={filters.priceRange.max === Infinity ? priceRange.max : filters.priceRange.max}
                  onChange={(e) => handlePriceRangeChange('max', Number(e.target.value))}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm text-text-secondary">Active filters:</span>
            {filters.searchQuery && (
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                Search: "{filters.searchQuery}"
              </span>
            )}
            {filters.categories.map((category) => (
              <span key={category} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm flex items-center gap-1">
                {category}
                <button onClick={() => handleCategoryToggle(category)}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {filters.dateRange.start && (
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                From: {filters.dateRange.start.toLocaleDateString()}
              </span>
            )}
            {filters.dateRange.end && (
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                Until: {filters.dateRange.end.toLocaleDateString()}
              </span>
            )}
            {(filters.priceRange.min > 0 || filters.priceRange.max < Infinity) && (
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                ${filters.priceRange.min} - ${filters.priceRange.max === Infinity ? '∞' : filters.priceRange.max}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
