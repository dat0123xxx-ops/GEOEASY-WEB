import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import initSQL from 'sql.js';
import { localCall, localDatabase } from './local.mjs';
import { context } from './api.mjs';
import { sample } from './legacy.fixture.mjs';
import { inspectExample, newWorkspace } from './upgrade.mjs';
import { classRows, markingQueue } from '../src/features/classroom/workflow.ts';

const SQL = await initSQL();
const schema = readFileSync('drizzle/0000_classroom.sql', 'utf8');
const samplePdf = new Uint8Array(readFileSync('classroom/demo/De-mau-10.pdf'));
async function demo(withLegacy = false) {
  let bytes, session;
  const objects = new Map();
  const files = {
    put: (key, value) => objects.set(key, value),
    get: (key) => (objects.has(key) ? { body: objects.get(key) } : null),
    delete: (key) => objects.delete(key),
  };
  if (withLegacy) {
    const db = new SQL.Database();
    db.run(schema);
    await sample(context({ DB: localDatabase(db), BUCKET: files, DEMO_PDF: samplePdf }));
    bytes = db.export();
    db.close();
  }
  return async (path, body, expect = 200) => {
    const db = new SQL.Database(bytes);
    if (!bytes) db.run(schema);
    try {
      const { response, next } = await localCall({ db, files, session }, path, body);
      bytes = db.export();
      session = next ?? session;
      assert.equal(response.status, expect, path);
      if (response.headers.get('content-type') === 'application/pdf')
        return new Uint8Array(await response.arrayBuffer());
      return response.json();
    } finally {
      db.close();
    }
  };
}
test('Static build isolates demo workspaces and retains the assignment and grading queue after reload', async () => {
  const act = await demo(true),
    other = await demo();
  const first = await act('state');
  assert.equal(first.rooms.length, 9);
  assert.equal(first.members.filter((m) => m.status === 'active').length, 150);
  assert.equal((await other('state')).rooms.length, 9);
  assert.equal((await other('state')).people.length, 0);
  const rooms = first.rooms.filter((r) => r.grade === 10).map((r) => r.id);
  const { id } = await act('publish', {
    rooms,
    pupils: null,
    title: 'Bài mẫu',
    kind: 'practice',
    instructions: '',
    due: Date.now() + 86400000,
    settings: { policy: 'best', limit: 0, tf: 'even' },
    questions: [{ type: 'essay', prompt: 'Câu mẫu', points: 10 }],
  });
  const rows = (s) => s.rooms.flatMap((r) => classRows(s, r));
  const current = rows(await act('state'));
  assert.deepEqual(
    rooms.map((room) => current.filter((r) => r.task.id === id && r.room.id === room).length),
    [17, 17],
  );
  const queue = markingQueue(current);
  assert.equal(queue.length, 9);
  for (const { a } of queue.slice(0, 2))
    await act('grade', { id: a.id, marks: [null, 3], score: 8, comment: 'Thử chấm' });
  assert.equal(markingQueue(rows(await act('state'))).length, 7);
  assert.equal((await other('state')).attempts.length, 0);
});

test('Static classroom switches role, reopens the PDF and draft, submits and shows feedback after closing', async () => {
  const act = await demo(true);
  const teacher = await act('state'),
    task = 'paper';
  const material = teacher.tasks.find((t) => t.id === task).material;
  await act('viewAs', { pupil: 'hs1' });
  assert.equal((await act('me')).role, 'pupil');
  await act('file/' + material, undefined, 404);
  const { id } = await act('start', { task });
  assert.deepEqual(await act('file/' + material), samplePdf);
  const draft = { task, id, answers: ['B', 'FTTF', '1200', 'Bài làm thử'], revision: 0 };
  await act('save', draft);
  assert.deepEqual((await act('state')).attempts.find((a) => a.id === id).answers, draft.answers);
  await act('submit', { ...draft, revision: 1 });
  assert.equal((await act('state')).attempts.find((a) => a.id === id).score, null);
  await act('teacher', {});
  await act('grade', { id, marks: [null, null, null, 2], score: 10, comment: 'Tốt' });
  await act('close', { task });
  await act('viewAs', { pupil: 'hs1' });
  const graded = (await act('state')).attempts.find((a) => a.id === id);
  assert.equal(graded.score, 10);
  assert.equal(graded.comment, 'Tốt');
});
test('Demo sign-up and file selection operate only on the local sample', async () => {
  const act = await demo();
  const room = (await act('state')).rooms[0];
  const { id } = await act('upload?name=mau.pdf', new Blob([samplePdf], { type: 'application/pdf' }));
  assert.deepEqual(await act('file/' + id), samplePdf);
  await act('logout', {});
  assert.equal((await act('me')).role, 'guest');
  await act('register', {
    name: 'Học sinh giả định',
    username: 'example12',
    pass: 'demo-only-test',
    code: room.code,
  });
  const me = await act('me');
  assert.equal(me.role, 'pupil');
  await act('file/' + id, undefined, 404);
  await act('teacher', {});
  await act('review', { room: room.id, pupils: [me.user.id], approve: true });
  assert.equal((await act('state')).members.find((m) => m.pupil === me.user.id).status, 'active');
});

test('Public v117 upgrades only untouched fixtures and gives every new profile an empty roster', async () => {
  const old = new SQL.Database();
  old.run(schema);
  const files = new Map();
  const ctx = context({
    DB: localDatabase(old),
    BUCKET: { put: (k, v) => files.set(k, v) },
    DEMO_PDF: samplePdf,
  });
  assert.equal(inspectExample(old), 'new');
  await sample(ctx);
  assert.equal(inspectExample(old), 'sample');
  const { response } = await localCall({ db: old, files }, 'state');
  const snapshot = await response.json();
  assert.equal(snapshot.people.length, 152);
  assert.equal(inspectExample(old), 'sample');
  ctx.run("UPDATE journal SET updated=updated+1 WHERE id='log1'");
  assert.equal(inspectExample(old), 'custom');
  ctx.run("UPDATE journal SET updated=updated-1 WHERE id='log1'");
  ctx.run("INSERT INTO study VALUES ('hs1','importChoice','{}',1)");
  assert.equal(inspectExample(old), 'custom');
  ctx.run('DELETE FROM study');
  ctx.run("INSERT INTO pupils (id,username,name,created) VALUES ('user','custom','Custom',123)");
  assert.equal(inspectExample(old), 'custom');
  const fresh = newWorkspace(SQL, schema);
  const first = await (await localCall({ db: fresh, files }, 'state')).response.json();
  assert.deepEqual(
    first.rooms.map((r) => r.title),
    ['6A1', '6A2', '7A1', '7A2', '8A1', '8A2', '9A1', '9A2', '10B'],
  );
  assert.ok(first.rooms.every((r) => !snapshot.rooms.some((x) => x.code === r.code || x.id === r.id)));
  assert.equal(
    first.people.length +
      first.logs.length +
      first.members.length +
      first.attempts.length +
      first.tasks.length,
    0,
  );
  assert.equal(inspectExample(fresh), 'custom');
  old.close();
  fresh.close();
});
