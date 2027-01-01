import test from 'node:test';
import assert from 'node:assert/strict';
import { localEnv } from './dev.mjs';
import { context, endpoint } from './api.mjs';
import { sample } from './legacy.fixture.mjs';
import { evaluate, taskContent } from './rules.mjs';
import { classWork } from '../src/features/classroom/api.ts';
import { rowState, selectMark, studySlots } from '../src/features/classroom/types.ts';
import { excel } from '../src/features/classroom/export.ts';
import { unzipSync, strFromU8 } from 'fflate';
const origin = 'https://demo.invalid';
const time = Date.parse('2026-12-30T09:00:00+07:00');
function setup() {
  const env = localEnv();
  const clock = { now: time };
  const client = (owner = false) => {
    let cookie = '';
    const request = async (name, b, expect = 200, extra = {}) => {
      const binary = b instanceof Uint8Array;
      const res = await endpoint(
        new Request(origin + '/api/class/' + name, {
          method: b === undefined ? 'GET' : 'POST',
          headers: {
            ...(owner
              ? { 'oai-authenticated-user-id': 'demo', 'oai-authenticated-user-email': env.TEACHER_EMAIL }
              : {}),
            ...(binary ? { 'content-length': String(b.length) } : {}),
            cookie,
            'x-geoeasy': 'classroom',
            origin,
            'content-type': binary ? 'application/octet-stream' : 'application/json',
            ...extra,
          },
          body: binary ? b : JSON.stringify(b),
        }),
        env,
        () => {},
        clock.now,
      );
      if (res.headers.has('set-cookie')) cookie = res.headers.get('set-cookie').split(';')[0];
      const data = res.headers.get('content-type')?.includes('json') ? await res.json() : await res.text();
      assert.equal(res.status, expect, name + ' ' + (data?.error || ''));
      return data;
    };
    return request;
  };
  return { env, clock, client, teacher: client(true), legacy: () => sample(context(env, () => {}, clock.now)) };
}
const register = { username: 'test6789', name: 'Học sinh giả định', pass: 'not-a-real-secret-123' };
const short = {
  prompt: 'Trả lời',
  answer: '12,5|mười hai phẩy năm',
  why: 'Diễn giải',
  points: 10,
  type: 'short',
};
const draft = {
  kind: 'exam',
  title: 'Kiểm tra mẫu',
  instructions: '',
  settings: { tf: 'even', limit: 1, policy: 'best', opens: time },
  questions: [short],
  due: time + 7200000,
};
async function course() {
  const c = setup(),
    s = c.client(),
    { teacher: g } = c;
  const { id: room } = await g('createRoom', { title: '10A', year: 2026, grade: 10 });
  const { code } = (await g('state')).rooms[0];
  await s('register', { ...register, code });
  const pupil = (await s('me')).user.id;
  await g('review', { room, pupils: [pupil], approve: true });
  const publish = async (settings) =>
    (await g('publish', { ...draft, rooms: [room], pupils: null, ...settings })).id;
  return { ...c, s, g, pupil, room, publish, code };
}
test('Private roster, batch approval, QR code rotation, transfer and new academic year', async () => {
  const { g, s, pupil, room, client, publish, code } = await course();
  const guest = client();
  assert.equal((await guest('state')).rooms.length, 0);
  await guest('teacher', {}, 403);
  await g('createRoom', { title: 'X', grade: 9, year: 2026 }, 403, { origin: 'https://other.invalid' });
  await s('createRoom', { title: 'X', grade: 9, year: 2026 }, 403);
  const task = await publish({});
  const { id } = await s('start', { task });
  await s('submit', { id, revision: 0, task, answers: ['12.50'] });
  const { id: room2 } = await g('createRoom', { title: '10B', grade: 10, year: 2026 });
  await g('code', { room: room2 });
  const code2 = (await g('state')).rooms.find((r) => r.id === room2).code;
  await s('join', { code: code2 });
  const guest2 = client();
  await guest2('register', { ...register, username: 'test2', code: code2 });
  const pupil2 = (await guest2('me')).user.id;
  assert.equal((await guest2('state')).tasks.length, 0);
  await guest2('start', { task }, 403);
  await g('review', { room: room2, pupils: [pupil, pupil2], approve: true });
  const db = await g('state');
  const r2 = db.rooms.find((x) => x.id === room2);
  assert.equal(db.members.filter((x) => x.room === room2 && x.status === 'active').length, 2);
  assert.deepEqual(
    classWork(db, r2).map((x) => x.task.id),
    [task],
  );
  assert.equal(db.attempts[0].score, 10);
  assert.equal(
    (await s('state')).rooms.some((r) => r.code),
    false,
  );
  const { id: newRoom } = await g('createRoom', { title: '11B', grade: 11, year: 2027, from: room2 });
  const after = await g('state');
  assert.equal(after.members.filter((x) => x.room === newRoom).length, 2);
  assert.equal(after.rooms.find((x) => x.id === room2).archived, 1);
  assert.equal(
    classWork(
      after,
      after.rooms.find((x) => x.id === newRoom),
    ).length,
    0,
  );
  await g('code', { room });
  await s('join', { code }, 400);
});
test('Reset code is single use, sessions are revoked, owner-only actions remain private', async () => {
  const { s, g, pupil, client } = await course();
  const { key } = await g('resetCode', { pupil });
  const data = { ...register, pass: 'test-password-only', reset: key };
  await client()('reset', data);
  await client()('reset', data, 400);
  assert.equal((await s('me')).role, 'guest');
  await s('login', register, 401);
  await s('login', data);
  assert.equal((await s('me')).role, 'pupil');
  await g('disable', { pupil, disabled: true });
  assert.equal((await s('me')).role, 'guest');
  await s('login', data, 401);
});
test('Shared exam window, resumable draft, stale tab, no automatic submission, private answer key', async () => {
  const { g, s, publish, clock } = await course();
  const task = await publish({ settings: { ...draft.settings, opens: time + 1000 } });
  await s('start', { task }, 409);
  clock.now += 1001;
  assert.deepEqual((await s('state')).tasks[0].questions, []);
  const { id } = await s('start', { task });
  const initial = await s('state');
  assert.equal(initial.tasks[0].questions[0].answer, undefined);
  assert.equal(initial.attempts[0].deadline, draft.due);
  const req = { id, task, answers: ['12.5'], revision: 0 };
  await s('save', req);
  await s('submit', req, 409);
  assert.equal((await s('start', { task })).id, id);
  assert.deepEqual((await g('state')).attempts[0].answers, []);
  clock.now = draft.due;
  await s('submit', { ...req, revision: 1 }, 409);
  const after = await s('state');
  assert.equal(after.attempts[0].submitted, null);
  assert.equal(after.attempts[0].score, null);
  assert.equal(rowState(after.tasks[0], after.user.id, after).label, 'Chưa nộp');
  assert.equal(after.tasks[0].questions[0].answer, short.answer);
  assert.equal(after.notices.filter((n) => n.event === 'close').length, 1);
});
test('Teacher can correct a score. Only the student receives it after closing.', async () => {
  const { s, g, publish, pupil, client } = await course();
  const task = await publish({});
  const { id } = await s('start', { task });
  await s('submit', { id, task, answers: ['12.50'], revision: 0 });
  await s('start', { task }, 400);
  await g('grade', { id, score: 9.25, comment: 'Đã chấm lại' });
  const during = await s('state');
  assert.equal(during.attempts[0].score, null);
  assert.equal(during.attempts[0].comment, '');
  assert.equal(during.tasks[0].questions[0].why, undefined);
  assert.equal(
    during.notices.some((n) => n.event.startsWith('graded')),
    false,
  );
  await g('extra', { pupil, task });
  await s('start', { task });
  await g('close', { task });
  const end = await s('state');
  assert.equal(end.attempts.find((a) => a.submitted).score, 9.25);
  assert.equal(end.tasks[0].questions[0].why, short.why);
  assert.equal((await client()('state')).attempts.length, 0);
});
test('Only correct short answers complete model assignments. Self-study never submits.', async () => {
  const { s, publish, pupil } = await course();
  const data = JSON.stringify({ completedSections: { lesson: ['one'] } });
  const writes = [{ slot: studySlots[0], updated: 0, data }];
  const first = await s('self', { pupil, writes });
  assert.ok(first.updates[0]);
  assert.equal((await s('self', { pupil, writes })).updates[0], null);
  assert.equal((await s('self', {})).storage[studySlots[0]].data, data);
  const task = await publish({
    kind: 'model',
    settings: { ...draft.settings, model: '/mo-hinh-3d/hinh-thanh-ho' },
  });
  assert.equal((await s('state')).attempts.length, 0);
  for (const answer of ['khác', '12,50']) {
    const { id } = await s('start', { task });
    await s('submit', { id, task, answers: [answer], revision: 0 });
    const db = await s('state');
    assert.equal(rowState(db.tasks[0], pupil, db).finished, answer !== 'khác');
  }
});
test('Uploaded original and response are scoped to intended recipients and submitted work', async () => {
  const { g, s, client, publish, room, code, pupil } = await course();
  const body = new TextEncoder().encode('%PDF-1.7\n% synthetic');
  const { id: material } = await g('upload?name=original.pdf', body);
  const other = client();
  await other('register', { ...register, username: 'other', code });
  await g('review', { room, pupils: [(await other('me')).user.id], approve: true });
  const task = await publish({
    pupils: [pupil],
    material,
    questions: [{ prompt: 'Ảnh', type: 'file', points: 10 }],
  });
  await s('file/' + material, undefined, 404);
  const { id } = await s('start', { task });
  assert.match(await s('file/' + material), /^%PDF/);
  await other('file/' + material, undefined, 404);
  const { id: upload } = await s('upload?name=response.pdf', body);
  await s('save', { task, id, revision: 0, answers: [], upload });
  await g('file/' + upload, undefined, 404);
  await s('submit', { task, id, revision: 1, answers: [], upload });
  assert.match(await g('file/' + upload), /^%PDF/);
  await other('file/' + upload, undefined, 404);
  assert.equal((await g('state')).attempts[0].score, null);
});
test('Mixed marks, T/F scaling, numeric equivalents, attempts and per-task resubmission rules', async () => {
  const mixed = {
    questions: [
      { type: 'choice', answer: 'A', points: 2 },
      { type: 'tf', answer: 'TFTF', points: 4 },
      { ...short, points: 4 },
    ],
    settings: { tf: 'scale' },
  };
  assert.equal(evaluate(mixed, ['A', 'TFTT', '+012.500']).score, 8);
  mixed.settings.tf = 'even';
  assert.equal(evaluate(mixed, ['A', 'TFTT', 'MƯỜI HAI PHẨY NĂM']).score, 9);
  assert.equal(evaluate(mixed, ['A', 'TFTT', '12,5 km']).score, 5);
  mixed.questions.push({ type: 'essay', points: 1 });
  assert.equal(evaluate(mixed, []).score, null);
  const list = [3, 9, 6].map((score, seq) => ({ score, seq, submitted: time }));
  for (const [policy, n] of Object.entries({ first: 3, last: 6, best: 9 }))
    assert.equal(selectMark({ settings: { policy } }, list).score, n);
  assert.throws(() => taskContent({ ...draft, questions: [{ ...short, points: 1 }] }, time, 10));
  const { s, publish } = await course();
  const task = await publish({ kind: 'practice' });
  const { id } = await s('start', { task });
  await s('submit', { task, id, revision: 0, answers: ['1'] });
  await s('start', { task }, 400);
});
test('Nine sample classes, journal, late/missing report and Excel for class 10A1', async () => {
  const { teacher: g, legacy } = setup();
  await legacy();
  await legacy();
  const db = await g('state');
  assert.equal(db.rooms.length, 9);
  assert.equal(db.people.length, 152);
  assert.equal(db.members.filter((m) => m.status === 'active').length, 150);
  const r = db.rooms.find((r) => r.id === 'room0');
  const workbook = unzipSync(excel(db, r));
  assert.equal(Object.keys(workbook).filter((x) => x.includes('worksheets/sheet')).length, 5);
  assert.match(strFromU8(workbook['xl/worksheets/sheet3.xml']), /Học sinh mẫu 001/);
  assert.equal(db.logs.length, 9);
});
test('PDF sample and manual question marks stay hidden until close', async () => {
  const { teacher: g, client, legacy } = setup();
  await legacy();
  const pupil = client(true);
  await pupil('viewAs', { pupil: 'hs1' });
  const task = 'paper';
  const { id } = await pupil('start', { task });
  const { tasks } = await pupil('state');
  const paper = tasks.find((t) => t.id === task);
  assert.equal(paper.questions.length, 4);
  assert.equal(paper.mime, 'application/pdf');
  assert.equal(paper.questions[2].answer, undefined);
  await pupil('submit', { id, revision: 0, task, answers: ['B', 'FTTF', '1200', 'Nhiệt và ẩm thay đổi.'] });
  const a = (await g('state')).attempts.find((a) => a.id === id);
  assert.equal(a.subtotal, 8);
  assert.equal(a.score, null);
  const marks = [null, null, null, 1.5];
  await g('grade', { id, score: 10, marks: [null, null, null, 3], comment: '' }, 400);
  await g('grade', { id, score: 9.5, marks, comment: 'Đã xem' });
  assert.equal((await pupil('state')).attempts[0].marks, null);
  await g('close', { task });
  assert.deepEqual((await pupil('state')).attempts[0].marks, marks);
});
test('Outline open tracking and independent yearly classroom journals', async () => {
  const { s, g, publish, room, clock } = await course();
  const task = await publish({ kind: 'outline', questions: [], link: 'https://example.org/outline' });
  assert.equal((await g('state')).targets[0].opened, null);
  await s('open', { task });
  clock.now += 1000;
  await s('open', { task });
  assert.equal((await g('state')).targets[0].opened, time);
  await s('start', { task }, 400);
  const record = {
    room,
    lesson: 'geo10-b18',
    day: '2026-12-30',
    periods: 2,
    section: '2. Quy luật phi địa đới',
    actual: 'Địa ô',
    plan: 'Địa ô và đai cao',
    reason: 'Bù tiết',
    note: 'Tiếp tục đai cao',
  };
  await g('journal', record);
  const before = (await g('state')).logs[0];
  await g('journal', { ...record, id: before.id, note: 'Cập nhật' });
  const logs = (await g('state')).logs;
  assert.equal(logs.length, 1);
  assert.equal(logs[0].note, 'Cập nhật');
  assert.deepEqual((await s('state')).logs, []);
});
test('Same grade and selected students only. Closed tasks cannot be restarted.', async () => {
  const { g, s, publish, room, pupil } = await course();
  const r2 = (await g('createRoom', { year: 2026, title: '10D', grade: 10 })).id;
  const r3 = (await g('createRoom', { year: 2026, title: '11D', grade: 11 })).id;
  await g('publish', { ...draft, rooms: [room, r3], pupils: null }, 400);
  const task = await publish({
    rooms: [room, r2],
    pupils: [pupil],
    kind: 'reading',
    settings: { ...draft.settings, lesson: 'geo10-b18', section: 'geo10-b18-sgk-2' },
  });
  assert.equal((await s('state')).tasks[0].settings.section, 'geo10-b18-sgk-2');
  await g('close', { task });
  await s('start', { task }, 409);
});

