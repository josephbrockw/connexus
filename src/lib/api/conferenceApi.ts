/**
 * Conference API client
 */

import { api } from './apiClient';
import { API_ROUTES } from '@/config/routes';
import { Conference, ConferenceFilters, Registration } from '@/types/conference';
import { RegistrationFormData } from '@/types/user';
import { SearchResponse } from '@/types/api';

/**
 * Search/filter conferences with pagination
 */
export async function searchConferences(
  filters: Partial<ConferenceFilters> & { limit?: number; offset?: number }
): Promise<SearchResponse<Conference>> {
  const params: Record<string, string> = {};

  if (filters.searchQuery) {
    params.searchQuery = filters.searchQuery;
  }

  if (filters.categories && filters.categories.length > 0) {
    params.categories = filters.categories.join(',');
  }

  if (filters.dateRange?.start) {
    params.startDate = filters.dateRange.start.toISOString();
  }

  if (filters.dateRange?.end) {
    params.endDate = filters.dateRange.end.toISOString();
  }

  if (filters.priceRange?.min && filters.priceRange.min > 0) {
    params.minPrice = filters.priceRange.min.toString();
  }

  if (filters.priceRange?.max && filters.priceRange.max < Infinity) {
    params.maxPrice = filters.priceRange.max.toString();
  }

  if (filters.limit) {
    params.limit = filters.limit.toString();
  }

  if (filters.offset !== undefined) {
    params.offset = filters.offset.toString();
  }

  return api.get<SearchResponse<Conference>>(API_ROUTES.CONFERENCES.SEARCH, { params });
}

/**
 * Register for a conference
 */
export async function registerForConference(
  conferenceId: string,
  formData: RegistrationFormData
): Promise<{ success: boolean; registration: Registration }> {
  return api.post(API_ROUTES.CONFERENCES.REGISTER, {
    conferenceId,
    ...formData,
  });
}

/**
 * Unregister from a conference
 */
export async function unregisterFromConference(
  conferenceId: string
): Promise<{ success: boolean; message: string }> {
  return api.post(API_ROUTES.CONFERENCES.UNREGISTER, { conferenceId });
}

/**
 * Get conference by ID
 */
export async function getConference(
  id: string
): Promise<Conference> {
  return api.get(API_ROUTES.CONFERENCES.BY_ID(id));
}
