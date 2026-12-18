import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';

export interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
}

export const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  ({ label, hint, error, id, className = '', placeholder = ' ', ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const msgId = `${inputId}-msg`;
    return (
      <div className={`kp-floating-field ${className}`.trim()}>
        <input
          ref={ref}
          id={inputId}
          placeholder={placeholder}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error || hint ? msgId : undefined}
          {...props}
        />
        <label htmlFor={inputId}>{label}</label>
        {error ? (
          <span id={msgId} className="kp-error">{error}</span>
        ) : hint ? (
          <span id={msgId} className="kp-hint">{hint}</span>
        ) : null}
      </div>
    );
  },
);
FloatingInput.displayName = 'FloatingInput';
