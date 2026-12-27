'use client';

import { usePathname } from 'next/navigation';
import { hidesChrome } from '../lib/chrome';

interface FooterLink {
  name: string;
  url: string;
}

const links: FooterLink[] = [
  {
    name: 'Email',
    url: 'mailto:arunjacob2@gmail.com',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/ajacin',
  },
  {
    name: 'X',
    url: 'https://x.com/ajacin',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/ajacin',
  },
];

export function FooterLinks() {
  const pathname = usePathname();

  if (hidesChrome(pathname)) return null;

  return (
    <footer className="print:hidden">
      <div className="mx-auto w-full max-w-[1086px] px-5 sm:px-8">
        <div className="mt-16 flex flex-col gap-4 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.url}
                {...(link.url.startsWith('mailto:')
                  ? {}
                  : { target: '_blank', rel: 'noopener noreferrer' })}
                className="text-muted transition-colors duration-300 hover:text-fg"
              >
                {link.name}
              </a>
            ))}
          </div>

          <p className="text-[12px] text-faint">© 2026 Arun Jacob</p>
        </div>
      </div>
    </footer>
  );
}
