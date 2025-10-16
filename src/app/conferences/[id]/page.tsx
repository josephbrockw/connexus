import { db } from '@/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import { redirect, notFound } from 'next/navigation';
import Image from 'next/image';
import { Calendar, MapPin, Users, DollarSign, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { RegisterButton } from '@/components/ui/RegisterButton';
import { SocialShare } from '@/components/ui/SocialShare';
import { Metadata } from 'next';

interface ConferenceDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: ConferenceDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  
  const conference = await db.conference.findUnique({
    where: { id },
  });

  if (!conference) {
    return {
      title: 'Conference Not Found',
    };
  }

  const categories = JSON.parse(conference.category) as string[];
  const description = `${new Date(conference.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} • ${conference.location} • ${categories.join(', ')}`;

  return {
    title: conference.name,
    description: conference.description,
    openGraph: {
      title: conference.name,
      description: description,
      url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/conferences/${conference.id}`,
      siteName: 'Connexus',
      images: conference.imageUrl ? [
        {
          url: conference.imageUrl,
          width: 1200,
          height: 630,
          alt: conference.name,
        }
      ] : [],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: conference.name,
      description: description,
      images: conference.imageUrl ? [conference.imageUrl] : [],
    },
  };
}

export default async function ConferenceDetailPage({ params }: ConferenceDetailPageProps) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/signin');
  }

  const { id } = await params;

  const conference = await db.conference.findUnique({
    where: { id },
    include: {
      speakers: true,
      registrations: {
        where: {
          userId: session.user.id,
        },
      },
    },
  });

  if (!conference) {
    notFound();
  }

  const categories = JSON.parse(conference.category) as string[];
  const spotsLeft = conference.maxAttendees - conference.currentAttendees;
  const percentFull = (conference.currentAttendees / conference.maxAttendees) * 100;
  const isRegistered = conference.registrations.length > 0;
  const isSoldOut = spotsLeft === 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-96 w-full overflow-hidden bg-surface">
        {conference.imageUrl ? (
          <Image
            src={conference.imageUrl}
            alt={conference.name}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-primary/20 to-accent/20">
            <Calendar className="w-32 h-32 text-primary/30" />
          </div>
        )}
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        {/* Back button */}
        <Link 
          href="/"
          className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-surface/90 backdrop-blur-sm rounded-lg border border-border hover:bg-surface transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </Link>

        {/* Featured Badge */}
        {conference.isFeatured && (
          <div className="absolute top-6 right-6 bg-accent text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            Featured Event
          </div>
        )}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 -mt-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main Card */}
          <div className="bg-surface/95 rounded-2xl border border-border shadow-xl p-8 mb-8">
            {/* Title & Categories */}
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-text-heading mb-4">
                {conference.name}
              </h1>
              
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <span
                    key={cat}
                    className="px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-border">
                <Calendar className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <div className="text-xs text-text-secondary mb-1">Date</div>
                  <div className="text-sm font-semibold text-text">
                    {new Date(conference.date).toLocaleDateString('en-US', { 
                      weekday: 'short',
                      year: 'numeric', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-border">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <div className="text-xs text-text-secondary mb-1">Location</div>
                  <div className="text-sm font-semibold text-text">{conference.location}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-border">
                <Users className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <div className="text-xs text-text-secondary mb-1">Attendees</div>
                  <div className="text-sm font-semibold text-text">
                    {conference.currentAttendees} / {conference.maxAttendees}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-background rounded-lg border border-border">
                <DollarSign className="w-6 h-6 text-success flex-shrink-0" />
                <div>
                  <div className="text-xs text-text-secondary mb-1">Price</div>
                  <div className="text-sm font-semibold text-text">
                    {conference.price === 0 ? 'Free' : `$${conference.price.toFixed(2)}`}
                  </div>
                </div>
              </div>
            </div>

            {/* Attendance Progress */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-text">Registration Status</span>
                <span className="text-sm text-text-secondary">
                  {percentFull.toFixed(0)}% Full
                </span>
              </div>
              <div className="w-full bg-border rounded-full h-3 overflow-hidden">
                <div 
                  className={`h-full transition-all ${
                    percentFull >= 90 ? 'bg-error' : 
                    percentFull >= 70 ? 'bg-warning' : 
                    'bg-success'
                  }`}
                  style={{ width: `${percentFull}%` }}
                />
              </div>
              {spotsLeft <= 10 && spotsLeft > 0 && (
                <p className="text-sm text-warning font-semibold mt-2">
                  Only {spotsLeft} spots remaining!
                </p>
              )}
              {isSoldOut && (
                <p className="text-sm text-error font-semibold mt-2">
                  This event is sold out
                </p>
              )}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-text-heading mb-4">About This Conference</h2>
              <p className="text-text leading-relaxed whitespace-pre-line">
                {conference.description}
              </p>
            </div>

            {/* Social Share */}
            <div className="mb-8 pb-8 border-b border-border">
              <SocialShare
                title={conference.name}
                url={`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/conferences/${conference.id}`}
                description={`${new Date(conference.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • ${conference.location}`}
              />
            </div>

            {/* Speakers Section */}
            {conference.speakers.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-text-heading mb-4">Featured Speakers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {conference.speakers.map((speaker) => (
                    <div 
                      key={speaker.id}
                      className="flex gap-4 p-4 bg-background rounded-lg border border-border"
                    >
                      {speaker.avatarUrl ? (
                        <Image
                          src={speaker.avatarUrl}
                          alt={speaker.name}
                          width={64}
                          height={64}
                          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Users className="w-8 h-8 text-primary/50" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-text mb-1">{speaker.name}</h3>
                        <p className="text-sm text-primary mb-2">{speaker.title} at {speaker.company}</p>
                        <p className="text-sm text-text-secondary line-clamp-2">{speaker.bio}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Registration CTA */}
            <div className="pt-6 border-t border-border">
              <RegisterButton 
                conferenceId={conference.id}
                isRegistered={isRegistered}
                isSoldOut={isSoldOut}
                userData={{
                  name: session.user.name,
                  email: session.user.email,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
