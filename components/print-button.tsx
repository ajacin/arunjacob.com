'use client';

import { primaryButton } from '../lib/ui';

export function PrintButton({ label = 'Print' }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`print:hidden ${primaryButton}`}
    >
      {label}
    </button>
  );
}
