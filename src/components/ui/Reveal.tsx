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
    observer.current = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        revealed.current = true;
        node.removeAttribute('data-ge-reveal');
        node.classList.add('ge-reveal-visible');
        observer.current?.disconnect();
      }
    }, { threshold: 0 });
    observer.current.observe(node);
    return () => { observer.current?.disconnect(); node.removeAttribute('data-ge-reveal'); };
  }, [reducedMotion]);
  return <div ref={element} onFocusCapture={showImmediately} className={`ge-reveal ${className}`} style={{ '--ge-reveal-delay': `${Math.min(120, Math.max(0, delay))}ms` } as React.CSSProperties}>{children}</div>;
}
