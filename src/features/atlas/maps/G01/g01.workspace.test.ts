import test from 'node:test';
import assert from 'node:assert/strict';
import { searchG01Places } from './g01.searchIndex';
import { getG01SearchKeyAction } from './g01.searchNavigation';
import { observeG01MapSize } from './g01.observeMapSize';

test('map search can reopen after Escape, wrap through actual results and select with Enter', () => {
  const results = searchG01Places('Châu Á', 6);
  assert.ok(results.length > 1);
  const first = getG01SearchKeyAction('ArrowDown', results.length, 0, false);
  assert.deepEqual(first, { type: 'move', index: 0 });
  assert.deepEqual(getG01SearchKeyAction('ArrowUp', results.length, 0, true), { type: 'move', index: results.length - 1 });
  assert.deepEqual(getG01SearchKeyAction('ArrowDown', results.length, results.length - 1, true), first);
  assert.deepEqual(getG01SearchKeyAction('End', results.length, 0, true), { type: 'move', index: results.length - 1 });
  assert.deepEqual(getG01SearchKeyAction('Home', results.length, 3, true), first);
  assert.deepEqual(getG01SearchKeyAction('Escape', results.length, 2, true), { type: 'close' });
  assert.equal(getG01SearchKeyAction('Enter', results.length, 2, false), null);
  assert.deepEqual(getG01SearchKeyAction('ArrowUp', results.length, 2, false), { type: 'move', index: results.length - 1 });
  const pick = getG01SearchKeyAction('Enter', results.length, results.length - 1, true);
  assert.ok(pick?.type === 'select' && results[pick.index]);
});

test('map search handles disappearing results and leaves text editing and Tab to the input', () => {
  for (const key of ['ArrowUp', 'ArrowDown', 'Enter', 'Home', 'End']) assert.equal(getG01SearchKeyAction(key, 0, 5, true), null);
  assert.deepEqual(getG01SearchKeyAction('Escape', 0, 5, true), { type: 'close' });
  assert.equal(getG01SearchKeyAction('Escape', 0, 5, false), null);
  for (const key of ['Home', 'End', 'Tab', 'a', 'Backspace']) assert.equal(getG01SearchKeyAction(key, 6, 0, false), null);
  assert.equal(getG01SearchKeyAction('Tab', 6, 0, true), null);
  assert.deepEqual(getG01SearchKeyAction('Enter', 1, 5, true), { type: 'select', index: 0 });
  assert.deepEqual(getG01SearchKeyAction('Enter', 1, -1, true), { type: 'select', index: 0 });
});

function sizeHarness(withObserver: boolean, run: (h: {
  frames: Map<number, FrameRequestCallback>;
  events: Map<string, EventListener>;
  observed: unknown[];
  disconnected: () => boolean;
  triggerObserver: () => void;
}) => void) {
  const previous = new Map(['window', 'document', 'ResizeObserver'].map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  const frames = new Map<number, FrameRequestCallback>();
  const events = new Map<string, EventListener>();
  const observed: unknown[] = [];
  let nextFrame = 0, disconnected = false, trigger = () => {};
  const eventTarget = (prefix: string) => ({
    addEventListener: (key: string, listener: EventListener) => events.set(prefix + key, listener),
    removeEventListener: (key: string, listener: EventListener) => { if (events.get(prefix + key) === listener) events.delete(prefix + key); },
  });
  Object.defineProperty(globalThis, 'window', { configurable: true, value: {
    ...eventTarget('window:'),
    requestAnimationFrame: (callback: FrameRequestCallback) => { frames.set(++nextFrame, callback); return nextFrame; },
    cancelAnimationFrame: (id: number) => frames.delete(id),
  } });
  Object.defineProperty(globalThis, 'document', { configurable: true, value: eventTarget('document:') });
  Object.defineProperty(globalThis, 'ResizeObserver', { configurable: true, value: withObserver ? class {
    constructor(callback: () => void) { trigger = callback; }
    observe(element: HTMLElement) { observed.push(element); }
    disconnect() { disconnected = true; }
  } : undefined });
  try { run({ frames, events, observed, disconnected: () => disconnected, triggerObserver: () => trigger() }); }
  finally {
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
}

test('map size changes coalesce into one invalidation and cleanup removes queued work and listeners', () => {
  sizeHarness(true, h => {
    let invalidations = 0;
    const element = {} as HTMLElement;
    const stop = observeG01MapSize(element, () => invalidations++);
    assert.deepEqual(h.observed, [element]);
    h.triggerObserver();
    h.events.get('window:resize')!(new Event('resize'));
    h.events.get('document:fullscreenchange')!(new Event('fullscreenchange'));
    assert.equal(h.frames.size, 1);
    const frame = [...h.frames.values()][0]; h.frames.clear(); frame(0);
    assert.equal(invalidations, 1);
    h.triggerObserver();
    const queued = [...h.frames.values()][0];
    stop();
    assert.equal(h.frames.size, 0);
    assert.equal(h.events.size, 0);
    assert.ok(h.disconnected());
    queued(0); h.triggerObserver();
    assert.equal(invalidations, 1);
    assert.equal(h.frames.size, 0);
  });
});

test('map size tracking retains resize and fullscreen fallbacks without ResizeObserver', () => {
  sizeHarness(false, h => {
    let invalidations = 0;
    const stop = observeG01MapSize({} as HTMLElement, () => invalidations++);
    for (const key of ['window:resize', 'document:fullscreenchange']) {
      const frame = [...h.frames.values()][0]; h.frames.clear(); frame(0);
      h.events.get(key)!(new Event(key));
      assert.equal(h.frames.size, 1);
    }
    const frame = [...h.frames.values()][0]; h.frames.clear(); frame(0);
    assert.equal(invalidations, 3);
    stop();
    assert.equal(h.events.size, 0);
  });
});
