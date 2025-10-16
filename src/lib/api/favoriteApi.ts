/**
 * Favorite API client
 */

import { api } from './apiClient';
import { API_ROUTES } from '@/config/routes';
import { Favorite } from '@/types/conference';

/**
 * Add a conference to favorites
 */
export async function addFavorite(
  conferenceId: string
): Promise<{ success: boolean; favorite: Favorite }> {
  return api.post(API_ROUTES.CONFERENCES.FAVORITE, { conferenceId });
}

/**
 * Remove a conference from favorites
 */
export async function removeFavorite(
  conferenceId: string
): Promise<{ success: boolean; message: string }> {
  return api.post(API_ROUTES.CONFERENCES.UNFAVORITE, { conferenceId });
}

/**
 * Toggle favorite status
 */
export async function toggleFavorite(
  conferenceId: string,
  isFavorite: boolean
): Promise<{ success: boolean; favorite?: Favorite; message?: string }> {
  return isFavorite 
    ? removeFavorite(conferenceId) 
    : addFavorite(conferenceId);
}
