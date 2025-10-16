/**
 * API response type definitions
 */

/**
 * Generic API response wrapper
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * Paginated API response
 */
export interface PaginatedResponse<T = any> {
  data: T[];
  pagination: {
    total: number;
    offset: number;
    limit: number;
    hasMore: boolean;
  };
}

/**
 * API error response
 */
export interface ApiError {
  error: string;
  message?: string;
  statusCode?: number;
  details?: Record<string, any>;
}

/**
 * Search/Filter API response
 */
export interface SearchResponse<T = any> extends PaginatedResponse<T> {
  conferences: T[];
}
