import type { CSSProperties, ReactNode } from 'react';

// A server component: the animation is pure CSS, so it still runs without JS
// and respects prefers-reduced-motion in globals.css.
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={`reveal ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
