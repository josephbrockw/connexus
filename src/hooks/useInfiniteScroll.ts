/**
 * Custom hook for infinite scroll pagination
 */

import { useEffect, useRef, useState, useCallback } from 'react';

export interface UseInfiniteScrollOptions<T> {
  /** Function to fetch data */
  fetchData: (offset: number) => Promise<{
    data: T[];
    hasMore: boolean;
    total: number;
  }>;
  /** Number of items per page */
  pageSize: number;
  /** Initial data (optional) */
  initialData?: T[];
  /** Intersection observer threshold */
  threshold?: number;
}

export interface UseInfiniteScrollReturn<T> {
  /** Current data items */
  data: T[];
  /** Whether initial load is in progress */
  isLoading: boolean;
  /** Whether loading more items */
  isLoadingMore: boolean;
  /** Whether there are more items to load */
  hasMore: boolean;
  /** Total number of items */
  total: number;
  /** Current offset */
  offset: number;
  /** Ref to attach to sentinel element */
  observerTarget: React.RefObject<HTMLDivElement | null>;
  /** Manually load more data */
  loadMore: () => void;
  /** Reset pagination */
  reset: () => void;
  /** Set data directly */
  setData: React.Dispatch<React.SetStateAction<T[]>>;
}

/**
 * Hook for infinite scroll pagination with Intersection Observer
 */
export function useInfiniteScroll<T>({
  fetchData,
  pageSize,
  initialData = [],
  threshold = 0.1,
}: UseInfiniteScrollOptions<T>): UseInfiniteScrollReturn<T> {
  const [data, setData] = useState<T[]>(initialData);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const observerTarget = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(async () => {
    if (!hasMore || isLoading || isLoadingMore) return;

    const currentOffset = offset;
    const isInitialLoad = currentOffset === 0;

    if (isInitialLoad) {
      setIsLoading(true);
    } else {
      setIsLoadingMore(true);
    }

    try {
      const result = await fetchData(currentOffset);

      if (isInitialLoad) {
        setData(result.data);
      } else {
        setData((prev) => [...prev, ...result.data]);
      }

      setHasMore(result.hasMore);
      setTotal(result.total);
      setOffset(currentOffset + pageSize);
    } catch (error) {
      console.error('Error loading data:', error);
      throw error;
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }, [fetchData, hasMore, isLoading, isLoadingMore, offset, pageSize]);

  const reset = useCallback(() => {
    setData([]);
    setOffset(0);
    setHasMore(true);
    setTotal(0);
  }, []);

  // Set up Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading && !isLoadingMore) {
          loadMore();
        }
      },
      { threshold }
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
  }, [hasMore, isLoading, isLoadingMore, loadMore, threshold]);

  return {
    data,
    isLoading,
    isLoadingMore,
    hasMore,
    total,
    offset,
    observerTarget,
    loadMore,
    reset,
    setData,
  };
}
