'use client';

import { Heart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { CompactConferenceCard } from '@/components/conference/CompactConferenceCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { DashboardSection } from '@/components/ui/DashboardSection';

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

  const handleFavoriteToggle = async (conferenceId: string) => {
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
    }
  };

  return (
    <DashboardSection
      title="My Favorites"
      isEmpty={favorites.length === 0}
      emptyState={
        <EmptyState
          icon={Heart}
          title="No Favorites Yet"
          description="You haven't favorited any conferences yet"
          actionLabel="Browse Conferences"
          actionHref="/"
        />
      }
    >

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {favorites.map((favorite) => (
          <CompactConferenceCard
            key={favorite.id}
            conference={favorite.conference}
            variant="grid"
            showFavoriteButton={true}
            isFavorited={true}
            onFavoriteToggle={handleFavoriteToggle}
          />
        ))}
      </div>
    </DashboardSection>
  );
}
