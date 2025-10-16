/**
 * User-related type definitions
 */

/**
 * User type (from NextAuth session)
 */
export interface User {
  id: string;
  name?: string | null;
  email?: string | null;
  emailVerified?: Date | null;
  image?: string | null;
  isAdmin?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * User profile data
 */
export interface UserProfile {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Registration form data
 */
export interface RegistrationFormData extends Record<string, string> {
  name: string;
  email: string;
  phone: string;
  company: string;
}

/**
 * User session data (extends NextAuth Session)
 */
export interface SessionUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  isAdmin?: boolean;
}
