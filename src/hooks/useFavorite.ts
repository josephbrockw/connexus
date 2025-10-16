/**
 * Custom hook for managing favorite toggle logic
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toggleFavorite as toggleFavoriteApi } from '@/lib/api/favoriteApi';
import { ApiError } from '@/lib/api/apiClient';

export interface UseFavoriteReturn {
  /** Whether the item is favorited */
  isFavorite: boolean;
  /** Whether the operation is in progress */
  isLoading: boolean;
  /** Toggle favorite status */
  toggleFavorite: (e?: React.MouseEvent) => Promise<void>;
  /** Set favorite status directly */
  setIsFavorite: (value: boolean) => void;
}

export interface UseFavoriteOptions {
  /** Conference ID */
  conferenceId: string;
  /** Initial favorite state */
  initialFavorited?: boolean;
  /** Callback after successful toggle */
  onSuccess?: () => void;
  /** Callback on error */
  onError?: (error: ApiError | Error) => void;
  /** Whether to refresh router after toggle */
  refreshOnToggle?: boolean;
}

/**
 * Hook for managing favorite toggle state and logic
 */
export function useFavorite({
  conferenceId,
  initialFavorited = false,
  onSuccess,
  onError,
  refreshOnToggle = true,
}: UseFavoriteOptions): UseFavoriteReturn {
  const [isFavorite, setIsFavorite] = useState(initialFavorited);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const toggleFavorite = async (e?: React.MouseEvent) => {
    // Prevent event bubbling if event is provided
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    setIsLoading(true);

    try {
      await toggleFavoriteApi(conferenceId, isFavorite);
      
      // Optimistically update UI
      setIsFavorite(!isFavorite);
      
      // Refresh to update server state
      if (refreshOnToggle) {
        router.refresh();
      }
      
      // Call success callback
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      
      const errorMessage = error instanceof ApiError ? error.message : 'Failed to update favorite';
      
      // Call error callback or show alert
      if (onError) {
        onError(error as ApiError | Error);
      } else {
        alert(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isFavorite,
    isLoading,
    toggleFavorite,
    setIsFavorite,
  };
}
