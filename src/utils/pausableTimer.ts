interface TimerClock {
  now: () => number;
  schedule: (callback: () => void, delay: number) => unknown;
  cancel: (handle: unknown) => void;
}

const defaultClock: TimerClock = {
  now: () => performance.now(),
  schedule: (callback, delay) => setTimeout(callback, delay),
  cancel: handle => clearTimeout(handle as ReturnType<typeof setTimeout>),
};

/** Independent pause reasons prevent pointer leave from dismissing a focused notice. */
export function createPausableTimer(callback: () => void, duration: number, clock: TimerClock = defaultClock) {
  let remaining = Math.max(0, duration);
  let deadline = 0;
  let handle: unknown;
  let running = false;
  let finished = false;
  const reasons = new Set<string>();
  const clear = () => {
    if (running) clock.cancel(handle);
    running = false;
  };
  const schedule = () => {
    if (finished || running || reasons.size) return;
    deadline = clock.now() + remaining;
    running = true;
    handle = clock.schedule(() => {
      if (finished) return;
      running = false;
      finished = true;
      callback();
    }, remaining);
  };
  schedule();
  return {
    pause(reason: string) {
      if (finished || reasons.has(reason)) return;
      reasons.add(reason);
      if (running) remaining = Math.max(0, deadline - clock.now());
      clear();
    },
    resume(reason: string) {
      reasons.delete(reason);
      schedule();
    },
    cancel() {
      finished = true;
      clear();
      reasons.clear();
    },
  };
}
