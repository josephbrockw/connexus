/**
 * Admin API client
 */

import { api } from './apiClient';
import { API_ROUTES } from '@/config/routes';
import { Conference, ConferenceFormData } from '@/types/conference';

/**
 * Create a new conference
 */
export async function createConference(
  data: ConferenceFormData
): Promise<{ success: boolean; conference: Conference }> {
  return api.post(API_ROUTES.ADMIN.CONFERENCES.CREATE, data);
}

/**
 * Update an existing conference
 */
export async function updateConference(
  id: string,
  data: ConferenceFormData
): Promise<{ success: boolean; conference: Conference }> {
  return api.put(API_ROUTES.ADMIN.CONFERENCES.UPDATE(id), data);
}

/**
 * Delete a conference
 */
export async function deleteConference(
  id: string
): Promise<{ success: boolean; message: string }> {
  return api.delete(API_ROUTES.ADMIN.CONFERENCES.DELETE(id));
}

/**
 * Get conference by ID (admin view)
 */
export async function getConferenceAdmin(
  id: string
): Promise<Conference> {
  return api.get(API_ROUTES.ADMIN.CONFERENCES.BY_ID(id));
}
