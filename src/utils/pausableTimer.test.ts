import assert from 'node:assert/strict';
import test from 'node:test';
import { createPausableTimer } from './pausableTimer';

function fakeClock() {
  let now = 0, next = 0;
  const tasks = new Map<number, { at: number; callback: () => void }>();
  return {
    clock: { now: () => now, schedule(callback: () => void, delay: number) { const id = ++next; tasks.set(id, { at: now + delay, callback }); return id; }, cancel(id: unknown) { tasks.delete(id as number); } },
    advance(ms: number) {
      const end = now + ms;
      while (true) {
        const task = [...tasks].filter(([, item]) => item.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
        if (!task) break;
        now = task[1].at; tasks.delete(task[0]); task[1].callback();
      }
      now = end;
    },
    pending: () => tasks.size,
  };
}

test('notice expires once after six seconds of unpaused reading time', () => {
  const time = fakeClock(); let calls = 0;
  const timer = createPausableTimer(() => calls++, 6000, time.clock);
  time.advance(5999); assert.equal(calls, 0);
  time.advance(1); assert.equal(calls, 1);
  timer.resume('pointer'); time.advance(6000);
  assert.equal(calls, 1); assert.equal(time.pending(), 0);
});

test('pointer leave cannot resume a notice still focused or in a hidden tab', () => {
  const time = fakeClock(); let calls = 0;
  const timer = createPausableTimer(() => calls++, 6000, time.clock);
  time.advance(2000); timer.pause('pointer');
  time.advance(1000); timer.pause('focus'); timer.pause('hidden');
  timer.resume('pointer'); time.advance(60000); assert.equal(calls, 0);
  timer.resume('hidden'); time.advance(60000); assert.equal(calls, 0);
  timer.resume('focus'); time.advance(3999); assert.equal(calls, 0);
  time.advance(1); assert.equal(calls, 1);
});

test('duplicate enter events preserve remaining time and need one matching leave', () => {
  const time = fakeClock(); let calls = 0;
  const timer = createPausableTimer(() => calls++, 6000, time.clock);
  time.advance(1000); timer.pause('pointer'); time.advance(2000); timer.pause('pointer');
  timer.resume('pointer'); timer.resume('pointer');
  time.advance(4999); assert.equal(calls, 0);
  time.advance(1); assert.equal(calls, 1);
});

test('replacing or dismissing a paused notice cancels its old expiration', () => {
  const time = fakeClock(); const expired: string[] = [];
  const old = createPausableTimer(() => expired.push('old'), 6000, time.clock);
  time.advance(5900); old.pause('focus'); old.cancel(); old.resume('focus');
  const replacement = createPausableTimer(() => expired.push('new'), 6000, time.clock);
  time.advance(100); assert.deepEqual(expired, []);
  replacement.cancel(); time.advance(60000);
  assert.deepEqual(expired, []); assert.equal(time.pending(), 0);
});
