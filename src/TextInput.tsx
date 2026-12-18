import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ label, hint, error, id, className = '', ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const msgId = `${inputId}-msg`;
    return (
      <div className={`kp-field ${className}`.trim()}>
        {label && <label htmlFor={inputId}>{label}</label>}
        <input
          ref={ref}
          id={inputId}
          className="kp-input"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error || hint ? msgId : undefined}
          {...props}
        />
        {error ? (
          <span id={msgId} className="kp-error">{error}</span>
        ) : hint ? (
          <span id={msgId} className="kp-hint">{hint}</span>
        ) : null}
      </div>
    );
  },
);
TextInput.displayName = 'TextInput';
