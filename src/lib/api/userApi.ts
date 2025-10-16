/**
 * User API client
 */

import { api } from './apiClient';
import { API_ROUTES } from '@/config/routes';
import { UserProfile } from '@/types/user';

/**
 * Update user profile
 */
export async function updateUserProfile(
  data: { name: string; email: string }
): Promise<{ success: boolean; user: UserProfile }> {
  return api.patch(API_ROUTES.USER.PROFILE, data);
}

/**
 * Get user profile
 */
export async function getUserProfile(): Promise<UserProfile> {
  return api.get(API_ROUTES.USER.PROFILE);
}
