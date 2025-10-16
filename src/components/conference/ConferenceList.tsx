import { db } from '@/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import { FilterableConferenceList } from '@/components/conference/FilterableConferenceList';
import { getUniqueCategories, getPriceRange } from '@/lib/filterConferences';

export async function ConferenceList() {
  const session = await getServerSession(authOptions);
  
  // Only fetch minimal data to extract metadata (categories and price range)
  const conferences = await db.conference.findMany({
    select: {
      category: true,
      price: true,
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

  // Extract metadata for filters
  const availableCategories = getUniqueCategories(conferences as any);
  const priceRange = getPriceRange(conferences as any);

  return (
    <FilterableConferenceList
      availableCategories={availableCategories}
      priceRange={priceRange}
      userId={session?.user?.id}
    />
  );
}
