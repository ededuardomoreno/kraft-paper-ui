import type { HTMLAttributes } from 'react';

export function Skeleton({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`kp-skeleton ${className}`.trim()} {...props} />;
}

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
}

export function Progress({ value, className = '', ...props }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`kp-progress ${className}`.trim()}
      {...props}
    >
      <div className="kp-progress-bar" style={{ width: `${clamped}%` }} />
    </div>
  );
}

export function Spinner({ className = '', ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span role="status" aria-label="Loading" className={`kp-spinner ${className}`.trim()} {...props} />;
}
