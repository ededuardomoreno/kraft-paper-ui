import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';

export interface SlideActionProps {
  label: string;
  hint?: string;
  completeLabel?: string;
  completeHint?: string;
  threshold?: number;
  onComplete?: () => void;
  onReset?: () => void;
  className?: string;
}

export function SlideAction({
  label,
  hint,
  completeLabel = 'Online',
  completeHint = 'Accepting deliveries',
  threshold = 0.82,
  onComplete,
  onReset,
  className = '',
}: SlideActionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLButtonElement>(null);
  const startXRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [complete, setComplete] = useState(false);
  const [offsetX, setOffsetX] = useState(0);
  const [progress, setProgress] = useState(0);

  const getMax = () => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return 0;
    return Math.max(0, track.clientWidth - thumb.offsetWidth - 14);
  };

  const applyX = (next: number) => {
    const max = getMax();
    const clamped = Math.max(0, Math.min(max, next));
    setOffsetX(clamped);
    setProgress(max ? clamped / max : 0);
  };

  const finish = () => {
    const max = getMax();
    setComplete(true);
    setOffsetX(max);
    setProgress(1);
    onComplete?.();
  };

  const reset = () => {
    setComplete(false);
    setOffsetX(0);
    setProgress(0);
    onReset?.();
  };

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (complete) {
      reset();
      return;
    }
    setDragging(true);
    startXRef.current = e.clientX - offsetX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    applyX(e.clientX - startXRef.current);
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    const max = getMax();
    if (max && offsetX / max >= threshold) finish();
    else applyX(0);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (complete) reset();
      else finish();
    } else if (e.key === 'ArrowLeft' && complete) {
      e.preventDefault();
      reset();
    }
  };

  const style = {
    '--kp-slide-x': `${offsetX}px`,
    '--kp-slide-progress': String(progress),
  } as CSSProperties;

  return (
    <div
      ref={trackRef}
      className={`kp-slide-action ${className}`.trim()}
      data-dragging={dragging ? 'true' : undefined}
      data-complete={complete ? 'true' : undefined}
      style={style}
    >
      <span className="kp-slide-fill" aria-hidden="true" />
      <button
        ref={thumbRef}
        type="button"
        className="kp-slide-thumb"
        aria-label={complete ? completeLabel : label}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
      >
        <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
          <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
        </svg>
      </button>
      <span className="kp-slide-copy">
        <strong>{complete ? completeLabel : label}</strong>
        {(complete ? completeHint : hint) && <small>{complete ? completeHint : hint}</small>}
      </span>
    </div>
  );
}
