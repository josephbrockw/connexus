import { ConferenceList } from '@/components/conference/ConferenceList';
import { Suspense } from 'react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import { redirect } from 'next/navigation';

export default async function Home() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/signin');
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-primary mb-2">Upcoming Conferences</h1>
        <p className="text-lg text-text-secondary">
          Discover and register for the best tech conferences around the world
        </p>
      </div>

      <Suspense fallback={
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-96 rounded-xl bg-surface animate-pulse" />
          ))}
        </div>
      }>
        <ConferenceList />
      </Suspense>
    </div>
  );
}
