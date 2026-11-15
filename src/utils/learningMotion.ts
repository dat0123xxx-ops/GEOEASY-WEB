import { isMotionReduced } from './motionPreference';

type CancelCue = () => void;
const noop = () => {};

/** Animate only a decorative overlay. Values, geometry and controls stay current. */
export function playLearningCue(target: Pick<HTMLElement, 'animate' | 'isConnected'> | null): CancelCue {
  if (!target?.isConnected || typeof target.animate !== 'function' || isMotionReduced()
    || typeof document !== 'undefined' && document.hidden) return noop;
  try {
    const animation = target.animate([{ opacity: 0.65 }, { opacity: 0 }], {
      duration: 200, easing: 'ease-out', iterations: 1, fill: 'none',
    });
    let active = true;
    return () => {
      if (!active) return;
      active = false;
      animation.cancel();
    };
  } catch { return noop; } // A missing/blocked animation API never hides the content.
}

/** No entrance cue, no replay on preference changes; replace a running update. */
export function createLearningCueController(start: () => CancelCue) {
  let initialized = false;
  let previous: string | number;
  let cancel: CancelCue = noop;
  const stop = () => { const cleanup = cancel; cancel = noop; cleanup(); };
  return {
    update(key: string | number, reduced: boolean) {
      const changed = initialized && !Object.is(previous, key);
      initialized = true;
      previous = key;
      if (reduced) { stop(); return; }
      if (changed) { stop(); cancel = start(); }
    },
    stop,
  };
}
