'use client';

import { useState, useEffect } from 'react';
import { ConferenceFilters } from './ConferenceFilters';
import { ConferenceCard } from './ConferenceCard';
import { ConferenceFilters as FilterType, Conference } from '@/lib/filterConferences';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/hooks/useDebounce';

interface FilterableConferenceListProps {
  availableCategories: string[];
  priceRange: { min: number; max: number };
  userId?: string;
}

export function FilterableConferenceList({
  availableCategories,
  priceRange,
  userId,
}: FilterableConferenceListProps) {
  const router = useRouter();
  const [filters, setFilters] = useState<FilterType>({
    searchQuery: '',
    categories: [],
    dateRange: { start: null, end: null },
    priceRange: { min: 0, max: Infinity },
  });
  
  const [conferences, setConferences] = useState<Conference[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [total, setTotal] = useState(0);
  
  // Debounce search query to avoid excessive API calls
  const debouncedSearchQuery = useDebounce(filters.searchQuery, 500);

  // Fetch conferences from API when filters change
  useEffect(() => {
    const fetchConferences = async () => {
      setIsLoading(true);
      
      try {
        // Build query params
        const params = new URLSearchParams();
        
        if (filters.searchQuery) {
          params.set('search', filters.searchQuery);
        }
        
        if (filters.categories.length > 0) {
          params.set('categories', filters.categories.join(','));
        }
        
        if (filters.dateRange.start) {
          params.set('startDate', filters.dateRange.start.toISOString());
        }
        
        if (filters.dateRange.end) {
          params.set('endDate', filters.dateRange.end.toISOString());
        }
        
        if (filters.priceRange.min > 0) {
          params.set('minPrice', filters.priceRange.min.toString());
        }
        
        if (filters.priceRange.max < Infinity) {
          params.set('maxPrice', filters.priceRange.max.toString());
        }
        
        // Fetch from API
        const response = await fetch(`/api/conferences/search?${params.toString()}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch conferences');
        }
        
        const data = await response.json();
        setConferences(data.conferences);
        setTotal(data.pagination.total);
      } catch (error) {
        console.error('Error fetching conferences:', error);
        setConferences([]);
        setTotal(0);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchConferences();
  }, [debouncedSearchQuery, filters.categories, filters.dateRange, filters.priceRange]);

  return (
    <>
      <ConferenceFilters
        filters={filters}
        onFiltersChange={setFilters}
        availableCategories={availableCategories}
        priceRange={priceRange}
      />

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-96 rounded-xl bg-surface animate-pulse" />
          ))}
        </div>
      ) : conferences.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-text mb-2">No conferences found</h2>
          <p className="text-text-secondary">
            Try adjusting your filters to see more results
          </p>
        </div>
      ) : (
        <>
          <div className="mb-4 text-sm text-text-secondary">
            Showing {conferences.length} of {total} conferences
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {conferences.map((conference) => {
              const isFavorited = 'favorites' in conference && 
                Array.isArray(conference.favorites) && 
                conference.favorites.length > 0;

              return (
                <ConferenceCard
                  key={conference.id}
                  conference={conference}
                  isFavorited={isFavorited}
                  userId={userId}
                />
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
