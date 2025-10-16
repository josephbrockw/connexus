import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import { db } from '@/db';
import { requireAdmin } from '@/lib/admin';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Check admin status
    await requireAdmin();

    const { name, description, date, location, maxAttendees, price, category, isFeatured } = await request.json();

    // Validation
    if (!name || !description || !date || !location || !maxAttendees || price === undefined || !category?.length) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const conference = await db.conference.create({
      data: {
        name,
        description,
        date: new Date(date),
        location,
        maxAttendees,
        currentAttendees: 0,
        price,
        category: JSON.stringify(category),
        isFeatured: isFeatured || false,
      },
    });

    return NextResponse.json(
      { message: 'Conference created successfully', conference },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create conference error:', error);
    
    if (error instanceof Error && error.message.includes('Unauthorized')) {
      return NextResponse.json(
        { error: 'Unauthorized: Admin access required' },
        { status: 403 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
