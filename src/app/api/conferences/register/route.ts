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

    const { conferenceId, name, email, phone, company } = await request.json();

    if (!conferenceId) {
      return NextResponse.json(
        { error: 'Conference ID is required' },
        { status: 400 }
      );
    }

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    // Check if conference exists and has available spots
    const conference = await db.conference.findUnique({
      where: { id: conferenceId },
      include: {
        registrations: true,
      },
    });

    if (!conference) {
      return NextResponse.json(
        { error: 'Conference not found' },
        { status: 404 }
      );
    }

    const spotsLeft = conference.maxAttendees - conference.currentAttendees;
    if (spotsLeft <= 0) {
      return NextResponse.json(
        { error: 'Conference is sold out' },
        { status: 400 }
      );
    }

    // Check if already registered
    const existingRegistration = await db.registration.findUnique({
      where: {
        userId_conferenceId: {
          userId: session.user.id,
          conferenceId,
        },
      },
    });

    if (existingRegistration) {
      return NextResponse.json(
        { error: 'Already registered for this conference' },
        { status: 400 }
      );
    }

    // Create registration and update attendee count
    await db.$transaction([
      db.registration.create({
        data: {
          userId: session.user.id,
          conferenceId,
          name,
          email,
          phone: phone || null,
          company: company || null,
        },
      }),
      db.conference.update({
        where: { id: conferenceId },
        data: {
          currentAttendees: {
            increment: 1,
          },
        },
      }),
    ]);

    return NextResponse.json(
      { message: 'Successfully registered for conference' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
