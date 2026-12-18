import type { HTMLAttributes, ReactNode } from 'react';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg';
  status?: ReactNode;
}

export function Avatar({ size = 'md', status, className = '', children, ...props }: AvatarProps) {
  const avatar = (
    <span className={`kp-avatar ${className}`.trim()} data-size={size === 'md' ? undefined : size} {...props}>
      {children}
    </span>
  );
  if (!status) return avatar;
  return (
    <span className="kp-avatar-wrap">
      {avatar}
      <span className="kp-avatar-pill">{status}</span>
    </span>
  );
}

export function AvatarGroup({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`kp-avatar-group ${className}`.trim()} {...props} />;
}
