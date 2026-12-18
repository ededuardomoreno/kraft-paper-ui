import { useEffect, useState, type ButtonHTMLAttributes, type CSSProperties } from 'react';

export interface ExpiringButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  durationMs: number;
  intent?: 'danger' | 'success' | 'neutral' | 'primary' | 'dark';
  resetKey?: number | string;
  onExpire?: () => void;
}

export function ExpiringButton({
  durationMs,
  intent = 'danger',
  resetKey,
  onExpire,
  disabled,
  className = '',
  children,
  ...props
}: ExpiringButtonProps) {
  const [progress, setProgress] = useState(1);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    setExpired(false);
    setProgress(1);
    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const next = Math.max(0, 1 - (now - start) / durationMs);
      setProgress(next);
      if (next > 0) {
        raf = requestAnimationFrame(tick);
      } else {
        setExpired(true);
        onExpire?.();
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [durationMs, resetKey, onExpire]);

  const style = { '--kp-exp-progress': String(progress) } as CSSProperties;

  return (
    <button
      type="button"
      disabled={disabled || expired}
      data-intent={intent}
      className={`kp-expiring-btn ${className}`.trim()}
      style={style}
      {...props}
    >
      <span className="kp-expiring-track" aria-hidden="true">
        <span className="kp-expiring-bar" />
      </span>
      <span>{children}</span>
    </button>
  );
}
