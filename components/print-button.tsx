'use client';

export function PrintButton({ label = 'Print / Save as PDF' }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden inline-flex cursor-pointer items-center justify-center rounded-md border border-fg bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity duration-300 hover:opacity-85"
    >
      {label}
    </button>
  );
}
