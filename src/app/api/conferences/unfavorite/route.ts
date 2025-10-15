import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import { db } from '@/db';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { conferenceId } = await request.json();

    if (!conferenceId) {
      return NextResponse.json(
        { error: 'Conference ID is required' },
        { status: 400 }
      );
    }

    // Check if favorite exists
    const existingFavorite = await db.favorite.findUnique({
      where: {
        userId_conferenceId: {
          userId: session.user.id,
          conferenceId,
        },
      },
    });

    if (!existingFavorite) {
      return NextResponse.json(
        { error: 'Favorite not found' },
        { status: 400 }
      );
    }

    // Delete favorite
    await db.favorite.delete({
      where: {
        userId_conferenceId: {
          userId: session.user.id,
          conferenceId,
        },
      },
    });

    return NextResponse.json(
      { message: 'Conference removed from favorites' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Unfavorite error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
