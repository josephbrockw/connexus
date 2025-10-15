'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Calendar, MapPin, Clock, ExternalLink } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Conference {
  id: string;
  name: string;
  description: string;
  date: Date;
  location: string;
  imageUrl: string | null;
  category: string;
}

interface Registration {
  id: string;
  registeredAt: Date;
  conference: Conference;
}

interface RegisteredConferencesProps {
  registrations: Registration[];
  userId: string;
}

export function RegisteredConferences({ registrations, userId }: RegisteredConferencesProps) {
  const router = useRouter();

  const upcomingConferences = registrations.filter(
    (reg) => new Date(reg.conference.date) > new Date()
  );

  const pastConferences = registrations.filter(
    (reg) => new Date(reg.conference.date) <= new Date()
  );

  const getTimeUntil = (date: Date) => {
    const now = new Date();
    const eventDate = new Date(date);
    const diff = eventDate.getTime() - now.getTime();
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) {
      return `${days} day${days !== 1 ? 's' : ''} ${hours}h`;
    } else if (hours > 0) {
      return `${hours} hour${hours !== 1 ? 's' : ''}`;
    } else {
      return 'Soon!';
    }
  };

  if (registrations.length === 0) {
    return (
      <div className="bg-surface rounded-xl border border-border p-8">
        <h2 className="text-2xl font-bold text-text-heading mb-4">My Registered Conferences</h2>
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-text-secondary mx-auto mb-4 opacity-50" />
          <p className="text-text-secondary mb-4">You haven't registered for any conferences yet</p>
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
      <h2 className="text-2xl font-bold text-text-heading mb-6">My Registered Conferences</h2>

      {/* Upcoming Conferences */}
      {upcomingConferences.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-text mb-4">Upcoming Events</h3>
          <div className="space-y-4">
            {upcomingConferences.map((registration) => (
              <Link
                key={registration.id}
                href={`/conferences/${registration.conference.id}`}
                className="block group"
              >
                <div className="flex gap-4 p-4 bg-background rounded-lg border border-border hover:border-primary transition-all">
                  {/* Image */}
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-surface">
                    {registration.conference.imageUrl ? (
                      <Image
                        src={registration.conference.imageUrl}
                        alt={registration.conference.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full bg-primary/10">
                        <Calendar className="w-8 h-8 text-primary/30" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-text group-hover:text-primary transition-colors line-clamp-1 mb-2">
                      {registration.conference.name}
                    </h4>
                    
                    <div className="flex flex-wrap gap-3 text-sm text-text-secondary mb-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(registration.conference.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span className="line-clamp-1">{registration.conference.location}</span>
                      </div>
                    </div>

                    {/* Countdown */}
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-warning" />
                      <span className="text-sm font-medium text-warning">
                        Starts in {getTimeUntil(registration.conference.date)}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Past Conferences */}
      {pastConferences.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-text mb-4">Past Events</h3>
          <div className="space-y-3">
            {pastConferences.map((registration) => (
              <Link
                key={registration.id}
                href={`/conferences/${registration.conference.id}`}
                className="block opacity-60 hover:opacity-100 transition-opacity"
              >
                <div className="flex gap-4 p-3 bg-background rounded-lg border border-border">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-text line-clamp-1 mb-1">
                      {registration.conference.name}
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(registration.conference.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
