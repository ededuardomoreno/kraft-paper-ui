import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';

export interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  invalid?: boolean;
  disabled?: boolean;
  separatorAfter?: number;
  className?: string;
}

export function OtpInput({
  length = 6,
  value,
  onChange,
  onComplete,
  invalid = false,
  disabled = false,
  separatorAfter,
  className = '',
}: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? '');

  const commit = (nextArr: string[]) => {
    const next = nextArr.join('');
    onChange(next);
    if (next.length === length && !nextArr.includes('')) onComplete?.(next);
  };

  const handleChange = (i: number, raw: string) => {
    const d = raw.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[i] = d;
    commit(next);
    if (d && i < length - 1) refs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      const next = [...digits];
      next[i - 1] = '';
      commit(next);
      refs.current[i - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && i > 0) {
      e.preventDefault();
      refs.current[i - 1]?.focus();
    } else if (e.key === 'ArrowRight' && i < length - 1) {
      e.preventDefault();
      refs.current[i + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    const next = Array.from({ length }, (_, i) => pasted[i] ?? '');
    commit(next);
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
  };

  const complete = !invalid && value.length === length;

  return (
    <div
      className={`kp-otp ${className}`.trim()}
      data-invalid={invalid ? 'true' : undefined}
      data-complete={complete ? 'true' : undefined}
      role="group"
      aria-label="One-time passcode"
    >
      {digits.map((d, i) => (
        <span key={i} style={{ display: 'contents' }}>
          <input
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            disabled={disabled}
            aria-label={`Digit ${i + 1}`}
            data-filled={d ? 'true' : undefined}
            className="kp-otp-cell"
            value={d}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
          />
          {separatorAfter === i + 1 && (
            <span className="kp-otp-sep" aria-hidden="true">
              –
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
