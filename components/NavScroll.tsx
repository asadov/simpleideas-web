"use client";

import { useEffect, useRef, type ReactNode } from "react";

function updateScrollEdges(nav: HTMLElement) {
  nav.dataset.scrollStart = String(nav.scrollLeft > 1);
  nav.dataset.scrollEnd = String(nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 1);
}

/**
 * The studio nav row. On narrow screens it scrolls sideways instead of wrapping into several
 * lines; on load it brings the current page's link into view so it is never hidden off-screen.
 */
export function NavScroll({ className, label, children }: { className: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    const current = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (current && nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft = current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
    }

    updateScrollEdges(nav);
    const observer = new ResizeObserver(() => updateScrollEdges(nav));
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  return (
    <nav ref={ref} aria-label={label} className={className} onScroll={(event) => updateScrollEdges(event.currentTarget)}>
      {children}
    </nav>
  );
}
