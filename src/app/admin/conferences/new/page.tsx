import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/admin';
import { ConferenceForm } from '@/components/admin/ConferenceForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function NewConferencePage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/signin');
  }

  const admin = await isAdmin();
  
  if (!admin) {
    redirect('/');
  }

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
            <h1 className="text-4xl font-bold text-text-heading mb-2">Create New Conference</h1>
            <p className="text-text-secondary">Fill in the details to create a new conference</p>
          </div>

          <div className="bg-surface rounded-xl border border-border shadow-lg p-8">
            <ConferenceForm />
          </div>
        </div>
      </div>
    </div>
  );
}
