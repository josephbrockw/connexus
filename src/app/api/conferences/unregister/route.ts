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

    // Check if registration exists
    const existingRegistration = await db.registration.findUnique({
      where: {
        userId_conferenceId: {
          userId: session.user.id,
          conferenceId,
        },
      },
    });

    if (!existingRegistration) {
      return NextResponse.json(
        { error: 'Not registered for this conference' },
        { status: 400 }
      );
    }

    // Delete registration and update attendee count
    await db.$transaction([
      db.registration.delete({
        where: {
          userId_conferenceId: {
            userId: session.user.id,
            conferenceId,
          },
        },
      }),
      db.conference.update({
        where: { id: conferenceId },
        data: {
          currentAttendees: {
            decrement: 1,
          },
        },
      }),
    ]);

    return NextResponse.json(
      { message: 'Successfully unregistered from conference' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Unregister error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
