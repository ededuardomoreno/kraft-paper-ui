import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';

export interface SegmentedControlItem {
  value: string;
  label: ReactNode;
}

export interface SegmentedControlProps {
  items: SegmentedControlItem[];
  value: string;
  onChange: (value: string) => void;
  name?: string;
  className?: string;
}

export function SegmentedControl({ items, value, onChange, name, className = '' }: SegmentedControlProps) {
  const autoName = useId();
  const groupName = name ?? autoName;
  const rootRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const thumb = thumbRef.current;
    if (!root || !thumb) return;
    const sync = () => {
      const active = root.querySelector<HTMLLabelElement>('label:has(:checked)');
      if (!active) return;
      thumb.style.width = `${active.offsetWidth}px`;
      thumb.style.transform = `translateX(${active.offsetLeft}px)`;
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(root);
    return () => ro.disconnect();
  }, [value, items.length]);

  return (
    <div ref={rootRef} className={`kp-switcher ${className}`.trim()} data-kp-sliding="">
      <span ref={thumbRef} className="kp-switcher-thumb" aria-hidden="true" />
      {items.map((item) => (
        <label key={item.value}>
          <input
            type="radio"
            name={groupName}
            value={item.value}
            checked={item.value === value}
            onChange={() => onChange(item.value)}
          />
          {item.label}
        </label>
      ))}
    </div>
  );
}
