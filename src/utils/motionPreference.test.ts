import assert from 'node:assert/strict';
import test from 'node:test';
import { initializeMotionPreference, isMotionReduced, systemReducesMotion } from './motionPreference';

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

test('former website opt-out values cannot turn off default animation or change stored learning data', () => {
  for (const value of ['true', 'false', null, 'invalid']) {
    const saved=new Map([['geoeasy_reduce_motion',value],['geoeasy_learning_progress_v1','KEEP']]);
    let reads=0,writes=0;const root={dataset:{geMotion:'reduced'}};
    withEnvironment({localStorage:{getItem(key:string){reads++;return saved.get(key);},setItem(){writes++;},removeItem(){writes++;}},window:{matchMedia:()=>({matches:false})},document:{documentElement:root}},()=>{
      assert.equal(initializeMotionPreference(),false);assert.equal(root.dataset.geMotion,'full');assert.equal(isMotionReduced(),false);
      assert.equal(reads,0);assert.equal(writes,0);assert.equal(saved.get('geoeasy_reduce_motion'),value);assert.equal(saved.get('geoeasy_learning_progress_v1'),'KEEP');
    });
  }
});

test('unavailable preference storage does not prevent page initialization', () => {
  withEnvironment({ localStorage: undefined, window: undefined, document: undefined }, () => {
    assert.equal(initializeMotionPreference(), false);
    assert.equal(systemReducesMotion(), false);
    assert.equal(isMotionReduced(), false);
  });
});

test('only device accessibility reduction determines initial animation regardless of a former saved choice', () => {
  for (const saved of [false, true]) for (const system of [false, true]) {
    const root = { dataset: {} as Record<string, string> };
    withEnvironment({
      localStorage: { getItem: () => String(saved) },
      window: { matchMedia: () => ({ matches: system }) }, document: { documentElement: root },
    }, () => {
      assert.equal(initializeMotionPreference(), system);
      assert.equal(root.dataset.geMotion, system ? 'reduced' : 'full');
      assert.equal(isMotionReduced(), system);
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
