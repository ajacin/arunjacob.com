import type { ReactNode } from 'react';

export function SectionHeading({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h2 className="text-[22px] font-medium tracking-tight text-fg">
        {title}
      </h2>
      {action}
    </div>
  );
}
