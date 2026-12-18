import type { HTMLAttributes, ReactNode } from 'react';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'primary' | 'info';
  status?: ReactNode;
  statusVariant?: 'online' | 'offline' | 'away';
  showChevron?: boolean;
  onStatusClick?: () => void;
}

const ChevronRight = () => (
  <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M96 48l80 80-80 80" />
  </svg>
);

export function Avatar({
  size = 'md',
  tone = 'primary',
  status,
  statusVariant = 'online',
  showChevron = false,
  onStatusClick,
  className = '',
  children,
  ...props
}: AvatarProps) {
  const avatar = (
    <span
      className={`kp-avatar ${className}`.trim()}
      data-size={size === 'md' ? undefined : size}
      data-tone={tone === 'primary' ? undefined : tone}
      {...props}
    >
      {children}
    </span>
  );
  if (!status) return avatar;
  const pillContent = (
    <>
      {status}
      {(showChevron || onStatusClick) && <ChevronRight />}
    </>
  );
  return (
    <span className="kp-avatar-wrap">
      {avatar}
      {onStatusClick ? (
        <button
          type="button"
          className="kp-avatar-pill"
          data-status={statusVariant}
          onClick={onStatusClick}
        >
          {pillContent}
        </button>
      ) : (
        <span className="kp-avatar-pill" data-status={statusVariant}>
          {pillContent}
        </span>
      )}
    </span>
  );
}

export function AvatarGroup({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`kp-avatar-group ${className}`.trim()} {...props} />;
}

export interface OrgAvatarProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg';
  badge?: string;
  selected?: boolean;
}

export function OrgAvatar({
  size = 'md',
  badge = 'ORG',
  selected = false,
  className = '',
  children,
  ...props
}: OrgAvatarProps) {
  return (
    <span
      className={`kp-org-avatar ${className}`.trim()}
      data-size={size === 'md' ? undefined : size}
      data-selected={selected ? 'true' : undefined}
      {...props}
    >
      <span className="kp-org-avatar-frame">{children}</span>
      {badge && <span className="kp-org-avatar-badge">{badge}</span>}
    </span>
  );
}