import {
  classRows,
  completed,
  filteredRows,
  markingQueue,
  match,
  recipientsFor,
  roomSummary,
  teacherTotal,
  weight,
  evenParts,
  parseKey,
  validQuestion,
  incomplete,
  studentWork,
} from '../src/features/classroom/workflow.ts';

test('Class filters find Vietnamese names and lessons with or without accents', () => {
  assert.equal(match('10A1 · Quy luật địa đới', '  DIA   doi  '), true);
  assert.equal(match('Học sinh mẫu 010', 'mau 010'), true);
  assert.equal(match('10A1 · Quy luật địa đới', '10a2'), false);
});

test('Answer key import validates every symbol, preserves order and groups four statements', () => {
  assert.deepEqual(parseKey('b A D,c;B', 'choice'), ['B', 'A', 'D', 'C', 'B']);
  assert.deepEqual(parseKey('A D E', 'choice'), []);
  assert.deepEqual(parseKey('sĐđS, ĐĐSS', 'tf'), ['FTTF', 'TTFF']);
  assert.deepEqual(parseKey('sĐđS, ĐĐS', 'tf'), []);
  assert.deepEqual(parseKey('SĐĐX', 'tf'), []);
  assert.deepEqual(evenParts([]), {});
  assert.equal(
    Object.values(evenParts(['choice', 'short', 'tf'])).reduce((a, b) => a + b, 0),
    10,
  );
  const q = { type: 'choice', prompt: '', options: [], answer: 'B' };
  assert.equal(validQuestion(q, true), true);
  assert.equal(validQuestion(q, false), false);
  assert.equal(validQuestion({ ...q, type: 'tf', answer: 'T-FT' }, true), false);
  assert.equal(validQuestion({ ...short, answer: ' | ' }, false), false);
});
test('The student checklist counts partial true/false groups and missing files as unfinished', () => {
  const questions = ['choice', 'tf', 'short', 'essay', 'file'].map((type) => ({ type }));
  assert.deepEqual(incomplete(questions, ['B', 'FTT-', '0', 'Nhiệt độ'], false), [1, 4]);
  assert.deepEqual(incomplete(questions, ['B', 'FTTF', '0', 'Nhiệt độ'], true), []);
  assert.deepEqual(incomplete(questions, ['B', 'FTTF', '', '  '], true), [2, 3]);
});
test('Full manual marks preserve the section total when the point value repeats', () => {
  const essay = { type: 'essay', points: 10 / 3 };
  const t = { questions: [essay, essay, essay] };
  const full = t.questions.map((q) => String(weight(q)));
  assert.deepEqual(full, ['3.33', '3.33', '3.33']);
  assert.equal(teacherTotal(t, {}, full), 10);
  assert.equal(teacherTotal(t, {}, ['3.33', '3.33', '1.5']), 8.17);
  assert.equal(teacherTotal(t, {}, ['0', '0', '0']), 0);
  const q = { type: 'essay', points: 4 / 3 };
  const mix = { questions: [{ type: 'choice', points: 6 }, q, q, q] };
  assert.equal(teacherTotal(mix, { subtotal: 6 }, ['', '1.33', '1.33', '1.33']), 10);
  assert.equal(teacherTotal(mix, { subtotal: 0 }, ['', '1.33', '1.33', '1.33']), 4);
});
test('Overview and marking queue agree across classes, exclude drafts and remove each graded attempt', async () => {
  const { teacher, client, legacy } = setup();
  await legacy();
  const student = client(true);
  await student('viewAs', { pupil: 'hs1' });
  await student('start', { task: 'paper' });
  const before = await teacher('state');
  const allRows = before.rooms.flatMap((r) => classRows(before, r));
  const queue = markingQueue(allRows);
  const stats = before.rooms.map((r) => roomSummary(before, r));
  assert.equal(
    stats.reduce((n, r) => n + r.ungraded, 0),
    queue.length,
  );
  assert.equal(queue.length, 9);
  assert.equal(new Set(queue.map((x) => x.row.room.id)).size, 2);
  assert.equal(
    filteredRows(allRows, 'missing', before.time).length,
    stats.reduce((n, r) => n + r.missing, 0),
  );
  assert.equal(filteredRows(allRows, 'late', before.time).length, 1);
  assert.equal(
    queue.some(({ a }) => !a.submitted),
    false,
  );
  assert.equal(
    allRows.filter(completed).every((r) => r.task.kind === 'outline' || r.mark),
    true,
  );
  for (const { a, row } of queue.slice(0, 2)) {
    const score = teacherTotal(row.task, a, ['', '2.5']);
    assert.equal(score, 7.5);
    await teacher('grade', { id: a.id, score, marks: [null, 2.5], comment: 'Thử chấm bài' });
  }
  const after = await teacher('state');
  const next = markingQueue(after.rooms.flatMap((r) => classRows(after, r)));
  assert.equal(next.length, 7);
  assert.equal(next[0].a.id, queue[2].a.id);
  assert.equal(next[0].a.comment, '');
  assert.equal(next[0].a.marks, null);
});
test('A shared assignment covers both 10A classes and filters one recipient in each without duplicates', async () => {
  const { teacher, legacy } = setup();
  await legacy();
  const before = await teacher('state');
  const classes = before.rooms.filter((r) => r.grade === 10);
  const rooms = classes.map((r) => r.id);
  const people = classes.flatMap((r) => recipientsFor(before, r));
  assert.equal(people.length, 34);
  const selected = classes.map((r) => recipientsFor(before, r)[0].id);
  const { id: whole } = await teacher('publish', { ...draft, rooms, pupils: null });
  const { id: individual } = await teacher('publish', { ...draft, rooms, pupils: selected });
  const after = await teacher('state');
  const rows = classes.flatMap((r) => classRows(after, r));
  assert.equal(rows.filter((r) => r.task.id === whole).length, 34);
  assert.equal(rows.filter((r) => r.task.id === individual).length, 2);
  assert.deepEqual(
    rows
      .filter((r) => r.task.id === individual)
      .map((r) => r.person.id)
      .sort(),
    selected.sort(),
  );
  await teacher('disable', { pupil: selected[0], disabled: true });
  const updated = await teacher('state');
  assert.equal(classes.flatMap((r) => recipientsFor(updated, r)).length, 33);
});
test('A resumable draft outranks an earlier deadline and is excluded from actionable work after closing', async () => {
  const { teacher, client, legacy } = setup();
  await legacy();
  const student = client(true);
  await student('viewAs', { pupil: 'hs1' });
  const { id } = await student('start', { task: 'paper' });
  await student('save', { task: 'paper', id, revision: 0, answers: ['B', 'FTT-', '1200', ''] });
  const before = await student('state');
  const first = studentWork(before, 2026)[0];
  assert.equal(first.t.id, 'paper');
  assert.equal(first.resume, true);
  assert.equal(first.todo, true);
  assert.equal(first.draft.id, id);
  assert.equal(first.draft.seq, 1);
  assert.deepEqual(incomplete(first.t.questions, first.draft.answers, false), [1, 3]);
  assert.equal(studentWork(before, 2025).length, 0);
  await teacher('close', { task: 'paper' });
  const closed = studentWork(await student('state'), 2026).find((r) => r.t.id === 'paper');
  assert.equal(closed.locked, true);
  assert.equal(closed.resume, false);
  assert.equal(closed.todo, false);
  assert.equal(closed.done, false);
});
