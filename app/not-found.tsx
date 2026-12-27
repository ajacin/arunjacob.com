import Link from 'next/link';
import { primaryButton, secondaryButton } from '@/lib/ui';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col justify-center py-16">
      <h1 className="text-[clamp(2rem,5vw,3rem)] font-light tracking-[-0.03em] text-fg">
        Page not found
      </h1>
      <p className="mt-4 leading-7 text-muted">
        The link may be wrong, or the page may have moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={primaryButton}>
          Home
        </Link>
        <Link href="/work" className={secondaryButton}>
          View work
        </Link>
      </div>
    </div>
  );
}
