'use client';

import Image from 'next/image';
import { User as UserIcon, Mail, Calendar, Edit } from 'lucide-react';

interface UserProfileProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export function UserProfile({ user }: UserProfileProps) {
  return (
    <div className="bg-surface rounded-xl border border-border p-6 sticky top-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text-heading">Profile</h2>
        <button className="p-2 rounded-lg hover:bg-background transition-colors">
          <Edit className="w-4 h-4 text-text-secondary" />
        </button>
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
      </div>

      {/* Actions */}
      <div className="mt-6 pt-6 border-t border-border">
        <button className="w-full px-4 py-2 bg-background border border-border text-text font-medium rounded-lg hover:bg-surface transition-colors">
          Edit Profile
        </button>
      </div>
    </div>
  );
}
