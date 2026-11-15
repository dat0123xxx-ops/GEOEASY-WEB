/** Keep Leaflet's drawing area in sync without moving the user's map view. */
export function observeG01MapSize(element: HTMLElement, invalidate: () => void): () => void {
  let frame: number | null = null;
  let disposed = false;
  const schedule = () => {
    if (disposed || frame !== null) return;
    frame = window.requestAnimationFrame(() => {
      frame = null;
      if (!disposed) invalidate();
    });
  };
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
  observer?.observe(element);
  window.addEventListener('resize', schedule);
  document.addEventListener('fullscreenchange', schedule);
  schedule();
  return () => {
    disposed = true;
    observer?.disconnect();
    window.removeEventListener('resize', schedule);
    document.removeEventListener('fullscreenchange', schedule);
    if (frame !== null) window.cancelAnimationFrame(frame);
  };
}
