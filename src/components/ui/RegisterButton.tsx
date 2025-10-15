'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, Loader2 } from 'lucide-react';

interface RegisterButtonProps {
  conferenceId: string;
  isRegistered: boolean;
  isSoldOut: boolean;
}

export function RegisterButton({ conferenceId, isRegistered, isSoldOut }: RegisterButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/conferences/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ conferenceId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to register');
      }

      // Refresh the page to show updated registration status
      router.refresh();
    } catch (error) {
      console.error('Registration error:', error);
      alert(error instanceof Error ? error.message : 'Failed to register for conference');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnregister = async () => {
    if (!confirm('Are you sure you want to unregister from this conference?')) {
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/conferences/unregister', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ conferenceId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to unregister');
      }

      // Refresh the page to show updated registration status
      router.refresh();
    } catch (error) {
      console.error('Unregister error:', error);
      alert(error instanceof Error ? error.message : 'Failed to unregister from conference');
    } finally {
      setIsLoading(false);
    }
  };

  if (isRegistered) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-4 bg-success/10 border border-success/30 rounded-lg">
          <CheckCircle className="w-6 h-6 text-success flex-shrink-0" />
          <div>
            <p className="font-semibold text-success">You're registered!</p>
            <p className="text-sm text-text-secondary">We'll send you updates about this conference</p>
          </div>
        </div>
        
        <button
          onClick={handleUnregister}
          disabled={isLoading}
          className="w-full px-6 py-3 bg-surface border border-border text-text font-medium rounded-lg hover:bg-background transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              Unregistering...
            </span>
          ) : (
            'Unregister'
          )}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleRegister}
      disabled={isLoading || isSoldOut}
      className="w-full px-6 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold text-lg rounded-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          Registering...
        </span>
      ) : isSoldOut ? (
        'Sold Out'
      ) : (
        'Register Now'
      )}
    </button>
  );
}
