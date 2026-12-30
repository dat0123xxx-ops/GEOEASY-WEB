import { classWork, roster } from './api';
import {
  closed,
  mastery,
  rowState,
  type Snapshot,
  type Room,
  type Task,
  type Question,
  type Format,
  type Attempt,
} from './types';

export const clean = (s: string) =>
  s
    .trim()
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ');
export const match = (s: string, query: string) => clean(s).includes(clean(query));
export const orderRooms = (a: Room, b: Room) => a.title.localeCompare(b.title, 'vi', { numeric: true });
export function recipientsFor(db: Snapshot, room: Room) {
  return roster(db, room)
    .filter((p) => !p.disabled)
    .map((p) => ({ ...p, room: room.title, roomId: room.id }));
}
export function classRows(db: Snapshot, r: Room) {
  return classWork(db, r).flatMap(({ task, people }) =>
    people.map((person) => ({ task, person, room: r, ...rowState(task, person.id, db) })),
  );
}
export type WorkRow = ReturnType<typeof classRows>[number];
export const pendingMarks = (row: WorkRow) =>
  row.history.filter((a) => a.submitted != null && a.score == null);
export const missingWork = (r: WorkRow, now: number) =>
  r.task.kind !== 'outline' && !r.mark && r.task.settings.opens <= now;
export const completed = (r: WorkRow) => (r.task.kind === 'outline' ? !!r.tr?.opened : r.finished);
export function filteredRows(rows: WorkRow[], filter: string, now: number) {
  return rows.filter((r) => {
    switch (filter) {
      case 'missing':
        return missingWork(r, now);
      case 'ungraded':
        return !!pendingMarks(r).length;
      case 'late':
        return r.late;
      case 'unopened':
        return !r.tr?.opened;
      case 'retry':
        return mastery(r.task.kind) && !!r.mark && !r.finished;
      default:
        return true;
    }
  });
}
export function markingQueue(rows: WorkRow[]) {
  return rows.flatMap((row) => pendingMarks(row).map((a) => ({ row, a })));
}
export function roomSummary(db: Snapshot, room: Room) {
  const rows = classRows(db, room).filter(
    (r) => r.task.kind !== 'outline' && r.task.settings.opens <= db.time,
  );
  return {
    r: room,
    people: roster(db, room),
    pending: roster(db, room, 'pending').length,
    log: db.logs.find((l) => l.room === room.id),
    ungraded: markingQueue(rows).length,
    missing: rows.filter((r) => !r.mark).length,
    assigned: rows.length,
  };
}

export function teacherTotal(t: Task, a: Attempt, marks: string[]) {
  const subtotal = a.subtotal ?? 0;
  // Compare against the same two-decimal input cap as the grading endpoint.
  // Full marks retain the original share, so three correct essays out of 10 earn 10.
  const sum = t.questions.reduce((n, q, i) => {
    if (q.type !== 'essay' && q.type !== 'file') return n;
    const value = Number(marks[i] || 0);
    return n + (value > 0 && value === weight(q) ? q.points : value);
  }, subtotal);
  return Math.min(10, Math.round((sum + 1e-10) * 100) / 100);
}
export const weight = (q: Question) => Math.round(q.points * 100) / 100;
export function evenParts(sections: Format[]) {
  if (!sections.length) return {};
  const v = Math.floor(100 / sections.length) / 10;
  return Object.fromEntries(
    sections.map((t, i) => [t, i === sections.length - 1 ? +(10 - v * i).toFixed(1) : v]),
  );
}
export function parseKey(s: string, type: 'choice' | 'tf') {
  const text = s.toLocaleUpperCase('vi').replace(/[\s.,;/|-]+/g, '');
  if (type === 'choice') return /^[A-D]+$/.test(text) ? [...text] : [];
  const key = text.replace(/[ĐD]/g, 'T').replace(/S/g, 'F');
  return /^(?:[TF]{4})+$/.test(key) ? key.match(/.{4}/g)! : [];
}
export function validQuestion(q: Question, paper: boolean) {
  if (!paper && !q.prompt.trim()) return false;
  if (q.type === 'short') return !!q.answer?.split('|').some((x) => x.trim());
  if (q.type === 'choice' || q.type === 'tf') {
    if (!paper && (q.options.length !== 4 || q.options.some((x) => !x.trim()))) return false;
    return (q.type === 'tf' ? /^[TF]{4}$/ : /^[A-D]$/).test(q.answer || '');
  }
  return true;
}
export function incomplete(qs: Question[], answers: string[], attached: boolean) {
  return qs.flatMap((q, i) => {
    const v = answers[i] ?? '';
    const done = q.type === 'file' ? attached : q.type === 'tf' ? /^[TF]{4}$/.test(v) : !!v.trim();
    return done ? [] : [i];
  });
}
export function studentWork(db: Snapshot, year: number, now = db.time) {
  return db.tasks
    .filter((t) => t.year === year)
    .map((t) => {
      const state = rowState(t, db.user!.id, db);
      const done = t.kind === 'outline' ? !!state.tr?.opened : state.finished;
      const early = t.settings.opens > now && !t.closed;
      const locked = t.kind !== 'outline' && closed(t, now);
      const resume = !!state.draft && !early && !locked;
      const todo = resume || (!done && !locked && !early);
      const priority = resume ? 0 : todo ? 1 : early ? 2 : !done ? 3 : 4;
      return { ...state, t, done, early, locked, resume, todo, priority };
    })
    .sort(
      (a, b) =>
        a.priority - b.priority ||
        (a.early ? a.t.settings.opens - b.t.settings.opens : a.done ? b.t.due - a.t.due : a.t.due - b.t.due),
    );
}
