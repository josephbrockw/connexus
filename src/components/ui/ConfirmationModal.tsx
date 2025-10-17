'use client';

import { Modal } from '@/components/ui/Modal';
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'success' | 'warning' | 'danger';
  isLoading?: boolean;
}

export function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'success',
  isLoading = false,
}: ConfirmationModalProps) {
  const variantStyles = {
    success: {
      icon: <CheckCircle className="w-12 h-12 text-success" />,
      iconBg: 'bg-success/10',
      button: 'bg-gradient-to-r from-primary to-accent text-white hover:opacity-90',
    },
    warning: {
      icon: <AlertCircle className="w-12 h-12 text-warning" />,
      iconBg: 'bg-warning/10',
      button: 'bg-warning text-white hover:opacity-90',
    },
    danger: {
      icon: <AlertCircle className="w-12 h-12 text-error" />,
      iconBg: 'bg-error/10',
      button: 'bg-error text-white hover:opacity-90',
    },
  };

  const style = variantStyles[variant];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          <div className={`p-4 rounded-full ${style.iconBg}`}>
            {style.icon}
          </div>
        </div>

        {/* Message */}
        <p className="text-center text-text leading-relaxed">{message}</p>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 px-4 py-3 bg-surface border border-border text-text font-medium rounded-lg hover:bg-background transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={`flex-1 px-4 py-3 font-medium rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed ${style.button} cursor-pointer`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing...
              </span>
            ) : (
              confirmText
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}
