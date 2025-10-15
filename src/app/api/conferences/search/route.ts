import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import { db } from '@/db';
import { filterConferences, ConferenceFilters } from '@/lib/filterConferences';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;

    // Parse filter parameters
    const searchQuery = searchParams.get('search') || '';
    const categories = searchParams.get('categories')
      ? searchParams.get('categories')!.split(',').filter(Boolean)
      : [];
    const startDate = searchParams.get('startDate')
      ? new Date(searchParams.get('startDate')!)
      : null;
    const endDate = searchParams.get('endDate')
      ? new Date(searchParams.get('endDate')!)
      : null;
    const minPrice = searchParams.get('minPrice')
      ? Number(searchParams.get('minPrice'))
      : 0;
    const maxPrice = searchParams.get('maxPrice')
      ? Number(searchParams.get('maxPrice'))
      : Infinity;

    // Pagination parameters (for future infinite scroll)
    const limit = searchParams.get('limit') ? Number(searchParams.get('limit')) : 50;
    const offset = searchParams.get('offset') ? Number(searchParams.get('offset')) : 0;

    // Fetch all conferences from database
    const allConferences = await db.conference.findMany({
      orderBy: [
        { isFeatured: 'desc' },
        { date: 'asc' }
      ],
      include: {
        speakers: true,
        favorites: {
          where: {
            userId: session.user.id,
          },
        },
      },
    });

    // Apply filters
    const filters: ConferenceFilters = {
      searchQuery,
      categories,
      dateRange: { start: startDate, end: endDate },
      priceRange: { min: minPrice, max: maxPrice },
    };

    const filteredConferences = filterConferences(allConferences as any, filters);

    // Apply pagination
    const total = filteredConferences.length;
    const paginatedConferences = filteredConferences.slice(offset, offset + limit);

    return NextResponse.json({
      conferences: paginatedConferences,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
