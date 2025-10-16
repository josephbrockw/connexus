import { db } from '@/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import { redirect, notFound } from 'next/navigation';
import { isAdmin } from '@/lib/admin';
import { ConferenceForm } from '@/components/admin/ConferenceForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface EditConferencePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditConferencePage({ params }: EditConferencePageProps) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/signin');
  }

  const admin = await isAdmin();
  
  if (!admin) {
    redirect('/');
  }

  const { id } = await params;

  const conference = await db.conference.findUnique({
    where: { id },
  });

  if (!conference) {
    notFound();
  }

  const conferenceData = {
    id: conference.id,
    name: conference.name,
    description: conference.description,
    date: conference.date.toISOString(),
    location: conference.location,
    maxAttendees: conference.maxAttendees,
    price: conference.price,
    category: JSON.parse(conference.category) as string[],
    isFeatured: conference.isFeatured,
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Link 
            href="/admin"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Admin
          </Link>
          
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-text-heading mb-2">Edit Conference</h1>
            <p className="text-text-secondary">Update conference details</p>
          </div>

          <div className="bg-surface rounded-xl border border-border shadow-lg p-8">
            <ConferenceForm conference={conferenceData} isEdit={true} />
          </div>
        </div>
      </div>
    </div>
  );
}
