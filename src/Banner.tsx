import type { HTMLAttributes, ReactNode } from 'react';

export interface BannerProps extends HTMLAttributes<HTMLDivElement> {
  intent?: 'info' | 'warning' | 'success' | 'danger';
  icon?: ReactNode;
  onDismiss?: () => void;
  children: ReactNode;
}

export function Banner({
  intent = 'info',
  icon,
  onDismiss,
  className = '',
  children,
  ...props
}: BannerProps) {
  return (
    <div
      role="status"
      data-intent={intent}
      className={`kp-banner ${className}`.trim()}
      {...props}
    >
      {icon && <span className="kp-banner-icon" aria-hidden="true">{icon}</span>}
      <span className="kp-banner-body">{children}</span>
      {onDismiss && (
        <button type="button" className="kp-banner-close" aria-label="Dismiss" onClick={onDismiss}>
          <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
            <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
          </svg>
        </button>
      )}
    </div>
  );
}
