'use client';

import Image from 'next/image';
import { User as UserIcon, Mail, Calendar, Edit, X, Check } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface UserProfileProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export function UserProfile({ user }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name || '',
    email: user.email || '',
  });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleEdit = () => {
    setIsEditing(true);
    setError('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      name: user.name || '',
      email: user.email || '',
    });
    setError('');
  };

  const handleSave = async () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Name and email are required');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update profile');
      }

      setIsEditing(false);
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-surface rounded-xl border border-border p-6 sticky top-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text-heading">Profile</h2>
        {!isEditing ? (
          <button 
            onClick={handleEdit}
            className="p-2 rounded-lg hover:bg-background transition-colors"
            aria-label="Edit profile"
          >
            <Edit className="w-4 h-4 text-text-secondary" />
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              disabled={isLoading}
              className="p-2 rounded-lg hover:bg-background transition-colors disabled:opacity-50"
              aria-label="Cancel editing"
            >
              <X className="w-4 h-4 text-text-secondary" />
            </button>
            <button
              onClick={handleSave}
              disabled={isLoading}
              className="p-2 rounded-lg hover:bg-background transition-colors disabled:opacity-50"
              aria-label="Save changes"
            >
              <Check className="w-4 h-4 text-success" />
            </button>
          </div>
        )}
      </div>

      {/* Avatar */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          {user.image ? (
            <Image
              src={user.image}
              alt={user.name || 'User'}
              width={120}
              height={120}
              className="w-30 h-30 rounded-full border-4 border-primary/20"
            />
          ) : (
            <div className="w-30 h-30 rounded-full bg-primary/10 flex items-center justify-center border-4 border-primary/20">
              <UserIcon className="w-16 h-16 text-primary/50" />
            </div>
          )}
        </div>
      </div>

      {/* User Info */}
      <div className="space-y-4">
        {!isEditing ? (
          <>
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-text mb-1">
                {user.name || 'Anonymous User'}
              </h3>
              <p className="text-sm text-text-secondary">Conference Enthusiast</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-background rounded-lg">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-text-secondary mb-1">Email</p>
                  <p className="text-sm text-text break-words">
                    {user.email || 'Not provided'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-background rounded-lg">
                <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-text-secondary mb-1">Member Since</p>
                  <p className="text-sm text-text">
                    {new Date().toLocaleDateString('en-US', { 
                      month: 'long',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Edit Form */}
            <div className="space-y-4">
              {error && (
                <div className="p-3 bg-error/10 border border-error/30 rounded-lg text-sm text-error">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="name" className="block text-xs text-text-secondary mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Your name"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs text-text-secondary mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="your@email.com"
                  disabled={isLoading}
                />
              </div>
            </div>
          </>
        )}
      </div>

    </div>
  );
}
