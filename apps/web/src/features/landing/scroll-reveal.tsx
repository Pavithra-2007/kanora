'use client';

import { useEffect, useRef, type PropsWithChildren } from 'react';

export function ScrollReveal({ children, className }: PropsWithChildren<{ className?: string }>) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = element.current;
    if (!target || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    target.dataset.revealReady = 'true';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      target.dataset.visible = 'true';
      observer.disconnect();
    }, { threshold: 0.12 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  return <div className={className} data-reveal ref={element}>{children}</div>;
}
