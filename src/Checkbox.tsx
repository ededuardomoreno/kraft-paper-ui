import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  description?: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, className = '', ...props }, ref) => (
    <label className={`kp-choice ${description ? 'kp-choice-detail' : ''} ${className}`.trim()}>
      <input ref={ref} type="checkbox" {...props} />
      <span>
        {label && <strong>{label}</strong>}
        {description && <small>{description}</small>}
      </span>
    </label>
  ),
);
Checkbox.displayName = 'Checkbox';
