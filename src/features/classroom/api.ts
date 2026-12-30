import type { Snapshot, Room, Task, Pupil } from './types';
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}
export async function call<T = any>(path: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  const { requestDemo } = await import('../../../classroom/browser.mjs');
  const response = await requestDemo(path, body, signal);
  const data = await response.json().catch(() => null);
  if (!response.ok || !data)
    throw new ApiError(data?.error || 'Chưa kết nối được với lớp. Hãy thử lại.', response.status);
  return data;
}
export const upload = (file: File) =>
  call<{ id: string; name: string; mime: string }>('upload?name=' + encodeURIComponent(file.name), file);
export async function fileUrl(id: string) {
  const { requestDemo } = await import('../../../classroom/browser.mjs');
  const response = await requestDemo('file/' + encodeURIComponent(id));
  if (!response.ok) throw Error('Không thể mở tệp ở vai trò hiện tại.');
  return URL.createObjectURL(await response.blob());
}
export function stamp(ms: number) {
  return new Date(ms).toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}
export const localDate = (ms: number) => new Date(ms + 7 * 3600000).toISOString().slice(0, 16);
export const vietTime = (value: string) => Date.parse(value + ':00+07:00');
export const yearName = (room: Room) => room.year + '–' + (room.year + 1);
export const toggle = (all: string[], v: string) =>
  all.includes(v) ? all.filter((x) => x !== v) : [...all, v];
export function roster(db: Snapshot, room: Room, status = 'active') {
  const ids = new Set(
    db.members.filter((m) => m.room === room.id && m.status === status).map((m) => m.pupil),
  );
  return db.people.filter((p) => ids.has(p.id));
}
export function classWork(db: Snapshot, room: Room) {
  const members = roster(db, room);
  const assignments = db.tasks.filter((t) => t.year === room.year);
  const targets = new Set(db.targets.map((x) => x.task + '/' + x.pupil));
  return assignments
    .map((task) => ({ task, people: members.filter((p) => targets.has(task.id + '/' + p.id)) }))
    .filter((x) => x.people.length);
}
export type Row = { task: Task; person: Pupil };
export type Controls = {
  db: Snapshot;
  run: <T = any>(fn: () => Promise<T>, success?: string) => Promise<T | undefined>;
  refresh: () => Promise<void>;
  act: (name: string, payload: any, message?: string) => Promise<any>;
  busy: boolean;
};
export type Panel = Controls & { room: Room };
