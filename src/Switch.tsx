import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  description?: ReactNode;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, description, className = '', ...props }, ref) => (
    <label className={`kp-choice ${description ? 'kp-choice-detail' : ''} ${className}`.trim()}>
      <input ref={ref} type="checkbox" role="switch" {...props} />
      <span>
        {label && <strong>{label}</strong>}
        {description && <small>{description}</small>}
      </span>
    </label>
  ),
);
Switch.displayName = 'Switch';
