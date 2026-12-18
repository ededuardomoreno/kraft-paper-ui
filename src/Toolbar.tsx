import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export interface ToolbarProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: 'vertical' | 'horizontal';
  children: ReactNode;
}

export function Toolbar({ orientation = 'vertical', className = '', children, ...props }: ToolbarProps) {
  return (
    <div
      role="toolbar"
      data-orientation={orientation === 'vertical' ? undefined : orientation}
      className={`kp-toolbar ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export interface ToolbarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function ToolbarButton({ active, className = '', type = 'button', ...props }: ToolbarButtonProps) {
  return (
    <button
      type={type}
      aria-pressed={active !== undefined ? active : undefined}
      className={`kp-toolbar-btn ${className}`.trim()}
      {...props}
    />
  );
}
