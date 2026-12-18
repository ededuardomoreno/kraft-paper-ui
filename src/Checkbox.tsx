import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
  description?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, size = 'md', className = '', ...props }, ref) => (
    <label
      className={`kp-choice ${description ? 'kp-choice-detail' : ''} ${className}`.trim()}
      data-size={size === 'md' ? undefined : size}
    >
      <input ref={ref} type="checkbox" {...props} />
      <span>
        {label && <strong>{label}</strong>}
        {description && <small>{description}</small>}
      </span>
    </label>
  ),
);
Checkbox.displayName = 'Checkbox';
