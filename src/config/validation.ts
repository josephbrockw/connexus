/**
 * Validation configuration constants
 */

export const VALIDATION = {
  /** Minimum name length */
  MIN_NAME_LENGTH: 2,
  
  /** Maximum name length */
  MAX_NAME_LENGTH: 100,
  
  /** Minimum description length */
  MIN_DESCRIPTION_LENGTH: 10,
  
  /** Maximum description length */
  MAX_DESCRIPTION_LENGTH: 5000,
  
  /** Email regex pattern */
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  
  /** Phone regex pattern (international format support) */
  PHONE_REGEX: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
  
  /** Minimum attendees for a conference */
  MIN_ATTENDEES: 1,
  
  /** Maximum attendees for a conference */
  MAX_ATTENDEES: 100000,
  
  /** Minimum price (free) */
  MIN_PRICE: 0,
  
  /** Maximum price */
  MAX_PRICE: 999999,
} as const;
