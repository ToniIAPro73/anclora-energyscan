import { useEffect, useRef } from 'react';

/**
 * Header content varies with language, user name and role, so fixed breakpoints cannot guarantee it fits.
 * This tries the richest layout first and steps down until nothing overflows.
 */
export function useFitHeader() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    const fit = () => {
      const wide = window.matchMedia('(min-width: 1024px)').matches;
      // links, preferences, density, last-resort hiding
      const layouts = [
        ['inline', 'long', '', '0'], ['inline', 'short', '', '0'], ['inline', 'short', 'yes', '0'],
        ['menu', 'long', '', '0'], ['menu', 'short', '', '0'], ['menu', 'short', 'yes', '0'], ['menu', 'short', 'yes', '1'], ['menu', 'short', 'yes', '2'],
      ];
      for (const [links, prefs, dense, tight] of layouts) {
        if (links === 'inline' && !wide) continue;
        Object.assign(nav.dataset, { links, prefs, dense, tight });
        if (nav.scrollWidth <= nav.clientWidth) break;
      }
    };
    fit();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(fit);
    observer.observe(nav);
    Array.from(nav.children).forEach((child) => observer.observe(child));
    document.fonts?.ready.then(fit);
    return () => observer.disconnect();
  });

  return ref;
}
