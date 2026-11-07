import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, X } from 'lucide-react';

interface FeedbackContextValue {
  notify: (message: string) => void;
  reducedMotion: boolean;
  toggleMotion: () => void;
}

const FeedbackContext = createContext<FeedbackContextValue | null>(null);
const MOTION_KEY = 'geoeasy_reduce_motion';

export function InteractionFeedback({ children }: { children: React.ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [manualReduced, setManualReduced] = useState(() => {
    try { return localStorage.getItem(MOTION_KEY) === 'true'; } catch { return false; }
  });
  const [notice, setNotice] = useState<{ id: number; message: string } | null>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const nextId = useRef(0);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const rippleTimers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const reducedMotion = systemReduced || manualReduced;

  const notify = useCallback((message: string) => {
    clearTimeout(noticeTimer.current);
    setNotice({ id: ++nextId.current, message });
    noticeTimer.current = setTimeout(() => setNotice(null), 3600);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.geMotion = reducedMotion ? 'reduced' : 'full';
    try { localStorage.setItem(MOTION_KEY, String(manualReduced)); } catch { /* Optional preference storage. */ }
    if (reducedMotion) setRipples([]);
  }, [manualReduced, reducedMotion]);

  useEffect(() => () => {
    clearTimeout(noticeTimer.current);
    rippleTimers.current.forEach(clearTimeout);
    delete document.documentElement.dataset.geMotion;
  }, []);

  const toggleMotion = () => {
    if (systemReduced) {
      notify('Đang giảm chuyển động theo cài đặt thiết bị.');
      return;
    }
    setManualReduced(!manualReduced);
    notify(manualReduced ? 'Đã bật hiệu ứng chuyển động.' : 'Đã giảm chuyển động.');
  };

  const showRipple = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !(event.target instanceof Element)) return;
    const control = event.target.closest('button, a[href]');
    if (!control || control.matches(':disabled, [aria-disabled="true"]') || control.closest('.leaflet-container, [data-ge-no-feedback]')) return;
    const bounds = control.getBoundingClientRect();
    const id = ++nextId.current;
    setRipples(previous => [...previous.slice(-3), {
      id,
      x: event.detail === 0 ? bounds.left + bounds.width / 2 : event.clientX,
      y: event.detail === 0 ? bounds.top + bounds.height / 2 : event.clientY,
    }]);
    const timer = setTimeout(() => {
      setRipples(previous => previous.filter(ripple => ripple.id !== id));
      rippleTimers.current.delete(timer);
    }, 520);
    rippleTimers.current.add(timer);
  };

  return (
    <FeedbackContext.Provider value={{ notify, reducedMotion, toggleMotion }}>
      <div onClickCapture={showRipple}>{children}</div>
      {createPortal(
        <>
          <div className="ge-ripple-layer" aria-hidden="true">
            {ripples.map(ripple => <span key={ripple.id} className="ge-click-ripple" style={{ left: ripple.x, top: ripple.y }} />)}
          </div>
          <div className="ge-toast-region" role="status" aria-live="polite" aria-atomic="true">
            {notice && (
              <div key={notice.id} className="ge-toast">
                <CheckCircle2 size={19} aria-hidden="true" />
                <span>{notice.message}</span>
                <button type="button" className="ge-icon-button" onClick={() => setNotice(null)} aria-label="Đóng thông báo"><X size={16} /></button>
              </div>
            )}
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
