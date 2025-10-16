'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/forms/Input';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { validateForm, registrationValidationRules } from '@/lib/validation';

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
    const validator = registrationValidationRules[field];
    return validator ? validator(value) : undefined;
  };

  const validateFormData = (): boolean => {
    const { isValid, errors: validationErrors } = validateForm(formData, registrationValidationRules);
    setErrors(validationErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateFormData()) {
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

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Complete Registration"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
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
    </Modal>
  );
}
