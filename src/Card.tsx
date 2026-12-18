import type { CSSProperties, HTMLAttributes } from 'react';

export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`kp-card ${className}`.trim()} {...props} />;
}

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  gap?: number | string;
}

export function Stack({ gap, style, className = '', ...props }: StackProps) {
  const merged: CSSProperties | undefined =
    gap !== undefined ? { ...style, ['--kp-stack-gap' as string]: typeof gap === 'number' ? `${gap}px` : gap } : style;
  return <div className={`kp-stack ${className}`.trim()} style={merged} {...props} />;
}

export function Divider({ className = '', ...props }: HTMLAttributes<HTMLHRElement>) {
  return <hr className={`kp-divider ${className}`.trim()} {...props} />;
}
