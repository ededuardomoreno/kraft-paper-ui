import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  description?: ReactNode;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, description, className = '', ...props }, ref) => (
    <label className={`kp-choice ${description ? 'kp-choice-detail' : ''} ${className}`.trim()}>
      <input ref={ref} type="radio" {...props} />
      <span>
        {label && <strong>{label}</strong>}
        {description && <small>{description}</small>}
      </span>
    </label>
  ),
);
Radio.displayName = 'Radio';
