import { Calendar, MapPin, Users, DollarSign } from 'lucide-react';

export interface ConferenceMetadataProps {
  date?: Date | string;
  location?: string;
  attendees?: {
    current: number;
    max: number;
  };
  price?: number;
  variant?: 'compact' | 'default' | 'detailed';
  className?: string;
}

export function ConferenceMetadata({
  date,
  location,
  attendees,
  price,
  variant = 'default',
  className = '',
}: ConferenceMetadataProps) {
  const iconSize = variant === 'compact' ? 'w-4 h-4' : 'w-5 h-5';
  const textSize = variant === 'compact' ? 'text-sm' : 'text-base';
  const spacing = variant === 'compact' ? 'gap-3' : 'gap-4';

  const formatDate = (dateValue: Date | string) => {
    const d = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
    
    if (variant === 'detailed') {
      return d.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    }
    
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: variant === 'compact' ? undefined : 'numeric',
    });
  };

  return (
    <div className={`flex flex-wrap ${spacing} text-text-secondary ${className}`}>
      {date && (
        <div className={`flex items-center gap-2 ${textSize}`}>
          <Calendar className={`${iconSize} text-primary`} />
          <span>{formatDate(date)}</span>
        </div>
      )}

      {location && (
        <div className={`flex items-center gap-2 ${textSize}`}>
          <MapPin className={`${iconSize} text-primary`} />
          <span>{location}</span>
        </div>
      )}

      {attendees && (
        <div className={`flex items-center gap-2 ${textSize}`}>
          <Users className={`${iconSize} text-primary`} />
          <span>
            {attendees.current} / {attendees.max}
          </span>
        </div>
      )}

      {price !== undefined && (
        <div className={`flex items-center gap-2 ${textSize} font-semibold text-accent`}>
          <DollarSign className={`${iconSize}`} />
          <span>{price === 0 ? 'Free' : `$${price.toFixed(2)}`}</span>
        </div>
      )}
    </div>
  );
}
