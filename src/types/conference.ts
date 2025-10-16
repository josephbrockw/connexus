/**
 * Conference-related type definitions
 */

/**
 * Core Conference type matching Prisma schema
 */
export interface Conference {
  id: string;
  name: string;
  description: string;
  date: Date;
  location: string;
  price: number;
  category: string; // JSON string of categories array
  imageUrl: string | null;
  maxAttendees: number;
  currentAttendees: number;
  isFeatured: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Conference with parsed categories (for display)
 */
export interface ConferenceWithParsedCategories extends Omit<Conference, 'category'> {
  categories: string[];
}

/**
 * Conference with related data (speakers, registrations, etc.)
 */
export interface ConferenceWithRelations extends Conference {
  speakers?: Speaker[];
  registrations?: Registration[];
  favorites?: Favorite[];
  _count?: {
    registrations: number;
  };
}

/**
 * Conference form data (for creating/editing)
 */
export interface ConferenceFormData extends Record<string, unknown> {
  id?: string;
  name: string;
  description: string;
  date: string;
  location: string;
  maxAttendees: number;
  price: number;
  category: string[];
  isFeatured: boolean;
}

/**
 * Conference filters for search/filtering
 */
export interface ConferenceFilters {
  searchQuery: string;
  categories: string[];
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  priceRange: {
    min: number;
    max: number;
  };
}

/**
 * Speaker type
 */
export interface Speaker {
  id: string;
  name: string;
  title: string;
  bio?: string;
  imageUrl?: string | null;
  conferenceId: string;
}

/**
 * Registration type
 */
export interface Registration {
  id: string;
  userId: string;
  conferenceId: string;
  registeredAt: Date;
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  conference?: Conference;
}

/**
 * Favorite type
 */
export interface Favorite {
  id: string;
  userId: string;
  conferenceId: string;
  createdAt: Date;
  conference?: Conference;
}

/**
 * Conference metadata for display components
 */
export interface ConferenceMetadata {
  date?: Date | string;
  location?: string;
  attendees?: {
    current: number;
    max: number;
  };
  price?: number;
  variant?: 'compact' | 'default' | 'detailed';
  className?: string;
}
