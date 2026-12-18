import { type CSSProperties, type HTMLAttributes } from 'react';

export interface RollingNumberProps extends HTMLAttributes<HTMLSpanElement> {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function RollingNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
  ...props
}: RollingNumberProps) {
  const formatted = `${prefix}${Number(value).toFixed(decimals)}${suffix}`;

  return (
    <span
      className={`kp-rolling-number ${className}`.trim()}
      aria-label={formatted}
      {...props}
    >
      {[...formatted].map((ch, i) => {
        if (/\d/.test(ch)) {
          const style = { '--kp-digit': ch } as CSSProperties;
          return (
            <span key={`d-${i}`} className="kp-rolling-digit" aria-hidden="true">
              <span className="kp-rolling-strip" style={style}>
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          );
        }
        return (
          <span key={`s-${i}`} className="kp-rolling-sep" aria-hidden="true">
            {ch}
          </span>
        );
      })}
    </span>
  );
}
