import { call } from '../features/classroom/api';
import { studySlots } from '../features/classroom/types';

type Account = { id: string; storage: Record<string, { data: string; updated: number }> };
let active: Account | undefined;
let queue = Promise.resolve();
let warning = '';
export const studyWarning = () => warning;
export const studyId = () => active?.id;
function warn(s: string) {
  warning = s;
  window.dispatchEvent(new Event('ge-study-warning'));
}
export async function initializeStudy() {
  try {
    const signal = AbortSignal.timeout(25000);
    const me = await call('me', undefined, signal);
    if (me.role !== 'pupil') return;
    active = { id: me.user.id, storage: {} };
    active = await call<Account>('self', {}, signal);
  } catch {
    warn('Chưa mở được tiến độ của lớp mẫu. Hãy tải lại trang.');
  }
}
function write(slot: string, data: string) {
  const a = active!;
  const cur = (a.storage[slot] ??= { data, updated: 0 });
  cur.data = data;
  queue = queue
    .then(async () => {
      if (warning) throw new Error(warning);
      const result = await call('self', { pupil: a.id, writes: [{ slot, data, updated: cur.updated }] });
      if (result.updates[0] == null)
        throw new Error('Tiến độ đã đổi ở thẻ khác. Tải lại trang để dùng bản mới nhất.');
      cur.updated = result.updates[0];
    })
    .catch((e) => {
      warn(e.message === 'Failed to fetch' ? 'Chưa lưu được tiến độ tự học. Kiểm tra mạng.' : e.message);
    });
}
export function studyStorage() {
  if (!active)
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : globalThis.localStorage;
  return { getItem: (slot: string) => active?.storage[slot]?.data ?? null, setItem: write };
}
function read(s: string | null | undefined) {
  try {
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}
export function importSummary() {
  if (!active || active.storage.importChoice) return;
  try {
    const [p, h, , i] = studySlots.map((slot) => read(localStorage.getItem(slot)));
    const lessons = Object.keys(p?.openedLessons || {}).length;
    const sections = Object.values(p?.completedSections || {}).flat().length;
    const quizzes = Object.keys(p?.quizResults || {}).length;
    const reviews = Array.isArray(h) ? h.length : 0,
      inquiries = Object.keys(i?.lessons || {}).length;
    if (lessons + sections + quizzes + reviews + inquiries)
      return { lessons, sections, quizzes, reviews, inquiries };
  } catch {}
}
export async function importStudy(accept: boolean) {
  if (!active) throw Error('Mở lại trang để đồng bộ.');
  if (accept) {
    const [p, h, , i] = studySlots.map((slot) => read(localStorage.getItem(slot)));
    const [q, j, , k] = studySlots.map((slot) => read(active?.storage[slot]?.data));
    if (p) {
      const completedSections = { ...p.completedSections, ...q?.completedSections };
      for (const key of Object.keys(completedSections)) {
        const old = p.completedSections?.[key],
          recent = q?.completedSections?.[key];
        completedSections[key] = [
          ...new Set([...(Array.isArray(old) ? old : []), ...(Array.isArray(recent) ? recent : [])]),
        ];
      }
      write(
        studySlots[0],
        JSON.stringify({
          version: 1,
          openedLessons: { ...p.openedLessons, ...q?.openedLessons },
          quizResults: { ...p.quizResults, ...q?.quizResults },
          completedSections,
        }),
      );
    }
    if (Array.isArray(h))
      write(
        studySlots[1],
        JSON.stringify(
          [...new Map([...(j || []), ...h].map((x) => [x.id ?? JSON.stringify(x), x])).values()].slice(0, 100),
        ),
      );
    if (i) write(studySlots[3], JSON.stringify({ version: 1, lessons: { ...i.lessons, ...k?.lessons } }));
  }
  write('importChoice', accept ? 'yes' : 'no');
  await queue;
  if (warning) throw new Error(warning);
  location.reload();
}
