import type { HTMLAttributes, ReactNode } from 'react';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  intent?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
  onDismiss?: () => void;
  children: ReactNode;
}

export function Alert({ intent = 'neutral', onDismiss, className = '', children, ...props }: AlertProps) {
  return (
    <div
      role="status"
      className={`kp-alert ${className}`.trim()}
      data-intent={intent === 'neutral' ? undefined : intent}
      {...props}
    >
      {children}
      {onDismiss && (
        <button className="kp-action" data-variant="tertiary" data-size="sm" type="button" onClick={onDismiss} aria-label="Dismiss">
          ×
        </button>
      )}
    </div>
  );
}
