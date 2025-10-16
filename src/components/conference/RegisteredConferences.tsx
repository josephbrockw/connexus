'use client';

import { Calendar } from 'lucide-react';
import { CompactConferenceCard } from '@/components/conference/CompactConferenceCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { DashboardSection } from '@/components/ui/DashboardSection';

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
  const upcomingConferences = registrations.filter(
    (reg) => new Date(reg.conference.date) > new Date()
  );

  const pastConferences = registrations.filter(
    (reg) => new Date(reg.conference.date) <= new Date()
  );

  return (
    <DashboardSection 
      title="My Registered Conferences"
      isEmpty={registrations.length === 0}
      emptyState={
        <EmptyState
          icon={Calendar}
          title="No Registrations Yet"
          description="You haven't registered for any conferences yet"
          actionLabel="Browse Conferences"
          actionHref="/"
        />
      }
    >

      {/* Upcoming Conferences */}
      {upcomingConferences.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-text mb-4">Upcoming Events</h3>
          <div className="space-y-4">
            {upcomingConferences.map((registration) => (
              <CompactConferenceCard
                key={registration.id}
                conference={registration.conference}
                variant="list"
                showImage={true}
                showCountdown={true}
              />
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
              <CompactConferenceCard
                key={registration.id}
                conference={registration.conference}
                variant="list"
                showImage={false}
                isPast={true}
              />
            ))}
          </div>
        </div>
      )}
    </DashboardSection>
  );
}
