'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Calendar, MapPin, Clock, Heart } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface CompactConferenceCardProps {
  conference: {
    id: string;
    name: string;
    date: Date;
    location: string;
    imageUrl: string | null;
    category: string;
  };
  variant?: 'list' | 'grid';
  showImage?: boolean;
  showCountdown?: boolean;
  showFavoriteButton?: boolean;
  isFavorited?: boolean;
  isPast?: boolean;
  onFavoriteToggle?: (conferenceId: string) => Promise<void>;
}

export function CompactConferenceCard({
  conference,
  variant = 'list',
  showImage = true,
  showCountdown = false,
  showFavoriteButton = false,
  isFavorited = false,
  isPast = false,
  onFavoriteToggle,
}: CompactConferenceCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const categories = JSON.parse(conference.category) as string[];

  const getTimeUntil = (date: Date) => {
    const now = new Date();
    const eventDate = new Date(date);
    
    now.setHours(0, 0, 0, 0);
    eventDate.setHours(0, 0, 0, 0);
    
    const diff = eventDate.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      return 'Today';
    } else if (days === 1) {
      return 'Tomorrow';
    } else {
      return `${days} days`;
    }
  };

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!onFavoriteToggle) return;

    setIsLoading(true);
    try {
      await onFavoriteToggle(conference.id);
    } finally {
      setIsLoading(false);
    }
  };

  if (variant === 'list') {
    return (
      <Link
        href={`/conferences/${conference.id}`}
        className={`block group ${isPast ? 'opacity-60 hover:opacity-100' : ''} transition-opacity`}
      >
        <div className="flex gap-4 p-4 bg-background rounded-lg border border-border hover:border-primary transition-all">
          {showImage && (
            <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-surface">
              {conference.imageUrl ? (
                <Image
                  src={conference.imageUrl}
                  alt={conference.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full bg-primary/10">
                  <Calendar className="w-8 h-8 text-primary/30" />
                </div>
              )}
            </div>
          )}

          <div className="flex-1 min-w-0">
            <h4 className={`${showImage ? 'font-semibold' : 'font-medium'} text-text group-hover:text-primary transition-colors line-clamp-1 mb-2`}>
              {conference.name}
            </h4>
            
            <div className="flex flex-wrap gap-3 text-sm text-text-secondary mb-2">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{new Date(conference.date).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric'
                })}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span className="line-clamp-1">{conference.location}</span>
              </div>
            </div>

            {showCountdown && !isPast && (
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-warning" />
                <span className="text-sm font-medium text-warning">
                  Starts in {getTimeUntil(conference.date)}
                </span>
              </div>
            )}
          </div>

          {showFavoriteButton && onFavoriteToggle && (
            <button
              onClick={handleFavoriteClick}
              disabled={isLoading}
              className="p-2 rounded-full border border-border hover:bg-error/10 hover:border-error transition-all disabled:opacity-50 self-start"
              aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart 
                className={`w-4 h-4 ${isLoading ? 'animate-pulse' : ''}`}
                fill={isFavorited ? 'currentColor' : 'none'}
              />
            </button>
          )}
        </div>
      </Link>
    );
  }

  // Grid variant (for favorites)
  return (
    <Link
      href={`/conferences/${conference.id}`}
      className="block group relative"
    >
      <div className="p-4 bg-background rounded-lg border border-border hover:border-primary transition-all">
        {showFavoriteButton && onFavoriteToggle && (
          <button
            onClick={handleFavoriteClick}
            disabled={isLoading}
            className="absolute top-6 right-6 z-10 p-2 bg-surface rounded-full border border-border hover:bg-error/10 hover:border-error transition-all disabled:opacity-50"
            aria-label="Remove from favorites"
          >
            <Heart 
              className={`w-4 h-4 ${isLoading ? 'animate-pulse' : ''}`}
              fill="currentColor"
            />
          </button>
        )}

        {/* Image */}
        <div className="relative h-32 w-full rounded-lg overflow-hidden mb-4 bg-surface">
          {conference.imageUrl ? (
            <Image
              src={conference.imageUrl}
              alt={conference.name}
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
          {conference.name}
        </h4>

        <div className="space-y-2 text-sm text-text-secondary mb-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{new Date(conference.date).toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric',
              year: 'numeric'
            })}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span className="line-clamp-1">{conference.location}</span>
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
}
