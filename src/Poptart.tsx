import type { HTMLAttributes, ReactNode } from 'react';

export interface PoptartProps extends HTMLAttributes<HTMLDivElement> {
  intent?: 'info' | 'warning' | 'danger' | 'success';
  icon?: ReactNode;
  spinning?: boolean;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  children: ReactNode;
}

export function Poptart({
  intent = 'info',
  icon,
  spinning = false,
  actionLabel,
  onAction,
  onDismiss,
  className = '',
  children,
  ...props
}: PoptartProps) {
  return (
    <div
      role="status"
      data-intent={intent}
      className={`kp-poptart ${className}`.trim()}
      {...props}
    >
      <span className="kp-poptart-icon" data-spin={spinning ? 'true' : undefined}>
        {icon ?? (
          <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
            <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" />
          </svg>
        )}
      </span>
      <span className="kp-poptart-message">{children}</span>
      {(actionLabel || onDismiss) && (
        <span className="kp-poptart-actions">
          {actionLabel && (
            <button type="button" className="kp-poptart-btn" onClick={onAction}>
              {actionLabel}
            </button>
          )}
          {onDismiss && (
            <button type="button" className="kp-poptart-close" aria-label="Dismiss" onClick={onDismiss}>
              <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
              </svg>
            </button>
          )}
        </span>
      )}
    </div>
  );
}

export function PoptartHost({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`kp-poptart-host ${className}`.trim()} {...props} />;
}
