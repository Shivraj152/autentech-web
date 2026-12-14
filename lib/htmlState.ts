/**
 * Single writer for document-level HTML classes and attributes per §8.3
 */

export type Mode = 'pending' | '3d' | '2d';
export type Theme = 'dark' | 'light';
export type DisplayMode = 'browser' | 'standalone';

export const MODE_CHANGE_EVENT = 'autentech_mode_change';

export function setHtmlMode(mode: Mode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-mode', mode);

  if (mode === '3d') {
    root.classList.add('scroll-3d');
  } else {
    root.classList.remove('scroll-3d');
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(MODE_CHANGE_EVENT, { detail: { mode } }));
  }
}

export function setHtmlTheme(theme: Theme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
}

export function setHtmlDisplay(display: DisplayMode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-display', display);
}
