'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle } from 'lucide-react';
import { ConfirmationModal } from './ConfirmationModal';
import { RegistrationModal } from './RegistrationModal';
import { RegistrationFormData } from '@/types/user';
import { API_ROUTES } from '@/config/routes';

interface RegisterButtonProps {
  conferenceId: string;
  isRegistered: boolean;
  isSoldOut: boolean;
  userData?: {
    name?: string | null;
    email?: string | null;
  };
}

export function RegisterButton({ conferenceId, isRegistered, isSoldOut, userData }: RegisterButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showUnregisterModal, setShowUnregisterModal] = useState(false);
  const router = useRouter();

  const handleRegisterClick = () => {
    setShowRegisterModal(true);
  };

  const handleRegisterSubmit = async (formData: RegistrationFormData) => {
    setIsLoading(true);
    
    try {
      const response = await fetch(API_ROUTES.CONFERENCES.REGISTER, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          conferenceId,
          ...formData 
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to register');
      }

      setShowRegisterModal(false);
      router.refresh();
    } catch (error) {
      console.error('Registration error:', error);
      alert(error instanceof Error ? error.message : 'Failed to register for conference');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnregisterClick = () => {
    setShowUnregisterModal(true);
  };

  const handleUnregisterConfirm = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch(API_ROUTES.CONFERENCES.UNREGISTER, {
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

      setShowUnregisterModal(false);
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
      <>
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-success/10 border border-success/30 rounded-lg">
            <CheckCircle className="w-6 h-6 text-success flex-shrink-0" />
            <div>
              <p className="font-semibold text-success">You're registered!</p>
              <p className="text-sm text-text-secondary">We'll send you updates about this conference</p>
            </div>
          </div>
          
          <button
            onClick={handleUnregisterClick}
            disabled={isLoading}
            className="w-full px-6 py-3 bg-surface border border-border text-text font-medium rounded-lg hover:bg-background transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Unregister
          </button>
        </div>

        <ConfirmationModal
          isOpen={showUnregisterModal}
          onClose={() => setShowUnregisterModal(false)}
          onConfirm={handleUnregisterConfirm}
          title="Unregister from Conference"
          message="Are you sure you want to unregister from this conference? You can always register again later if spots are available."
          confirmText="Yes, Unregister"
          cancelText="Cancel"
          variant="danger"
          isLoading={isLoading}
        />
      </>
    );
  }

  return (
    <>
      <button
        onClick={handleRegisterClick}
        disabled={isLoading || isSoldOut}
        className="w-full px-6 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold text-lg rounded-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSoldOut ? 'Sold Out' : 'Register Now'}
      </button>

      <RegistrationModal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        onSubmit={handleRegisterSubmit}
        isLoading={isLoading}
        userData={userData}
      />
    </>
  );
}
