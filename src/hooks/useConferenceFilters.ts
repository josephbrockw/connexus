/**
 * Custom hook for managing conference filter state
 */

import { useState, useCallback } from 'react';
import { ConferenceFilters } from '@/lib/filterConferences';

export interface UseConferenceFiltersReturn {
  filters: ConferenceFilters;
  setFilters: React.Dispatch<React.SetStateAction<ConferenceFilters>>;
  updateFilter: <K extends keyof ConferenceFilters>(
    key: K,
    value: ConferenceFilters[K]
  ) => void;
  resetFilters: () => void;
}

const DEFAULT_FILTERS: ConferenceFilters = {
  searchQuery: '',
  categories: [],
  dateRange: { start: null, end: null },
  priceRange: { min: 0, max: Infinity },
};

/**
 * Hook to manage conference filter state
 */
export function useConferenceFilters(
  initialFilters?: Partial<ConferenceFilters>
): UseConferenceFiltersReturn {
  const [filters, setFilters] = useState<ConferenceFilters>({
    ...DEFAULT_FILTERS,
    ...initialFilters,
  });

  const updateFilter = useCallback(
    <K extends keyof ConferenceFilters>(key: K, value: ConferenceFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  return {
    filters,
    setFilters,
    updateFilter,
    resetFilters,
  };
}
