export interface ConferenceFilters {
  searchQuery: string;
  categories: string[];
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  priceRange: {
    min: number;
    max: number;
  };
}

export interface Conference {
  id: string;
  name: string;
  description: string;
  date: Date;
  location: string;
  price: number;
  category: string; // JSON string
  imageUrl: string | null;
  maxAttendees: number;
  currentAttendees: number;
  isFeatured: boolean;
  [key: string]: any;
}

export function filterConferences(
  conferences: Conference[],
  filters: ConferenceFilters
): Conference[] {
  return conferences.filter((conference) => {
    // Search query filter (name and description)
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const matchesName = conference.name.toLowerCase().includes(query);
      const matchesDescription = conference.description.toLowerCase().includes(query);
      
      if (!matchesName && !matchesDescription) {
        return false;
      }
    }

    // Category filter
    if (filters.categories.length > 0) {
      const conferenceCategories = JSON.parse(conference.category) as string[];
      const hasMatchingCategory = conferenceCategories.some((cat) =>
        filters.categories.includes(cat)
      );
      
      if (!hasMatchingCategory) {
        return false;
      }
    }

    // Date range filter
    if (filters.dateRange.start || filters.dateRange.end) {
      const conferenceDate = new Date(conference.date);
      
      if (filters.dateRange.start && conferenceDate < filters.dateRange.start) {
        return false;
      }
      
      if (filters.dateRange.end && conferenceDate > filters.dateRange.end) {
        return false;
      }
    }

    // Price range filter
    if (filters.priceRange.min > 0 || filters.priceRange.max < Infinity) {
      if (
        conference.price < filters.priceRange.min ||
        conference.price > filters.priceRange.max
      ) {
        return false;
      }
    }

    return true;
  });
}

// Get unique categories from all conferences
export function getUniqueCategories(conferences: Conference[]): string[] {
  const categoriesSet = new Set<string>();
  
  conferences.forEach((conference) => {
    const categories = JSON.parse(conference.category) as string[];
    categories.forEach((cat) => categoriesSet.add(cat));
  });
  
  return Array.from(categoriesSet).sort();
}

// Get price range from all conferences
export function getPriceRange(conferences: Conference[]): { min: number; max: number } {
  if (conferences.length === 0) {
    return { min: 0, max: 1000 };
  }
  
  const prices = conferences.map((c) => c.price);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}
