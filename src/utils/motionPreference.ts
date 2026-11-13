// Keep the existing boolean preference compatible with saved browser data.
export const MOTION_STORAGE_KEY = 'geoeasy_reduce_motion';
export const MOTION_MEDIA_QUERY = '(prefers-reduced-motion: reduce)';

export function readStoredMotion(storage?: Pick<Storage, 'getItem'>): boolean {
  try { return (storage ?? localStorage).getItem(MOTION_STORAGE_KEY) === 'true'; }
  catch { return false; }
}

export function systemReducesMotion(): boolean {
  try { return typeof window !== 'undefined' && window.matchMedia(MOTION_MEDIA_QUERY).matches; }
  catch { return false; }
}

export function isMotionReduced(): boolean {
  return systemReducesMotion() || typeof document !== 'undefined' && document.documentElement.dataset.geMotion === 'reduced';
}

/** Apply before React renders so a saved preference has no entrance-animation flash. */
export function initializeMotionPreference(): boolean {
  const reduced = readStoredMotion() || systemReducesMotion();
  if (typeof document !== 'undefined') document.documentElement.dataset.geMotion = reduced ? 'reduced' : 'full';
  return reduced;
}
