/**
 * Centralized validation library for form fields
 */

import { VALIDATION } from '@/config/validation';

// Validation result type
export type ValidationResult = string | undefined;

// Re-export regex patterns for backward compatibility
export const EMAIL_REGEX = VALIDATION.EMAIL_REGEX;
export const PHONE_REGEX = VALIDATION.PHONE_REGEX;

/**
 * Validates that a field is not empty
 */
export function requiredValidator(value: string | number | null | undefined, fieldName: string): ValidationResult {
  if (value === null || value === undefined) {
    return `${fieldName} is required`;
  }
  
  if (typeof value === 'string' && !value.trim()) {
    return `${fieldName} is required`;
  }
  
  return undefined;
}

/**
 * Validates minimum length for a string
 */
export function minLengthValidator(value: string, minLength: number, fieldName: string): ValidationResult {
  if (value.trim().length < minLength) {
    return `${fieldName} must be at least ${minLength} character${minLength > 1 ? 's' : ''}`;
  }
  return undefined;
}

/**
 * Validates email format
 */
export function emailValidator(value: string, required: boolean = true): ValidationResult {
  if (!value.trim()) {
    return required ? 'Email is required' : undefined;
  }
  
  if (!EMAIL_REGEX.test(value)) {
    return 'Please enter a valid email address';
  }
  
  return undefined;
}

/**
 * Validates phone number format (optional field)
 */
export function phoneValidator(value: string, required: boolean = false): ValidationResult {
  if (!value.trim()) {
    return required ? 'Phone number is required' : undefined;
  }
  
  // Remove spaces for validation
  const cleanedPhone = value.replace(/\s/g, '');
  
  if (!PHONE_REGEX.test(cleanedPhone)) {
    return 'Please enter a valid phone number';
  }
  
  return undefined;
}

/**
 * Validates that a number is within a range
 */
export function numberRangeValidator(
  value: number, 
  min: number | null, 
  max: number | null, 
  fieldName: string
): ValidationResult {
  if (min !== null && value < min) {
    return `${fieldName} must be at least ${min}`;
  }
  
  if (max !== null && value > max) {
    return `${fieldName} must be at most ${max}`;
  }
  
  return undefined;
}

/**
 * Validates that an array is not empty
 */
export function arrayNotEmptyValidator(value: unknown[], fieldName: string): ValidationResult {
  if (value.length === 0) {
    return `At least one ${fieldName.toLowerCase()} is required`;
  }
  return undefined;
}

/**
 * Generic form validator that validates multiple fields
 */
export function validateForm<T extends Record<string, unknown>>(
  data: T,
  validationRules: Partial<Record<keyof T, (value: T[keyof T]) => ValidationResult>>
): { isValid: boolean; errors: Partial<Record<keyof T, string>> } {
  const errors: Partial<Record<keyof T, string>> = {};
  
  for (const field in validationRules) {
    const validator = validationRules[field];
    if (validator) {
      const error = validator(data[field]);
      if (error) {
        errors[field] = error;
      }
    }
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validation rules for registration form
 */
export const registrationValidationRules: Record<string, (value: string) => ValidationResult> = {
  name: (value: string) => 
    requiredValidator(value, 'Name') || minLengthValidator(value, VALIDATION.MIN_NAME_LENGTH, 'Name'),
  
  email: (value: string) => 
    emailValidator(value, true),
  
  phone: (value: string) => 
    phoneValidator(value, false),
  
  company: () => 
    undefined, // Optional field, no validation needed
};

/**
 * Validation rules for conference form
 */
export const conferenceValidationRules: Record<string, (value: unknown) => ValidationResult> = {
  name: (value: unknown) => 
    requiredValidator(value as string, 'Conference name'),
  
  description: (value: unknown) => 
    requiredValidator(value as string, 'Description'),
  
  date: (value: unknown) => 
    requiredValidator(value as string, 'Date'),
  
  location: (value: unknown) => 
    requiredValidator(value as string, 'Location'),
  
  maxAttendees: (value: unknown) => 
    numberRangeValidator(value as number, VALIDATION.MIN_ATTENDEES, null, 'Max attendees'),
  
  price: (value: unknown) => 
    numberRangeValidator(value as number, VALIDATION.MIN_PRICE, null, 'Price'),
  
  category: (value: unknown) => 
    arrayNotEmptyValidator(value as unknown[], 'Category'),
};
