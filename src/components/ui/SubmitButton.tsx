import type { ReactNode } from 'react';
import Spinner from './Spinner';

interface SubmitButtonProps {
  loading?: boolean;
  disabled?: boolean;
  children: ReactNode;
  loadingText?: string;
  icon?: ReactNode;
  type?: 'button' | 'submit';
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
}

export default function SubmitButton({
  loading = false,
  disabled = false,
  children,
  loadingText = 'Submitting...',
  icon,
  type = 'submit',
  onClick,
  className = '',
  fullWidth = true,
}: SubmitButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`btn btn-primary ${fullWidth ? 'w-full' : ''} py-3 text-base ${
        isDisabled ? 'opacity-60 cursor-not-allowed' : ''
      } ${className}`}
    >
      {loading ? (
        <>
          <Spinner size="sm" className="mr-2" />
          {loadingText}
        </>
      ) : (
        <>
          {icon && <span className="mr-2">{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
}
