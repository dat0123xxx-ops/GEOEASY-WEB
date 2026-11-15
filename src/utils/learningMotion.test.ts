import test from 'node:test';
import assert from 'node:assert/strict';
import { createLearningCueController, playLearningCue } from './learningMotion';

function withEnvironment(values: Record<string, unknown>, run: () => void) {
  const original = Object.fromEntries(Object.keys(values).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  try {
    for (const [key, value] of Object.entries(values)) Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
    run();
  } finally {
    for (const [key, descriptor] of Object.entries(original)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
}

test('learning cues skip the initial state and unchanged values', () => {
  let starts = 0;
  const cue = createLearningCueController(() => { starts++; return () => {}; });
  cue.update('sample0:month0', false);
  cue.update('sample0:month0', false);
  assert.equal(starts, 0);
  cue.update('sample0:month1', false);
  cue.update('sample0:month1', false);
  assert.equal(starts, 1);
  cue.stop();
});

test('rapid learning updates cancel the previous cue and disposal is idempotent', () => {
  const events: string[] = [];
  let id = 0;
  const cue = createLearningCueController(() => {
    const current = ++id; events.push('start' + current);
    return () => events.push('cancel' + current);
  });
  cue.update(0, false);
  cue.update(1, false);
  cue.update(2, false);
  cue.update(3, false);
  cue.stop(); cue.stop();
  assert.deepEqual(events, ['start1', 'cancel1', 'start2', 'cancel2', 'start3', 'cancel3']);
});

test('reduction stops a running cue, tracks new values silently and does not replay on restoration', () => {
  let starts = 0, cancels = 0;
  const cue = createLearningCueController(() => { starts++; return () => { cancels++; }; });
  cue.update('A', false); cue.update('B', false);
  cue.update('B', true);
  assert.equal(cancels, 1);
  cue.update('C', true); cue.update('C', false);
  assert.equal(starts, 1);
  cue.update('D', false);
  assert.equal(starts, 2);
  cue.stop();
  assert.equal(cancels, 2);
});

test('the visual cue animates only decorative opacity, once for 200ms, and cancels once', () => {
  let recorded: Parameters<HTMLElement['animate']> | undefined, cancels = 0;
  const target = { isConnected: true, animate(...args: Parameters<HTMLElement['animate']>) {
    recorded = args; return { cancel() { cancels++; } } as Animation;
  } };
  withEnvironment({ window: undefined, document: undefined }, () => {
    const stop = playLearningCue(target);
    assert.deepEqual(recorded, [[{ opacity: 0.65 }, { opacity: 0 }], { duration: 200, easing: 'ease-out', iterations: 1, fill: 'none' }]);
    stop(); stop();
    assert.equal(cancels, 1);
  });
});

test('cue playback checks current device/site reduction and document visibility before invoking animation', () => {
  let calls = 0;
  const target = { isConnected: true, animate() { calls++; return { cancel() {} } as Animation; } };
  for (const saved of [false, true]) for (const system of [false, true]) for (const hidden of [false, true]) {
    calls = 0;
    withEnvironment({ window: { matchMedia: () => ({ matches: system }) }, document: { hidden, documentElement: { dataset: { geMotion: saved ? 'reduced' : 'full' } } } }, () => {
      playLearningCue(target)();
      assert.equal(calls, saved || system || hidden ? 0 : 1);
    });
  }
});

test('unavailable animation support, detached elements and API failure preserve a usable fallback', () => {
  let calls = 0;
  const detached = { isConnected: false, animate() { calls++; return {} as Animation; } };
  const unsupported = { isConnected: true, animate: undefined } as unknown as Pick<HTMLElement, 'animate' | 'isConnected'>;
  const blocked = { isConnected: true, animate() { calls++; throw new Error('animation unavailable'); } };
  withEnvironment({ window: undefined, document: undefined }, () => {
    for (const target of [null, detached, unsupported, blocked]) assert.doesNotThrow(() => playLearningCue(target)());
    assert.equal(calls, 1);
  });
});
