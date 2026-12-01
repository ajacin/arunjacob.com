'use client';

import { Moon, Sun } from './icons';
import { THEME_STORAGE_KEY } from '../lib/theme';

function applyTheme(theme: 'dark' | 'light') {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.classList.toggle('light', theme === 'light');
  root.style.colorScheme = theme;

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private browsing or blocked storage: the toggle still works for this page.
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#050505' : '#F6F5F1');
  }
}

// No React state: both icons are rendered and CSS decides which one is visible,
// so the server and client markup stay identical.
export default function ThemeToggle() {
  function toggle() {
    const isDark = document.documentElement.classList.contains('dark');
    applyTheme(isDark ? 'light' : 'dark');
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-glass text-muted transition-colors duration-300 hover:bg-glass-strong hover:text-fg"
    >
      <Sun className="hidden h-4 w-4 dark:block" />
      <Moon className="h-4 w-4 dark:hidden" />
    </button>
  );
}
