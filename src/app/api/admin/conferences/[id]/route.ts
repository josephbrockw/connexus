import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import { db } from '@/db';
import { requireAdmin } from '@/lib/admin';

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function PUT(request: NextRequest, context: RouteContext) {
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

    const { id } = await context.params;
    const { name, description, date, location, maxAttendees, price, category, isFeatured } = await request.json();

    // Validation
    if (!name || !description || !date || !location || !maxAttendees || price === undefined || !category?.length) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if conference exists
    const existingConference = await db.conference.findUnique({
      where: { id },
    });

    if (!existingConference) {
      return NextResponse.json(
        { error: 'Conference not found' },
        { status: 404 }
      );
    }

    const conference = await db.conference.update({
      where: { id },
      data: {
        name,
        description,
        date: new Date(date),
        location,
        maxAttendees,
        price,
        category: JSON.stringify(category),
        isFeatured: isFeatured || false,
      },
    });

    return NextResponse.json(
      { message: 'Conference updated successfully', conference },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update conference error:', error);
    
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

export async function DELETE(request: NextRequest, context: RouteContext) {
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

    const { id } = await context.params;

    // Check if conference exists
    const conference = await db.conference.findUnique({
      where: { id },
    });

    if (!conference) {
      return NextResponse.json(
        { error: 'Conference not found' },
        { status: 404 }
      );
    }

    // Delete conference (cascade will handle related records)
    await db.conference.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: 'Conference deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete conference error:', error);
    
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
