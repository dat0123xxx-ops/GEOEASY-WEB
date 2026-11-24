import React, { useEffect, useRef } from 'react';
import { useFeedback } from './InteractionFeedback';

/** One entrance per item. Content stays visible when animation is unavailable. */
export function Reveal({ children, className = '', delay = 0 }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const element = useRef<HTMLDivElement>(null);
  const observer = useRef<IntersectionObserver | null>(null);
  const revealed = useRef(false);
  const { reducedMotion } = useFeedback();
  const showImmediately = () => {
    revealed.current = true;
    observer.current?.disconnect();
    observer.current = null;
    element.current?.removeAttribute('data-ge-reveal');
    element.current?.classList.remove('ge-reveal-visible');
  };
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    if (reducedMotion || revealed.current || !('IntersectionObserver' in window) || node.getBoundingClientRect().top < window.innerHeight) {
      showImmediately();
      return;
    }
    node.dataset.geReveal = 'pending';
    let disposed = false;
    try {
      const current = new IntersectionObserver(entries => {
        // disconnect() can leave a queued callback after focus or cleanup.
        if (disposed || revealed.current || !entries.some(entry => entry.isIntersecting)) return;
        revealed.current = true;
        node.removeAttribute('data-ge-reveal');
        node.classList.add('ge-reveal-visible');
        current.disconnect();
      }, { threshold: 0 });
      observer.current = current;
      current.observe(node);
      return () => {
        disposed = true;
        current.disconnect();
        if (observer.current === current) observer.current = null;
        node.removeAttribute('data-ge-reveal');
      };
    } catch {
      disposed = true;
      showImmediately();
    }
  }, [reducedMotion]);
  return <div ref={element} onFocusCapture={showImmediately} className={`ge-reveal ${className}`} style={{ '--ge-reveal-delay': `${Math.min(120, Math.max(0, delay))}ms` } as React.CSSProperties}>{children}</div>;
}
