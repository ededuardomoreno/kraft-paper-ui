import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

export interface MultiselectOption {
  value: string;
  label: string;
}

export interface MultiselectProps {
  label?: ReactNode;
  options: MultiselectOption[];
  value: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  searchable?: boolean;
  className?: string;
}

export function Multiselect({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select options…',
  searchable = true,
  className = '',
}: MultiselectProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const toggle = (val: string) => {
    onChange(value.includes(val) ? value.filter((v) => v !== val) : [...value, val]);
  };

  const selectedItems = options.filter((o) => value.includes(o.value));
  const q = query.trim().toLowerCase();
  const filtered = q ? options.filter((o) => o.label.toLowerCase().includes(q)) : options;

  return (
    <div
      ref={rootRef}
      className={`kp-multiselect ${className}`.trim()}
      data-open={open ? 'true' : undefined}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      {label && (
        <span id={`${id}-label`} className="kp-multiselect-label">
          {label}
        </span>
      )}
      <button
        type="button"
        className="kp-multiselect-trigger"
        aria-labelledby={label ? `${id}-label` : undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="kp-multiselect-values" style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 6 }}>
          {selectedItems.length === 0 ? (
            <span className="kp-multiselect-placeholder">{placeholder}</span>
          ) : (
            selectedItems.map((item) => (
              <span key={item.value} className="kp-multiselect-pill">
                <span>{item.label}</span>
                <button
                  type="button"
                  aria-label={`Remove ${item.label}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(item.value);
                  }}
                >
                  <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                    <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
                  </svg>
                </button>
              </span>
            ))
          )}
        </span>
        <svg className="kp-multiselect-caret" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
          <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z" />
        </svg>
      </button>
      <div className="kp-multiselect-menu" hidden={!open}>
        {searchable && (
          <input
            type="search"
            className="kp-multiselect-search"
            placeholder="Filter options…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        )}
        <div role="listbox" aria-multiselectable="true">
          {filtered.length === 0 ? (
            <div className="kp-multiselect-empty">No matching options</div>
          ) : (
            filtered.map((opt) => {
              const isSel = value.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSel}
                  className="kp-multiselect-option"
                  onClick={() => toggle(opt.value)}
                >
                  <span className="kp-multiselect-box" aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
