'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { ConferenceFilters } from '@/components/conference/ConferenceFilters';
import { ConferenceCard } from '@/components/conference/ConferenceCard';
import { ConferenceFilters as FilterType, Conference } from '@/lib/filterConferences';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/hooks/useDebounce';
import { PAGINATION } from '@/config/pagination';
import { API_ROUTES } from '@/config/routes';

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
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef<HTMLDivElement>(null);
  
  // Debounce search query to avoid excessive API calls
  const debouncedSearchQuery = useDebounce(filters.searchQuery, 500);

  // Fetch conferences from API
  const fetchConferences = useCallback(async (currentOffset: number, append: boolean = false) => {
    if (append) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
    }
    
    try {
      // Build query params
      const params = new URLSearchParams();
      
      if (debouncedSearchQuery) {
        params.set('search', debouncedSearchQuery);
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
      
      // Add pagination params
      params.set('limit', PAGINATION.DEFAULT_PAGE_SIZE.toString());
      params.set('offset', currentOffset.toString());
      
      // Fetch from API
      const response = await fetch(`${API_ROUTES.CONFERENCES.SEARCH}?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch conferences');
      }
      
      const data = await response.json();
      
      if (append) {
        setConferences(prev => [...prev, ...data.conferences]);
      } else {
        setConferences(data.conferences);
      }
      
      setTotal(data.pagination.total);
      setHasMore(data.pagination.hasMore);
    } catch (error) {
      console.error('Error fetching conferences:', error);
      if (!append) {
        setConferences([]);
        setTotal(0);
      }
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }, [debouncedSearchQuery, filters.categories, filters.dateRange, filters.priceRange]);

  // Reset and fetch when filters change
  useEffect(() => {
    setOffset(0);
    fetchConferences(0, false);
  }, [fetchConferences]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading && !isLoadingMore) {
          const newOffset = offset + PAGINATION.DEFAULT_PAGE_SIZE;
          setOffset(newOffset);
          fetchConferences(newOffset, true);
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, isLoading, isLoadingMore, offset, fetchConferences]);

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

          {/* Infinite scroll trigger */}
          {hasMore && (
            <div ref={observerTarget} className="py-8 flex justify-center">
              {isLoadingMore && (
                <div className="flex items-center gap-2 text-text-secondary">
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  <span>Loading more...</span>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </>
  );
}
