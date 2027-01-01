// Upgrade only the original, unedited classroom example. User-made data needs an explicit choice.
import { isLegacySet, initialRooms } from './seed.mjs';
import { context } from './api.mjs';
import { localDatabase } from './local.mjs';

export function inspectExample(db) {
  const sql = localDatabase(db);
  const rows = (table) => sql.prepare('SELECT * FROM ' + table).all().results;
  const rooms = rows('classrooms');
  if (!rooms.length && !rows('pupils').length && !rows('tasks').length && !rows('media').length) return 'new';
  if (!isLegacySet(rooms)) return 'custom';

  const people = rows('pupils');
  const tasks = rows('tasks');
  const journals = rows('journal');
  const files = rows('media');
  const roster = rows('roster');
  const attempts = rows('attempts');
  const start = people[0]?.created;
  const simulated =
    people.length === 152 &&
    people.every(
      (p) =>
        p.demo === 1 &&
        !p.pass &&
        !p.disabled &&
        p.created === start &&
        /^hs\d+$/.test(p.id) &&
        p.username === 'mau' + p.id.slice(2) &&
        p.name === 'Học sinh mẫu ' + p.id.slice(2).padStart(3, '0'),
    ) &&
    tasks.length === 4 &&
    tasks.every((t) => ['model', 'practice', 'outline', 'paper'].includes(t.id) && !t.closed) &&
    journals.length === 9 &&
    journals.every((j) => /^log[0-8]$/.test(j.id) && j.updated === start - Number(j.id.slice(3)) * 300000) &&
    roster.length === 152 &&
    roster.every((r) => r.updated === start) &&
    attempts.length === 26 &&
    attempts.every((a) => /^(practice|model)hs\d+$/.test(a.id) && !a.manual && !a.comment && !a.upload) &&
    files.length === 1 &&
    files[0].name === 'De-mau-10.pdf' &&
    files[0].owner === 'teacher' &&
    files[0].created === start &&
    !rows('study').length &&
    !rows('grade_log').length &&
    !rows('devices').length;
  return simulated ? 'sample' : 'custom';
}

export function newWorkspace(SQL, schema) {
  const db = new SQL.Database();
  try {
    db.run(schema);
    const env = { DB: localDatabase(db) };
    env.DB.batch(initialRooms(context(env)));
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}
