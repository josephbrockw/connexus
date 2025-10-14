import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin, Users, DollarSign } from 'lucide-react';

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
}

export function ConferenceCard({ conference }: ConferenceCardProps) {
  const categories = JSON.parse(conference.category) as string[];
  const spotsLeft = conference.maxAttendees - conference.currentAttendees;
  const percentFull = (conference.currentAttendees / conference.maxAttendees) * 100;

  return (
    <Link href={`/conferences/${conference.id}`} className="block cursor-pointer">
      <div className="group relative overflow-hidden rounded-xl border border-border bg-surface hover:shadow-lg transition-all duration-300">
        {/* Featured Badge */}
        {conference.isFeatured && (
          <div className="absolute top-4 left-4 z-10 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">
            Featured
          </div>
        )}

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
        <div className="p-5">
          <h3 className="text-xl font-bold text-secondary mb-2 group-hover:text-primary transition-colors line-clamp-1">
            {conference.name}
          </h3>
          
          <p className="text-sm text-text-secondary mb-4 line-clamp-2">
            {conference.description}
          </p>

          {/* Info Grid */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Calendar className="w-4 h-4 text-primary" />
              <span>{new Date(conference.date).toLocaleDateString('en-US', { 
                weekday: 'short',
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
              })}</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{conference.location}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Users className="w-4 h-4 text-primary" />
              <span>
                {conference.currentAttendees} / {conference.maxAttendees} attendees
                {spotsLeft <= 10 && spotsLeft > 0 && (
                  <span className="ml-2 text-warning font-semibold">
                    ({spotsLeft} spots left!)
                  </span>
                )}
                {spotsLeft === 0 && (
                  <span className="ml-2 text-error font-semibold">
                    (Sold Out)
                  </span>
                )}
              </span>
            </div>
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
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.slice(0, 3).map((cat) => (
              <span
                key={cat}
                className="px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
              >
                {cat}
              </span>
            ))}
            {categories.length > 3 && (
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
                +{categories.length - 3}
              </span>
            )}
          </div>

          {/* Price & CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="flex items-center gap-1">
              <DollarSign className="w-5 h-5 text-success" />
              <span className="text-2xl font-bold text-text">
                {conference.price === 0 ? 'Free' : conference.price.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
