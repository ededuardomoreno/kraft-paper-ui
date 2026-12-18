import { useEffect, useRef, useState, type ReactNode } from 'react';

export interface SpotlightAction {
  id: string;
  title: string;
  description?: string;
  group?: string;
  icon?: ReactNode;
  shortcut?: string;
  onTrigger: () => void;
}

export interface SpotlightProps {
  open: boolean;
  onClose: () => void;
  actions: SpotlightAction[];
  placeholder?: string;
}

export function Spotlight({
  open,
  onClose,
  actions,
  placeholder = 'Search commands or components…',
}: SpotlightProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setQuery('');
      setActiveIdx(0);
      if (!dialog.open) dialog.showModal();
      inputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const q = query.trim().toLowerCase();
  const visible = q
    ? actions.filter((a) => `${a.title} ${a.description ?? ''} ${a.group ?? ''}`.toLowerCase().includes(q))
    : actions;

  const grouped = new Map<string, { item: SpotlightAction; idx: number }[]>();
  visible.forEach((item, idx) => {
    const g = item.group ?? 'Actions';
    const arr = grouped.get(g) ?? [];
    arr.push({ item, idx });
    grouped.set(g, arr);
  });

  const trigger = (action?: SpotlightAction) => {
    if (!action) return;
    onClose();
    action.onTrigger();
  };

  return (
    <dialog
      ref={dialogRef}
      className="kp-spotlight"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="kp-spotlight-header">
        <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
          <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          className="kp-spotlight-input"
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(0);
          }}
          onKeyDown={(e) => {
            if (!visible.length) return;
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActiveIdx((i) => (i + 1) % visible.length);
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActiveIdx((i) => (i - 1 + visible.length) % visible.length);
            } else if (e.key === 'Enter') {
              e.preventDefault();
              trigger(visible[activeIdx]);
            }
          }}
        />
        <kbd className="kp-spotlight-kbd">Esc</kbd>
      </div>
      <div className="kp-spotlight-body">
        {visible.length === 0 ? (
          <div className="kp-spotlight-empty">No matching actions</div>
        ) : (
          [...grouped.entries()].map(([group, rows]) => (
            <div key={group}>
              <div className="kp-spotlight-group">{group}</div>
              {rows.map(({ item, idx }) => (
                <button
                  key={item.id}
                  type="button"
                  className="kp-spotlight-item"
                  data-active={idx === activeIdx ? 'true' : undefined}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => trigger(item)}
                >
                  <span className="kp-spotlight-item-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="kp-spotlight-item-text">
                    <strong>{item.title}</strong>
                    {item.description && <small>{item.description}</small>}
                  </span>
                  {item.shortcut && <kbd className="kp-spotlight-kbd">{item.shortcut}</kbd>}
                </button>
              ))}
            </div>
          ))
        )}
      </div>
      <div className="kp-spotlight-footer">
        <span>↑↓ to navigate · ↵ to select</span>
        <span>Kraft Paper Spotlight</span>
      </div>
    </dialog>
  );
}
