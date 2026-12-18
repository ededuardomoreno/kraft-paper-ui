import { forwardRef, useId, type ReactNode, type SelectHTMLAttributes } from 'react';

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label: ReactNode;
  variant?: 'filled' | 'surface' | 'soft';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
  options?: SelectOption[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      variant = 'filled',
      size = 'md',
      icon,
      error,
      hint,
      options,
      id,
      className = '',
      children,
      ...props
    },
    ref,
  ) => {
    const autoId = useId();
    const selectId = id ?? autoId;
    const msgId = `${selectId}-msg`;

    return (
      <div className="kp-field" style={{ gap: 6 }}>
        <div
          className={`kp-filled-select ${className}`.trim()}
          data-variant={variant === 'filled' ? undefined : variant}
          data-size={size === 'md' ? undefined : size}
        >
          <label htmlFor={selectId}>{label}</label>
          {icon && (
            <span className="kp-filled-select-icon" aria-hidden="true">
              {icon}
            </span>
          )}
          <select
            ref={ref}
            id={selectId}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error || hint ? msgId : undefined}
            {...props}
          >
            {options
              ? options.map((opt) => (
                  <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                    {opt.label}
                  </option>
                ))
              : children}
          </select>
        </div>
        {error ? (
          <span id={msgId} className="kp-error">{error}</span>
        ) : hint ? (
          <span id={msgId} className="kp-hint">{hint}</span>
        ) : null}
      </div>
    );
  },
);
Select.displayName = 'Select';
