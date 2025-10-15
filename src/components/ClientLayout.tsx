'use client';

import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { Header } from '@/components/ui/Header';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
      </div>
    </ThemeProvider>
  );
}
