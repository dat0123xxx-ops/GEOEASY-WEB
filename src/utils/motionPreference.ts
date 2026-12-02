export const MOTION_MEDIA_QUERY = '(prefers-reduced-motion: reduce)';

export function systemReducesMotion(): boolean {
  try { return typeof window !== 'undefined' && window.matchMedia(MOTION_MEDIA_QUERY).matches; }
  catch { return false; }
}

export function isMotionReduced(): boolean {
  return systemReducesMotion() || typeof document !== 'undefined' && document.documentElement.dataset.geMotion === 'reduced';
}

/** Animation is on by default; only the device accessibility preference reduces it. */
export function initializeMotionPreference(): boolean {
  const reduced = systemReducesMotion();
  if (typeof document !== 'undefined') document.documentElement.dataset.geMotion = reduced ? 'reduced' : 'full';
  return reduced;
}
