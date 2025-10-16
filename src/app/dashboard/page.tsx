import { db } from '@/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import { redirect } from 'next/navigation';
import { Calendar, Heart } from 'lucide-react';
import { RegisteredConferences } from '@/components/conference/RegisteredConferences';
import { FavoriteConferences } from '@/components/conference/FavoriteConferences';
import { UserProfile } from '@/components/dashboard/UserProfile';
import { StatCard } from '@/components/ui/StatCard';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/signin');
  }

  const [registrations, favorites, stats] = await Promise.all([
    // Get user's registered conferences
    db.registration.findMany({
      where: { userId: session.user.id },
      include: {
        conference: {
          include: {
            speakers: true,
          },
        },
      },
      orderBy: {
        conference: {
          date: 'asc',
        },
      },
    }),
    
    // Get user's favorited conferences
    db.favorite.findMany({
      where: { userId: session.user.id },
      include: {
        conference: {
          include: {
            speakers: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    }),
    
    // Get user stats
    db.user.findUnique({
      where: { id: session.user.id },
      select: {
        _count: {
          select: {
            registrations: true,
            favorites: true,
          },
        },
      },
    }),
  ]);

  const upcomingRegistrations = registrations.filter(
    (reg) => new Date(reg.conference.date) > new Date()
  );

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-text-heading mb-2">
            Welcome back, {session.user.name || 'there'}!
          </h1>
          <p className="text-text-secondary">
            Manage your conferences, favorites, and profile
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={Calendar}
            value={upcomingRegistrations.length}
            label="Upcoming Events"
            iconColor="primary"
          />
          
          <StatCard
            icon={Calendar}
            value={stats?._count.registrations || 0}
            label="Total Registered"
            iconColor="accent"
          />
          
          <StatCard
            icon={Heart}
            value={stats?._count.favorites || 0}
            label="Favorites"
            iconColor="secondary"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Conferences */}
          <div className="lg:col-span-2 space-y-8">
            {/* Registered Conferences */}
            <RegisteredConferences 
              registrations={registrations}
              userId={session.user.id}
            />

            {/* Favorite Conferences */}
            <FavoriteConferences 
              favorites={favorites}
              userId={session.user.id}
            />
          </div>

          {/* Right Column - Profile */}
          <div className="lg:col-span-1">
            <UserProfile user={session.user} />
          </div>
        </div>
      </div>
    </div>
  );
}
