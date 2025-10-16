'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Edit, Trash2, Calendar, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';

interface Conference {
  id: string;
  name: string;
  date: Date;
  location: string;
  maxAttendees: number;
  currentAttendees: number;
  isFeatured: boolean;
  _count: {
    registrations: number;
  };
}

interface ConferenceTableProps {
  conferences: Conference[];
}

export function ConferenceTable({ conferences }: ConferenceTableProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!deleteId) return;
    
    setIsDeleting(true);
    
    try {
      const response = await fetch(`/api/admin/conferences/${deleteId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete conference');
      }

      setDeleteId(null);
      router.refresh();
    } catch (error) {
      console.error('Delete error:', error);
      alert(error instanceof Error ? error.message : 'Failed to delete conference');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-background border-b border-border">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-text">Conference</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-text">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-text">Location</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-text">Attendees</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-text">Status</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-text">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {conferences.map((conference) => {
              const spotsLeft = conference.maxAttendees - conference.currentAttendees;
              const percentFull = (conference.currentAttendees / conference.maxAttendees) * 100;
              
              return (
                <tr key={conference.id} className="hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-text">{conference.name}</span>
                      {conference.isFeatured && (
                        <span className="px-2 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                      <Calendar className="w-4 h-4" />
                      {new Date(conference.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">
                    {conference.location}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-text-secondary" />
                      <span className="text-sm text-text">
                        {conference.currentAttendees} / {conference.maxAttendees}
                      </span>
                      <span className={`text-xs font-medium ${
                        percentFull >= 90 ? 'text-error' : 
                        percentFull >= 70 ? 'text-warning' : 
                        'text-success'
                      }`}>
                        ({percentFull.toFixed(0)}%)
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {spotsLeft === 0 ? (
                      <span className="inline-flex px-2 py-1 text-xs font-medium bg-error/10 text-error rounded-full">
                        Sold Out
                      </span>
                    ) : spotsLeft <= 10 ? (
                      <span className="inline-flex px-2 py-1 text-xs font-medium bg-warning/10 text-warning rounded-full">
                        Almost Full
                      </span>
                    ) : (
                      <span className="inline-flex px-2 py-1 text-xs font-medium bg-success/10 text-success rounded-full">
                        Available
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/conferences/${conference.id}/edit`}
                        className="p-2 hover:bg-primary/10 rounded-lg transition-colors group"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4 text-text-secondary group-hover:text-primary" />
                      </Link>
                      <button
                        onClick={() => setDeleteId(conference.id)}
                        className="p-2 hover:bg-error/10 rounded-lg transition-colors group"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-text-secondary group-hover:text-error" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {conferences.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-secondary">No conferences found. Create your first conference!</p>
          </div>
        )}
      </div>

      <ConfirmationModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Conference"
        message="Are you sure you want to delete this conference? This action cannot be undone and will remove all registrations and favorites."
        confirmText="Yes, Delete"
        cancelText="Cancel"
        variant="danger"
        isLoading={isDeleting}
      />
    </>
  );
}
