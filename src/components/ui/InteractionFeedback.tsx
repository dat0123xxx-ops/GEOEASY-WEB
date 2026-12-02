import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FeedbackNotice } from './FeedbackNotice';
import { createPausableTimer } from '../../utils/pausableTimer';
import { isMotionReduced, MOTION_MEDIA_QUERY, systemReducesMotion } from '../../utils/motionPreference';

interface FeedbackContextValue {
  notify: (message: string) => void;
  reducedMotion: boolean;
}

export const FeedbackContext = createContext<FeedbackContextValue | null>(null);

export function InteractionFeedback({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(systemReducesMotion);
  const [notice, setNotice] = useState<{ id: number; message: string } | null>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const nextId = useRef(0);
  const noticeTimer = useRef<ReturnType<typeof createPausableTimer> | null>(null);
  const noticeElement = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const pauses = useRef(new Set<'pointer' | 'focus'>());
  const rippleTimers = useRef(new Set<ReturnType<typeof setTimeout>>());

  const notify = useCallback((message: string) => {
    const active = document.activeElement;
    if (!noticeElement.current?.contains(active)) returnFocus.current = active instanceof HTMLElement && active !== document.body ? active : null;
    noticeTimer.current?.cancel();
    setNotice({ id: ++nextId.current, message });
  }, []);

  useEffect(() => {
    const media = window.matchMedia(MOTION_MEDIA_QUERY);
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => {
      media.removeEventListener('change', update);
    };
  }, []);

  useLayoutEffect(() => {
    document.documentElement.dataset.geMotion = reducedMotion ? 'reduced' : 'full';
    if (reducedMotion) {
      rippleTimers.current.forEach(clearTimeout);
      rippleTimers.current.clear();
      setRipples([]);
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (!notice) return;
    const timer = createPausableTimer(() => {
      setNotice(current => current?.id === notice.id ? null : current);
      pauses.current.clear();
    }, 6000);
    noticeTimer.current = timer;
    pauses.current.forEach(reason => timer.pause(reason));
    const visibility = () => document.hidden ? timer.pause('hidden') : timer.resume('hidden');
    visibility();
    document.addEventListener('visibilitychange', visibility);
    return () => {
      timer.cancel();
      document.removeEventListener('visibilitychange', visibility);
      if (noticeTimer.current === timer) noticeTimer.current = null;
    };
  }, [notice]);

  useEffect(() => () => {
    noticeTimer.current?.cancel();
    rippleTimers.current.forEach(clearTimeout);
  }, []);

  const dismissNotice = () => {
    const restore = noticeElement.current?.contains(document.activeElement);
    noticeTimer.current?.cancel();
    pauses.current.clear();
    setNotice(null);
    if (restore) {
      const target = returnFocus.current;
      if (target?.isConnected && target.getClientRects().length && !target.closest('[inert], [hidden]') && !target.matches(':disabled')) target.focus({ preventScroll: true });
      else document.getElementById('main-content')?.focus({ preventScroll: true });
    }
  };

  const showRipple = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isMotionReduced() || event.detail === 0 || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !(event.target instanceof Element)) return;
    const control = event.target.closest('button, a[href]');
    if (!control || control.matches(':disabled, [aria-disabled="true"]') || control.closest('.leaflet-container, [data-ge-no-feedback], [inert]')) return;
    const id = ++nextId.current;
    setRipples(previous => [...previous.slice(-3), { id, x: event.clientX, y: event.clientY }]);
    const timer = setTimeout(() => {
      setRipples(previous => previous.filter(ripple => ripple.id !== id));
      rippleTimers.current.delete(timer);
    }, 400);
    rippleTimers.current.add(timer);
  };

  return (
    <FeedbackContext.Provider value={{ notify, reducedMotion }}>
      <div onClickCapture={showRipple}>{children}</div>
      {typeof document !== 'undefined' && createPortal(
        <>
          <div className="ge-ripple-layer" aria-hidden="true">
            {ripples.map(ripple => <span key={ripple.id} className="ge-click-ripple" style={{ left: ripple.x, top: ripple.y }} />)}
          </div>
          <div className="ge-toast-region" role="status" aria-live="polite" aria-atomic="true">
            {notice && <FeedbackNotice {...notice} containerRef={noticeElement} onDismiss={dismissNotice}
              onPause={reason => { pauses.current.add(reason); noticeTimer.current?.pause(reason); }}
              onResume={reason => { pauses.current.delete(reason); noticeTimer.current?.resume(reason); }}/>}
          </div>
        </>, document.body,
      )}
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const context = useContext(FeedbackContext);
  if (!context) throw new Error('useFeedback must be used within InteractionFeedback');
  return context;
}
