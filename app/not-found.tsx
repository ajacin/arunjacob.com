import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col justify-center py-16">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-[clamp(2rem,5vw,3rem)] font-light tracking-[-0.03em] text-fg">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-[48ch] leading-7 text-muted">
        It may have moved, or the link may be wrong.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-full bg-fg px-5 text-[13px] font-medium text-bg transition-opacity hover:opacity-85"
        >
          Go home
        </Link>
        <Link
          href="/work"
          className="inline-flex h-11 items-center rounded-full border border-line px-5 text-[13px] font-medium text-fg transition-colors hover:bg-glass"
        >
          See the work
        </Link>
      </div>
    </div>
  );
}
