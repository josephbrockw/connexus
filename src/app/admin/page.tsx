import { db } from '@/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/admin';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { ConferenceTable } from '@/components/admin/ConferenceTable';

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/signin');
  }

  const admin = await isAdmin();
  
  if (!admin) {
    redirect('/');
  }

  const conferences = await db.conference.findMany({
    include: {
      speakers: true,
      _count: {
        select: {
          registrations: true,
        },
      },
    },
    orderBy: {
      date: 'desc',
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-text-heading mb-2">Admin Panel</h1>
            <p className="text-text-secondary">Manage conferences and settings</p>
          </div>
          
          <Link
            href="/admin/conferences/new"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5" />
            Add Conference
          </Link>
        </div>

        <div className="bg-surface rounded-xl border border-border shadow-lg overflow-hidden">
          <ConferenceTable conferences={conferences} />
        </div>
      </div>
    </div>
  );
}
