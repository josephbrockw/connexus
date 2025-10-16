'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, X } from 'lucide-react';

interface Conference {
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

interface ConferenceFormProps {
  conference?: Conference;
  isEdit?: boolean;
}

export function ConferenceForm({ conference, isEdit = false }: ConferenceFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [formData, setFormData] = useState<Conference>({
    name: conference?.name || '',
    description: conference?.description || '',
    date: conference?.date ? new Date(conference.date).toISOString().split('T')[0] : '',
    location: conference?.location || '',
    maxAttendees: conference?.maxAttendees || 100,
    price: conference?.price || 0,
    category: conference?.category || [],
    isFeatured: conference?.isFeatured || false,
  });

  const [categoryInput, setCategoryInput] = useState('');

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Conference name is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (formData.maxAttendees < 1) {
      newErrors.maxAttendees = 'Max attendees must be at least 1';
    }

    if (formData.price < 0) {
      newErrors.price = 'Price cannot be negative';
    }

    if (formData.category.length === 0) {
      newErrors.category = 'At least one category is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const url = isEdit 
        ? `/api/admin/conferences/${conference?.id}`
        : '/api/admin/conferences';
      
      const method = isEdit ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to save conference');
      }

      router.push('/admin');
      router.refresh();
    } catch (error) {
      console.error('Submit error:', error);
      alert(error instanceof Error ? error.message : 'Failed to save conference');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof Conference, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const addCategory = () => {
    const trimmed = categoryInput.trim();
    if (trimmed && !formData.category.includes(trimmed)) {
      handleChange('category', [...formData.category, trimmed]);
      setCategoryInput('');
      if (errors.category) {
        setErrors(prev => ({ ...prev, category: '' }));
      }
    }
  };

  const removeCategory = (cat: string) => {
    handleChange('category', formData.category.filter(c => c !== cat));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
          Conference Name <span className="text-error">*</span>
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className={`w-full px-4 py-2 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
            errors.name ? 'border-error' : 'border-border'
          }`}
          placeholder="e.g., Tech Innovation Summit 2024"
        />
        {errors.name && <p className="mt-1 text-sm text-error">{errors.name}</p>}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-text mb-2">
          Description <span className="text-error">*</span>
        </label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={5}
          className={`w-full px-4 py-2 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none ${
            errors.description ? 'border-error' : 'border-border'
          }`}
          placeholder="Describe the conference..."
        />
        {errors.description && <p className="mt-1 text-sm text-error">{errors.description}</p>}
      </div>

      {/* Date and Location */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-text mb-2">
            Date <span className="text-error">*</span>
          </label>
          <input
            type="date"
            id="date"
            value={formData.date}
            onChange={(e) => handleChange('date', e.target.value)}
            className={`w-full px-4 py-2 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
              errors.date ? 'border-error' : 'border-border'
            }`}
          />
          {errors.date && <p className="mt-1 text-sm text-error">{errors.date}</p>}
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-text mb-2">
            Location <span className="text-error">*</span>
          </label>
          <input
            type="text"
            id="location"
            value={formData.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className={`w-full px-4 py-2 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
              errors.location ? 'border-error' : 'border-border'
            }`}
            placeholder="e.g., San Francisco, CA"
          />
          {errors.location && <p className="mt-1 text-sm text-error">{errors.location}</p>}
        </div>
      </div>

      {/* Max Attendees and Price */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="maxAttendees" className="block text-sm font-medium text-text mb-2">
            Max Attendees <span className="text-error">*</span>
          </label>
          <input
            type="number"
            id="maxAttendees"
            value={formData.maxAttendees}
            onChange={(e) => handleChange('maxAttendees', parseInt(e.target.value) || 0)}
            min="1"
            className={`w-full px-4 py-2 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
              errors.maxAttendees ? 'border-error' : 'border-border'
            }`}
          />
          {errors.maxAttendees && <p className="mt-1 text-sm text-error">{errors.maxAttendees}</p>}
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-medium text-text mb-2">
            Price ($) <span className="text-error">*</span>
          </label>
          <input
            type="number"
            id="price"
            value={formData.price}
            onChange={(e) => handleChange('price', parseFloat(e.target.value) || 0)}
            min="0"
            step="0.01"
            className={`w-full px-4 py-2 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
              errors.price ? 'border-error' : 'border-border'
            }`}
          />
          {errors.price && <p className="mt-1 text-sm text-error">{errors.price}</p>}
        </div>
      </div>

      {/* Categories */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-text mb-2">
          Categories <span className="text-error">*</span>
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            id="category"
            value={categoryInput}
            onChange={(e) => setCategoryInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCategory())}
            className={`flex-1 px-4 py-2 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
              errors.category ? 'border-error' : 'border-border'
            }`}
            placeholder="Add a category..."
          />
          <button
            type="button"
            onClick={addCategory}
            className="px-4 py-2 bg-primary text-white font-medium rounded-lg hover:opacity-90 transition-opacity"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.category.map((cat) => (
            <span
              key={cat}
              className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
            >
              {cat}
              <button
                type="button"
                onClick={() => removeCategory(cat)}
                className="hover:text-error transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        {errors.category && <p className="mt-1 text-sm text-error">{errors.category}</p>}
      </div>

      {/* Featured */}
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="isFeatured"
          checked={formData.isFeatured}
          onChange={(e) => handleChange('isFeatured', e.target.checked)}
          className="w-5 h-5 rounded border-border text-primary focus:ring-2 focus:ring-primary"
        />
        <label htmlFor="isFeatured" className="text-sm font-medium text-text">
          Mark as Featured Conference
        </label>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-border">
        <button
          type="button"
          onClick={() => router.back()}
          disabled={isSubmitting}
          className="flex-1 px-6 py-3 bg-surface border border-border text-text font-medium rounded-lg hover:bg-background transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{isEdit ? 'Updating...' : 'Creating...'}</span>
            </>
          ) : (
            <span>{isEdit ? 'Update Conference' : 'Create Conference'}</span>
          )}
        </button>
      </div>
    </form>
  );
}
