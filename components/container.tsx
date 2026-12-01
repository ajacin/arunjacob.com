import type { ReactNode } from 'react';

const widths = {
  narrow: 'max-w-[560px]',
  prose: 'max-w-[680px]',
  wide: 'max-w-[920px]',
  full: 'max-w-[1086px]',
} as const;

export type ContainerWidth = keyof typeof widths;

export function Container({
  width = 'full',
  className = '',
  children,
}: {
  width?: ContainerWidth;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full ${widths[width]} ${className}`}>
      {children}
    </div>
  );
}
