import test from 'node:test';
import assert from 'node:assert/strict';
import { context, endpoint } from './api.mjs';
import { localEnv } from './dev.mjs';
import { createClasses } from './seed.mjs';
import { roomSummary } from '../src/features/classroom/workflow.ts';

const titles = ['6A1', '6A2', '7A1', '7A2', '8A1', '8A2', '9A1', '9A2', '10B'];
const origin = 'https://classroom.invalid';

function client(env, owner) {
  let cookie = '';
  return async (action, body, expected = 200) => {
    const res = await endpoint(
      new Request(origin + '/api/class/' + action, {
        method: body === undefined ? 'GET' : 'POST',
        headers: {
          origin,
          cookie,
          'content-type': 'application/json',
          'x-geoeasy': 'classroom',
          ...(owner
            ? { 'oai-authenticated-user-email': env.TEACHER_EMAIL, 'oai-authenticated-user-id': 'owner' }
            : {}),
        },
        body: JSON.stringify(body),
      }),
      env,
    );
    cookie = res.headers.get('set-cookie')?.split(';')[0] || cookie;
    const data = await res.json();
    assert.equal(res.status, expected, action + ' ' + (data.error || ''));
    return data;
  };
}

test('Teacher opens nine empty classes once. Each code, ID and grade is independent.', async () => {
  const env = localEnv(),
    guest = client(env, false),
    teacher = client(env, true);
  assert.deepEqual((await guest('state')).rooms, []);
  await guest('createClasses', {}, 401);
  assert.equal(context(env).one('SELECT COUNT(*) n FROM classrooms').n, 0);
  const initial = await teacher('state');
  assert.deepEqual(
    initial.rooms.map((r) => r.title),
    titles,
  );
  assert.deepEqual(
    initial.rooms.map((r) => r.grade),
    [6, 6, 7, 7, 8, 8, 9, 9, 10],
  );
  assert.equal(new Set(initial.rooms.map((r) => r.id)).size, 9);
  assert.equal(new Set(initial.rooms.map((r) => r.code)).size, 9);
  for (const r of initial.rooms) {
    assert.equal(r.year, 2026);
    assert.equal(r.archived, 0);
    assert.match(r.code, /^[A-F0-9]{9}$/);
    const s = roomSummary(initial, r);
    assert.deepEqual([s.people.length, s.pending, s.ungraded, s.missing, s.assigned], [0, 0, 0, 0, 0]);
  }
  for (const key of ['people', 'members', 'logs', 'tasks', 'targets', 'attempts', 'notices'])
    assert.deepEqual(initial[key], []);
  for (const action of ['sample', 'createClasses']) await teacher(action, {});
  assert.deepEqual((await teacher('state')).rooms, initial.rooms);
  const other = await client(localEnv(), true)('state');
  assert.notEqual(other.rooms[0].code, initial.rooms[0].code);
});

test('Enrollment and teaching records survive reload and a stale v117 initialization request', async () => {
  const env = localEnv(),
    student = client(env, false),
    teacher = client(env, true);
  const room = (await teacher('state')).rooms.find((r) => r.title === '10B');
  await student('register', {
    code: room.code,
    username: 'student10',
    name: 'Hồ sơ thử',
    pass: 'fixture-only-10',
  });
  const pupil = (await student('me')).user.id;
  await student('sample', {}, 403);
  await teacher('review', { room: room.id, pupils: [pupil], approve: true });
  await teacher('journal', {
    room: room.id,
    day: '2027-01-01',
    lesson: 'geo10-b18',
    periods: 1,
    section: '',
    plan: '',
    actual: 'Mục 1',
    note: '',
    reason: '',
  });
  await teacher('sample', {});
  const after = await teacher('state');
  assert.equal(after.people.length, 1);
  assert.equal(after.members[0].status, 'active');
  assert.equal(after.logs[0].room, room.id);
  assert.deepEqual(
    (await student('state')).rooms.map((r) => r.title),
    ['10B'],
  );
});

test('Room creation rolls back on a duplicate code and respects a custom year', async () => {
  const ctx = context(localEnv());
  await assert.rejects(createClasses({ ...ctx, code: () => 'DUPLICATE' }));
  assert.equal(ctx.one('SELECT COUNT(*) n FROM classrooms').n, 0);
  ctx.run("INSERT INTO classrooms VALUES ('custom','11A',11,2027,'ABC',0)");
  await createClasses(ctx);
  assert.deepEqual(
    (await ctx.all('SELECT title FROM classrooms')).map((r) => r.title),
    ['11A'],
  );
});
