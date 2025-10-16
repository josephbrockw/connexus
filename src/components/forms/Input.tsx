import { InputHTMLAttributes, forwardRef } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, required, optional, className, id, ...props }, ref) => {
    const inputId = id || props.name;

    return (
      <div>
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-text mb-2">
            {label}{' '}
            {required && <span className="text-error">*</span>}
            {optional && <span className="text-text-secondary text-xs">(optional)</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`w-full px-4 py-2 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors disabled:opacity-50 ${
            error ? 'border-error' : 'border-border'
          } ${className || ''}`}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-error">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
