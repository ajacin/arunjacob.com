'use client';

import { useCallback, useState } from 'react';
import { usePathname } from 'next/navigation';
import { hidesChrome } from '../lib/chrome';
import { Check, Copy } from './icons';

interface FooterLink {
  name: string;
  url: string;
  copyValue: string;
}

const links: FooterLink[] = [
  {
    name: 'email',
    url: 'mailto:arunjacob2@gmail.com',
    copyValue: 'arunjacob2@gmail.com',
  },
  {
    name: 'github',
    url: 'https://github.com/ajacin',
    copyValue: 'https://github.com/ajacin',
  },
  {
    name: 'x',
    url: 'https://x.com/ajacin',
    copyValue: 'https://x.com/ajacin',
  },
  {
    name: 'linkedin',
    url: 'https://linkedin.com/in/ajacin',
    copyValue: 'https://linkedin.com/in/ajacin',
  },
];

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      } catch {
        // Copy failed silently; the link still works.
      }
      document.body.removeChild(textarea);
    }
  }, [value]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${value} to clipboard`}
      className="ml-1 inline-flex items-center justify-center rounded p-0.5 text-faint transition-colors duration-300 hover:text-accent"
    >
      {copied ? <Check /> : <Copy />}
    </button>
  );
}

export function FooterLinks() {
  const pathname = usePathname();

  if (hidesChrome(pathname)) return null;

  return (
    <footer className="print:hidden">
      <div className="mx-auto w-full max-w-[1086px] px-5 sm:px-8">
        <div className="mt-16 flex flex-col gap-6 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
            {links.map((link) => (
              <span key={link.name} className="flex items-center">
                <a
                  href={link.url}
                  {...(link.url.startsWith('mailto:')
                    ? {}
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="text-muted transition-colors duration-300 hover:text-fg"
                >
                  {link.name}
                </a>
                <CopyButton value={link.copyValue} />
              </span>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors duration-300 hover:text-fg"
            >
              résumé
            </a>
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            © 2026 Arun Jacob · Woodstock, Ontario
          </p>
        </div>
      </div>
    </footer>
  );
}
