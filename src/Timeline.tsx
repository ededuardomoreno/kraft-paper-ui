import type { HTMLAttributes, ReactNode } from 'react';

export type TimelineStatus = 'done' | 'active' | 'warning' | 'danger' | 'pending';

export interface TimelineItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  time?: ReactNode;
  status?: TimelineStatus;
}

export interface TimelineProps extends HTMLAttributes<HTMLDivElement> {
  items: TimelineItem[];
  line?: 'dotted' | 'solid';
}

export function Timeline({ items, line = 'dotted', className = '', ...props }: TimelineProps) {
  return (
    <div
      className={`kp-timeline ${className}`.trim()}
      data-line={line === 'dotted' ? undefined : line}
      {...props}
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="kp-timeline-item"
          data-status={item.status ?? 'pending'}
        >
          <span className="kp-timeline-node" aria-hidden="true" />
          <div className="kp-timeline-head">
            <strong>{item.title}</strong>
            {item.time && <span className="kp-timeline-time">{item.time}</span>}
          </div>
          {item.description && <div className="kp-timeline-desc">{item.description}</div>}
        </div>
      ))}
    </div>
  );
}
