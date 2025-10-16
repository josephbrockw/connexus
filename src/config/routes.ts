/**
 * Application and API route configuration
 */

export const API_ROUTES = {
  /** Authentication routes */
  AUTH: {
    SIGNIN: '/api/auth/signin',
    SIGNOUT: '/api/auth/signout',
    CALLBACK: '/api/auth/callback',
  },
  
  /** Conference API routes */
  CONFERENCES: {
    BASE: '/api/conferences',
    SEARCH: '/api/conferences/search',
    REGISTER: '/api/conferences/register',
    UNREGISTER: '/api/conferences/unregister',
    FAVORITE: '/api/conferences/favorite',
    UNFAVORITE: '/api/conferences/unfavorite',
    BY_ID: (id: string) => `/api/conferences/${id}`,
  },
  
  /** Admin API routes */
  ADMIN: {
    CONFERENCES: {
      BASE: '/api/admin/conferences',
      BY_ID: (id: string) => `/api/admin/conferences/${id}`,
      CREATE: '/api/admin/conferences',
      UPDATE: (id: string) => `/api/admin/conferences/${id}`,
      DELETE: (id: string) => `/api/admin/conferences/${id}`,
    },
  },
  
  /** User API routes */
  USER: {
    PROFILE: '/api/user/profile',
  },
} as const;

export const APP_ROUTES = {
  /** Public routes */
  HOME: '/',
  
  /** Authentication routes */
  AUTH: {
    SIGNIN: '/auth/signin',
    SIGNOUT: '/auth/signout',
  },
  
  /** Conference routes */
  CONFERENCES: {
    LIST: '/conferences',
    DETAIL: (id: string) => `/conferences/${id}`,
  },
  
  /** User dashboard routes */
  DASHBOARD: '/dashboard',
  
  /** Admin routes */
  ADMIN: {
    HOME: '/admin',
    CONFERENCES: {
      NEW: '/admin/conferences/new',
      EDIT: (id: string) => `/admin/conferences/${id}/edit`,
    },
  },
} as const;

/**
 * External URLs
 */
export const EXTERNAL_URLS = {
  APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001',
} as const;
