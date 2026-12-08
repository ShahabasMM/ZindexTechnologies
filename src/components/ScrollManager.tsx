'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Mirrors the old client-side ScrollToTopAndTitle behaviour:
 * scroll to the hash target when present, otherwise jump to the top.
 * Handles both cross-page hash links and same-page hash changes.
 * Titles are handled by per-route metadata.
 */
export function ScrollManager() {
  const pathname = usePathname();

  useEffect(() => {
    const scroll = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    const timeout = window.setTimeout(scroll, 60);
    window.addEventListener('hashchange', scroll);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('hashchange', scroll);
    };
  }, [pathname]);

  return null;
}
