import { ReactNode } from 'react';

interface DashboardSectionProps {
  title: string;
  children: ReactNode;
  isEmpty?: boolean;
  emptyState?: ReactNode;
}

export function DashboardSection({ 
  title, 
  children, 
  isEmpty = false, 
  emptyState 
}: DashboardSectionProps) {
  if (isEmpty && emptyState) {
    return (
      <div className="bg-surface rounded-xl border border-border p-8">
        <h2 className="text-2xl font-bold text-text-heading mb-4">{title}</h2>
        {emptyState}
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-xl border border-border p-6">
      <h2 className="text-2xl font-bold text-text-heading mb-6">{title}</h2>
      {children}
    </div>
  );
}
