import React, { useEffect, useRef } from 'react';

/** One entrance per item. Content stays visible when animation is unavailable. */
export function Reveal({ children, className = '', delay = 0 }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        node.classList.add('ge-reveal-visible');
        observer.disconnect();
      }
    }, { threshold: 0.08 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={element} className={`ge-reveal ${className}`} style={{ '--ge-reveal-delay': `${delay}ms` } as React.CSSProperties}>{children}</div>;
}
