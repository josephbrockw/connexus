'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Input } from '@/components/forms/Input';
import { Button } from '@/components/ui/Button';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: RegistrationFormData) => Promise<void>;
  isLoading: boolean;
  userData?: {
    name?: string | null;
    email?: string | null;
  };
}

export interface RegistrationFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
}

export function RegistrationModal({ 
  isOpen, 
  onClose, 
  onSubmit, 
  isLoading,
  userData 
}: RegistrationModalProps) {
  const [formData, setFormData] = useState<RegistrationFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationFormData, string>>>({});

  // Pre-fill form with user data when modal opens
  useEffect(() => {
    if (isOpen && userData) {
      setFormData(prev => ({
        ...prev,
        name: userData.name || '',
        email: userData.email || '',
      }));
    }
  }, [isOpen, userData]);

  const validateField = (field: keyof RegistrationFormData, value: string): string | undefined => {
    switch (field) {
      case 'name':
        if (!value.trim()) {
          return 'Name is required';
        }
        if (value.trim().length < 2) {
          return 'Name must be at least 2 characters';
        }
        break;
      
      case 'email':
        if (!value.trim()) {
          return 'Email is required';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return 'Please enter a valid email address';
        }
        break;
      
      case 'phone':
        // Optional field - only validate if provided
        if (value.trim() && !/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/.test(value.replace(/\s/g, ''))) {
          return 'Please enter a valid phone number';
        }
        break;
    }
    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof RegistrationFormData, string>> = {};

    const nameError = validateField('name', formData.name);
    if (nameError) newErrors.name = nameError;

    const emailError = validateField('email', formData.email);
    if (emailError) newErrors.email = emailError;

    const phoneError = validateField('phone', formData.phone);
    if (phoneError) newErrors.phone = phoneError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    await onSubmit(formData);
  };

  const handleChange = (field: keyof RegistrationFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleBlur = (field: keyof RegistrationFormData) => {
    // Trim whitespace
    const trimmedValue = formData[field].trim();
    if (trimmedValue !== formData[field]) {
      setFormData(prev => ({ ...prev, [field]: trimmedValue }));
    }
    
    // Validate on blur for immediate feedback
    const error = validateField(field, trimmedValue);
    if (error) {
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-surface rounded-xl border border-border max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-text-heading">Complete Registration</h2>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="p-2 hover:bg-background rounded-lg transition-colors disabled:opacity-50"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            name="name"
            label="Full Name"
            required
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            disabled={isLoading}
            error={errors.name}
            placeholder="John Doe"
          />

          <Input
            name="email"
            type="email"
            label="Email Address"
            required
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            disabled={isLoading}
            error={errors.email}
            placeholder="john@example.com"
          />

          <Input
            name="phone"
            type="tel"
            label="Phone Number"
            optional
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            disabled={isLoading}
            error={errors.phone}
            placeholder="+1 (555) 123-4567"
          />

          <Input
            name="company"
            label="Company"
            optional
            value={formData.company}
            onChange={(e) => handleChange('company', e.target.value)}
            disabled={isLoading}
            placeholder="Acme Inc."
          />

          {/* Info Text */}
          <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <p className="text-sm text-text-secondary">
              By registering, you'll receive a confirmation email with all conference details and updates.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isLoading}
              fullWidth
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isLoading}
              fullWidth
            >
              {isLoading ? 'Registering...' : 'Complete Registration'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
