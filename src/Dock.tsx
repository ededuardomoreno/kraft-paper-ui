import type { ReactNode } from 'react';

export interface DockItem {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: number;
}

export interface DockProps {
  items: DockItem[];
  value: string;
  onChange: (id: string) => void;
  variant?: 'surface' | 'gradient';
  ctaLabel?: string;
  ctaIcon?: ReactNode;
  onCtaClick?: () => void;
  className?: string;
}

export function Dock({
  items,
  value,
  onChange,
  variant = 'surface',
  ctaLabel,
  ctaIcon,
  onCtaClick,
  className = '',
}: DockProps) {
  return (
    <nav
      className={`kp-dock ${className}`.trim()}
      data-variant={variant === 'surface' ? undefined : variant}
      aria-label="Bottom navigation"
    >
      {ctaLabel && (
        <button type="button" className="kp-dock-cta" onClick={onCtaClick}>
          {ctaIcon}
          <span>{ctaLabel}</span>
        </button>
      )}
      <div className="kp-dock-items">
        {items.map((item) => {
          const active = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              className="kp-dock-item"
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
              onClick={() => onChange(item.id)}
            >
              {item.icon}
              {item.badge !== undefined && item.badge > 0 && (
                <span className="kp-dock-badge">{item.badge}</span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
