import type { ReactNode } from 'react';

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-end justify-between gap-4 pb-3">
        <p className="eyebrow">{eyebrow}</p>
        {action}
      </div>
      <div className="h-px w-full bg-line" />
      {title ? (
        <h2 className="mt-4 max-w-[26ch] text-[clamp(1.4rem,2.6vw,1.9rem)] font-light leading-tight tracking-tight text-fg">
          {title}
        </h2>
      ) : null}
    </div>
  );
}
