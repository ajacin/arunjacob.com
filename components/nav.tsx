'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { hidesChrome } from '../lib/chrome';
import ThemeToggle from './theme-toggle';

const navItems = [
  { path: '/work', name: 'Work' },
  { path: '/newsletter', name: 'Newsletter' },
];

export default function Nav() {
  const pathname = usePathname();

  // /rpn, /psw and /scramble are shared outside the site and carry no personal
  // chrome. /learn and /glassnudge/* are unlisted but may keep the header; it
  // only links to public routes.
  if (hidesChrome(pathname)) return null;

  return (
    <header className="print:hidden">
      <nav
        aria-label="Main"
        className="flex h-[72px] items-center justify-between border-b border-line"
      >
        <Link
          href="/"
          className="text-[15px] font-medium tracking-tight text-fg"
        >
          Arun Jacob
        </Link>

        <div className="flex items-center gap-1">
          {navItems.map(({ path, name }) => {
            const isActive = pathname === path;
            return (
              <Link
                key={path}
                href={path}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-300 ${
                  isActive ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {name}
              </Link>
            );
          })}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
