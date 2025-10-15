import { db } from '@/db';
import { ConferenceCard } from './ConferenceCard';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';

export async function ConferenceList() {
  const session = await getServerSession(authOptions);
  
  const conferences = await db.conference.findMany({
    orderBy: [
      { isFeatured: 'desc' },
      { date: 'asc' }
    ],
    include: {
      speakers: true,
      ...(session?.user?.id && {
        favorites: {
          where: {
            userId: session.user.id,
          },
        },
      }),
    },
  });

  if (conferences.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold text-text mb-2">No Conferences Yet</h2>
          <p className="text-text-secondary">
            Check back soon for upcoming tech conferences and events!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {conferences.map((conference) => {
        const isFavorited = 'favorites' in conference && Array.isArray(conference.favorites) && conference.favorites.length > 0;
        
        return (
          <ConferenceCard 
            key={conference.id} 
            conference={conference}
            isFavorited={isFavorited}
            userId={session?.user?.id}
          />
        );
      })}
    </div>
  );
}
