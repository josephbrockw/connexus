'use client';

import { useEffect, useCallback } from 'react';
import { ConferenceFilters } from '@/components/conference/ConferenceFilters';
import { ConferenceCard } from '@/components/conference/ConferenceCard';
import { Conference } from '@/lib/filterConferences';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/hooks/useDebounce';
import { useConferenceFilters } from '@/hooks/useConferenceFilters';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { PAGINATION } from '@/config/pagination';
import { searchConferences } from '@/lib/api/conferenceApi';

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
  const { filters, setFilters } = useConferenceFilters({
    priceRange: { min: priceRange.min, max: priceRange.max },
  });
  
  // Debounce search query to avoid excessive API calls
  const debouncedSearchQuery = useDebounce(filters.searchQuery, 500);

  // Fetch function for infinite scroll
  const fetchData = useCallback(async (offset: number) => {
    const result = await searchConferences({
      searchQuery: filters.searchQuery || undefined,
      categories: filters.categories.length > 0 ? filters.categories : undefined,
      dateRange: filters.dateRange,
      priceRange: filters.priceRange,
      limit: PAGINATION.DEFAULT_PAGE_SIZE,
      offset,
    });

    return {
      data: result.conferences,
      hasMore: result.pagination.hasMore,
      total: result.pagination.total,
    };
  }, [debouncedSearchQuery, filters.categories, filters.dateRange, filters.priceRange]);

  // Use infinite scroll hook
  const {
    data: conferences,
    isLoading,
    isLoadingMore,
    hasMore,
    total,
    observerTarget,
    reset,
    loadMore,
  } = useInfiniteScroll<Conference>({
    fetchData,
    pageSize: PAGINATION.DEFAULT_PAGE_SIZE,
  });

  // Reset and fetch when filters change
  useEffect(() => {
    reset();
  }, [fetchData, reset]);
  
  // Load initial data after reset
  useEffect(() => {
    if (conferences.length === 0 && !isLoading && hasMore) {
      loadMore();
    }
  }, [conferences.length, isLoading, hasMore, loadMore]);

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
