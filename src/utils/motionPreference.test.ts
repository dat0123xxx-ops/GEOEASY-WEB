import assert from 'node:assert/strict';
import test from 'node:test';
import { initializeMotionPreference, isMotionReduced, MOTION_STORAGE_KEY, readStoredMotion, systemReducesMotion } from './motionPreference';

function withEnvironment(values: Record<string, unknown>, run: () => void) {
  const descriptors = Object.fromEntries(Object.keys(values).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  try {
    for (const [key, value] of Object.entries(values)) Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
    run();
  } finally {
    for (const [key, descriptor] of Object.entries(descriptors)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
}

test('reads the existing boolean preference without changing its key or treating false as true', () => {
  for (const value of ['true', 'false', null, 'invalid']) {
    assert.equal(readStoredMotion({ getItem(key) { assert.equal(key, 'geoeasy_reduce_motion'); return value; } }), value === 'true');
  }
});

test('unavailable preference storage does not prevent page initialization', () => {
  assert.equal(readStoredMotion({ getItem() { throw new Error('storage blocked'); } }), false);
  withEnvironment({ localStorage: undefined, window: undefined, document: undefined }, () => {
    assert.equal(initializeMotionPreference(), false);
    assert.equal(systemReducesMotion(), false);
    assert.equal(isMotionReduced(), false);
  });
});

test('initial render respects saved reduction or device reduction, never overriding either', () => {
  for (const saved of [false, true]) for (const system of [false, true]) {
    const root = { dataset: {} as Record<string, string> };
    withEnvironment({
      localStorage: { getItem: (key: string) => key === MOTION_STORAGE_KEY ? String(saved) : null },
      window: { matchMedia: () => ({ matches: system }) }, document: { documentElement: root },
    }, () => {
      assert.equal(initializeMotionPreference(), saved || system);
      assert.equal(root.dataset.geMotion, saved || system ? 'reduced' : 'full');
      assert.equal(isMotionReduced(), saved || system);
    });
  }
});

test('device changes are respected by scroll/ripple checks before React updates the dataset', () => {
  let system = true;
  const root = { dataset: { geMotion: 'full' } };
  withEnvironment({ window: { matchMedia: () => ({ matches: system }) }, document: { documentElement: root } }, () => {
    assert.equal(isMotionReduced(), true);
    system = false; assert.equal(isMotionReduced(), false);
    root.dataset.geMotion = 'reduced'; assert.equal(isMotionReduced(), true);
  });
});
