'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { Input } from '@/components/forms/Input';
import { Textarea } from '@/components/forms/Textarea';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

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
      <Input
        name="name"
        label="Conference Name"
        required
        value={formData.name}
        onChange={(e) => handleChange('name', e.target.value)}
        error={errors.name}
        placeholder="e.g., Tech Innovation Summit 2024"
      />

      <Textarea
        name="description"
        label="Description"
        required
        value={formData.description}
        onChange={(e) => handleChange('description', e.target.value)}
        error={errors.description}
        rows={5}
        placeholder="Describe the conference..."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          name="date"
          type="date"
          label="Date"
          required
          value={formData.date}
          onChange={(e) => handleChange('date', e.target.value)}
          error={errors.date}
        />

        <Input
          name="location"
          label="Location"
          required
          value={formData.location}
          onChange={(e) => handleChange('location', e.target.value)}
          error={errors.location}
          placeholder="e.g., San Francisco, CA"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          name="maxAttendees"
          type="number"
          label="Max Attendees"
          required
          value={formData.maxAttendees}
          onChange={(e) => handleChange('maxAttendees', parseInt(e.target.value) || 0)}
          error={errors.maxAttendees}
          min="1"
        />

        <Input
          name="price"
          type="number"
          label="Price ($)"
          required
          value={formData.price}
          onChange={(e) => handleChange('price', parseFloat(e.target.value) || 0)}
          error={errors.price}
          min="0"
          step="0.01"
        />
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
            <Badge key={cat} variant="primary" size="md" className="cursor-pointer">
              {cat}
              <button
                type="button"
                onClick={() => removeCategory(cat)}
                className="hover:text-error transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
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

      <div className="flex gap-3 pt-4 border-t border-border">
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.back()}
          disabled={isSubmitting}
          fullWidth
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting}
          disabled={isSubmitting}
          fullWidth
        >
          {isSubmitting ? (isEdit ? 'Updating...' : 'Creating...') : (isEdit ? 'Update Conference' : 'Create Conference')}
        </Button>
      </div>
    </form>
  );
}
