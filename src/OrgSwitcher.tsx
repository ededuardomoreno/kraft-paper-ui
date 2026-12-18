import { useState, type ReactNode } from 'react';
import { OrgAvatar } from './Avatar';
import { BottomSheet } from './BottomSheet';

export interface OrgItem {
  id: string;
  name: string;
  description?: ReactNode;
  avatar?: ReactNode;
  badge?: string;
}

export interface OrgSwitcherProps {
  organizations: OrgItem[];
  value: string;
  onChange: (id: string) => void;
  addLabel?: string;
  onAdd?: () => void;
  className?: string;
}

export function OrgSwitcher({
  organizations,
  value,
  onChange,
  addLabel = 'Add organization',
  onAdd,
  className = '',
}: OrgSwitcherProps) {
  const [open, setOpen] = useState(false);
  const active = organizations.find((o) => o.id === value) ?? organizations[0];

  if (!active) return null;
  const stacked = !active.avatar && Boolean(active.description);

  return (
    <>
      <button
        type="button"
        className={`kp-org-trigger ${className}`.trim()}
        data-variant={stacked ? 'stacked' : undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        {active.avatar && (
          <OrgAvatar size="sm" badge={active.badge} selected>
            {active.avatar}
          </OrgAvatar>
        )}
        <span className="kp-org-trigger-text">
          <span>{active.name}</span>
          {active.description && <small>{active.description}</small>}
        </span>
        <svg className="kp-org-trigger-caret" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
          <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z" />
        </svg>
      </button>

      <BottomSheet open={open} onClose={() => setOpen(false)} className="kp-org-sheet">
        <div className="kp-org-list" role="listbox" aria-label="Options">
          {organizations.map((org) => {
            const isSelected = org.id === active.id;
            return (
              <button
                key={org.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                className="kp-org-option"
                onClick={() => {
                  onChange(org.id);
                  setOpen(false);
                }}
              >
                {org.avatar && (
                  <OrgAvatar size="sm" badge={org.badge} selected={isSelected}>
                    {org.avatar}
                  </OrgAvatar>
                )}
                <span className="kp-org-option-label kp-org-option-text">
                  <span>{org.name}</span>
                  {org.description && <small>{org.description}</small>}
                </span>
                {isSelected && (
                  <svg className="kp-org-check" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                    <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
        {onAdd && (
          <button
            type="button"
            className="kp-org-add"
            onClick={() => {
              setOpen(false);
              onAdd();
            }}
          >
            <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
              <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm40,112H136v32a8,8,0,0,1-16,0V136H88a8,8,0,0,1,0-16h32V88a8,8,0,0,1,16,0v32h32a8,8,0,0,1,0,16Z" />
            </svg>
            {addLabel}
          </button>
        )}
      </BottomSheet>
    </>
  );
}
