'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Calendar, MapPin, Heart, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface Conference {
  id: string;
  name: string;
  description: string;
  date: Date;
  location: string;
  price: number;
  imageUrl: string | null;
  category: string;
}

interface Favorite {
  id: string;
  createdAt: Date;
  conference: Conference;
}

interface FavoriteConferencesProps {
  favorites: Favorite[];
  userId: string;
}

export function FavoriteConferences({ favorites, userId }: FavoriteConferencesProps) {
  const router = useRouter();
  const [removingId, setRemovingId] = useState<string | null>(null);

  const handleRemoveFavorite = async (conferenceId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    setRemovingId(conferenceId);

    try {
      const response = await fetch('/api/conferences/unfavorite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ conferenceId }),
      });

      if (!response.ok) {
        throw new Error('Failed to remove favorite');
      }

      router.refresh();
    } catch (error) {
      console.error('Error removing favorite:', error);
      alert('Failed to remove from favorites');
    } finally {
      setRemovingId(null);
    }
  };

  if (favorites.length === 0) {
    return (
      <div className="bg-surface rounded-xl border border-border p-8">
        <h2 className="text-2xl font-bold text-text-heading mb-4">My Favorites</h2>
        <div className="text-center py-12">
          <Heart className="w-16 h-16 text-text-secondary mx-auto mb-4 opacity-50" />
          <p className="text-text-secondary mb-4">You haven't favorited any conferences yet</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-lg hover:opacity-90 transition-all"
          >
            Browse Conferences
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-xl border border-border p-6">
      <h2 className="text-2xl font-bold text-text-heading mb-6">My Favorites</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {favorites.map((favorite) => {
          const categories = JSON.parse(favorite.conference.category) as string[];

          return (
            <Link
              key={favorite.id}
              href={`/conferences/${favorite.conference.id}`}
              className="block group relative"
            >
              <div className="p-4 bg-background rounded-lg border border-border hover:border-primary transition-all">
                {/* Remove button */}
                <button
                  onClick={(e) => handleRemoveFavorite(favorite.conference.id, e)}
                  disabled={removingId === favorite.conference.id}
                  className="absolute top-6 right-6 z-10 p-2 bg-surface rounded-full border border-border hover:bg-error/10 hover:border-error transition-all disabled:opacity-50"
                  aria-label="Remove from favorites"
                >
                  <Heart 
                    className={`w-4 h-4 ${removingId === favorite.conference.id ? 'animate-pulse' : ''}`}
                    fill="currentColor"
                  />
                </button>

                {/* Image */}
                <div className="relative h-32 w-full rounded-lg overflow-hidden mb-4 bg-surface">
                  {favorite.conference.imageUrl ? (
                    <Image
                      src={favorite.conference.imageUrl}
                      alt={favorite.conference.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full bg-primary/10">
                      <Calendar className="w-12 h-12 text-primary/30" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <h4 className="font-semibold text-text group-hover:text-primary transition-colors line-clamp-2 mb-2">
                  {favorite.conference.name}
                </h4>

                <div className="space-y-2 text-sm text-text-secondary mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(favorite.conference.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric',
                      year: 'numeric'
                    })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span className="line-clamp-1">{favorite.conference.location}</span>
                  </div>
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                  {categories.slice(0, 2).map((cat) => (
                    <span
                      key={cat}
                      className="px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
                    >
                      {cat}
                    </span>
                  ))}
                  {categories.length > 2 && (
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
                      +{categories.length - 2}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
