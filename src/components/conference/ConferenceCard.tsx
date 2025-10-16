'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Heart } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { ConferenceMetadata } from '@/components/conference/ConferenceMetadata';
import { API_ROUTES, APP_ROUTES } from '@/config/routes';

interface ConferenceCardProps {
  conference: {
    id: string;
    name: string;
    description: string;
    date: Date;
    location: string;
    price: number;
    category: string;
    imageUrl: string | null;
    maxAttendees: number;
    currentAttendees: number;
    isFeatured: boolean;
  };
  isFavorited?: boolean;
  userId?: string;
}

export function ConferenceCard({ conference, isFavorited = false, userId }: ConferenceCardProps) {
  const [isFavorite, setIsFavorite] = useState(isFavorited);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!userId) {
      // Redirect to sign in if not authenticated
      router.push(APP_ROUTES.AUTH.SIGNIN);
      return;
    }

    setIsLoading(true);

    try {
      const endpoint = isFavorite ? API_ROUTES.CONFERENCES.UNFAVORITE : API_ROUTES.CONFERENCES.FAVORITE;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ conferenceId: conference.id }),
      });

      if (!response.ok) {
        throw new Error('Failed to update favorite');
      }

      setIsFavorite(!isFavorite);
      router.refresh();
    } catch (error) {
      console.error('Error updating favorite:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const categories = JSON.parse(conference.category) as string[];
  const spotsLeft = conference.maxAttendees - conference.currentAttendees;
  const percentFull = (conference.currentAttendees / conference.maxAttendees) * 100;

  return (
    <Link href={APP_ROUTES.CONFERENCES.DETAIL(conference.id)} className="block cursor-pointer h-full">
      <div className="group relative overflow-hidden rounded-xl border border-border bg-surface hover:shadow-lg transition-all duration-300 h-full flex flex-col">
        {/* Featured Badge */}
        {conference.isFeatured && (
          <div className="absolute top-4 left-4 z-10">
            <Badge variant="accent" size="sm">Featured</Badge>
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          disabled={isLoading}
          className="absolute top-4 right-4 z-10 p-2 bg-surface/90 backdrop-blur-sm rounded-full border border-border hover:bg-surface hover:scale-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isFavorite ? 'fill-secondary text-secondary' : 'text-text-secondary'
            }`}
          />
        </button>

        {/* Image */}
        <div className="relative h-48 w-full overflow-hidden bg-surface">
          {conference.imageUrl ? (
            <Image
              src={conference.imageUrl}
              alt={conference.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="flex items-center justify-center h-full bg-primary/10">
              <Calendar className="w-16 h-16 text-primary/30" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors line-clamp-1">
            {conference.name}
          </h3>
          
          <p className="text-sm text-text-secondary mb-4 line-clamp-2 min-h-[2.5rem]">
            {conference.description}
          </p>

          <div className="mb-4">
            <ConferenceMetadata
              date={conference.date}
              location={conference.location}
              attendees={{ current: conference.currentAttendees, max: conference.maxAttendees }}
              variant="detailed"
            />
            {spotsLeft <= 10 && spotsLeft > 0 && (
              <p className="text-sm text-warning font-semibold mt-2">
                Only {spotsLeft} spots left!
              </p>
            )}
            {spotsLeft === 0 && (
              <p className="text-sm text-error font-semibold mt-2">
                Sold Out
              </p>
            )}
          </div>

          {/* Attendance Progress Bar */}
          <div className="mb-4">
            <div className="w-full bg-border rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full transition-all ${
                  percentFull >= 90 ? 'bg-error' : 
                  percentFull >= 70 ? 'bg-warning' : 
                  'bg-success'
                }`}
                style={{ width: `${percentFull}%` }}
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-4 min-h-[2rem]">
            {categories.slice(0, 3).map((cat) => (
              <Badge key={cat} variant="primary" size="sm">{cat}</Badge>
            ))}
            {categories.length > 3 && (
              <Badge variant="primary" size="sm">+{categories.length - 3}</Badge>
            )}
          </div>

          {/* Price */}
          <div className="pt-4 border-t border-border mt-auto">
            <ConferenceMetadata price={conference.price} />
          </div>
        </div>
      </div>
    </Link>
  );
}
