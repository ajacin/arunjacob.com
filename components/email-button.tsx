'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import { primaryButton, secondaryButton } from '../lib/ui';
import { Check, Mail } from './icons';

const EMAIL = 'arunjacob2@gmail.com';

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = EMAIL;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      return true;
    } catch {
      return false;
    } finally {
      document.body.removeChild(textarea);
    }
  }
}

// Keeps mailto as the default action, but also copies the address so the
// click still does something when the browser has no mail handler.
export function EmailButton({
  variant = 'primary',
  className = '',
}: {
  variant?: 'primary' | 'secondary';
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleClick = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    // Without a mail handler this navigates to an ERR_UNKNOWN_URL_SCHEME page,
    // so copy the address instead and keep the visitor on the site.
    event.preventDefault();
    void copyEmail().then((ok) => {
      if (!ok) return;
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  return (
    <a
      href={`mailto:${EMAIL}`}
      onClick={handleClick}
      className={`${variant === 'primary' ? primaryButton : secondaryButton} ${className}`}
    >
      {copied ? <Check className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
      <span aria-live="polite">{copied ? 'Email copied' : 'Email me'}</span>
    </a>
  );
}
