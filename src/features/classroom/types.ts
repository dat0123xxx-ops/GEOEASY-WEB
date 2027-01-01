export type Mode = 'practice' | 'exam' | 'reading' | 'model' | 'outline';
export type Format = 'choice' | 'tf' | 'short' | 'essay' | 'file';
export interface Question {
  type: Format;
  prompt: string;
  options: string[];
  answer?: string;
  why?: string;
  points: number;
}
export interface Settings {
  limit: number;
  opens: number;
  whole?: boolean;
  policy: 'best' | 'first' | 'last';
  tf: 'even' | 'scale';
  late: boolean;
  sectionTitle?: string;
  lesson: string;
  section: string;
  model: string;
}
export interface Pupil {
  id: string;
  username: string;
  name: string;
  disabled: number;
  demo: number;
}
export interface Room {
  id: string;
  title: string;
  grade: number;
  year: number;
  archived: number;
  code?: string;
}
export interface Member {
  pupil: string;
  room: string;
  status: 'active' | 'pending' | 'moved' | 'rejected';
  year: number;
  updated: number;
}
export interface Log {
  id: string;
  room: string;
  day: string;
  periods: number;
  lesson: string;
  section: string;
  plan: string;
  actual: string;
  note: string;
  reason: string;
  updated: number;
}
export interface Task {
  id: string;
  title: string;
  kind: Mode;
  instructions: string;
  year: number;
  rooms: string[];
  created: number;
  due: number;
  settings: Settings;
  questions: Question[];
  material?: string;
  filename?: string;
  mime?: string;
  link?: string;
  closed?: number;
}
export type Target = { task: string; pupil: string; room: string; opened: number | null; extra: number };
export interface Attempt {
  id: string;
  task: string;
  pupil: string;
  seq: number;
  start: number;
  deadline: number | null;
  saved: number;
  submitted: number | null;
  answers: string[];
  upload?: string;
  filename?: string;
  revision: number;
  score: number | null;
  manual: number;
  comment: string;
  marks?: (number | null)[];
  results?: (boolean | null)[];
  subtotal?: number;
}
export interface Notice {
  id: string;
  message: string;
  created: number;
  seen: number | null;
  task: string;
}
export interface Snapshot {
  role: 'teacher' | 'pupil' | 'guest';
  owner: boolean;
  demo: boolean;
  user?: Pupil;
  time: number;
  rooms: Room[];
  people: Pupil[];
  members: Member[];
  logs: Log[];
  tasks: Task[];
  targets: Target[];
  attempts: Attempt[];
  notices: Notice[];
  vapid?: string;
  previousClassRevision?: number;
}
export const kinds: Record<Mode, string> = {
  practice: 'Luyện tập',
  exam: 'Kiểm tra',
  reading: 'Đọc bài',
  model: 'Quan sát 3D',
  outline: 'Đề cương',
};
export const formats: Record<Format, string> = {
  choice: 'Trắc nghiệm',
  tf: 'Đúng / sai',
  short: 'Trả lời ngắn',
  essay: 'Tự luận',
  file: 'Ảnh hoặc tệp',
};
export const closed = (t: Task, now: number) => !!t.closed || (!t.settings.late && now >= t.due);
export const mastery = (k: Mode) => k === 'reading' || k === 'model';
export function selectMark(t: Task, list: Attempt[]) {
  const done = list.filter((a) => a.submitted).sort((a, b) => a.seq - b.seq);
  if (t.settings.policy === 'best')
    return done.reduce<Attempt | undefined>(
      (x, y) => (!x || (x.score ?? -1) < (y.score ?? -1) ? y : x),
      undefined,
    );
  return t.settings.policy === 'first' ? done[0] : done.at(-1);
}
// A refresh always supplies a new snapshot. Index it once instead of rescanning every submission per row.
const lookups = new WeakMap<Snapshot, { targets: Map<string, Target>; histories: Map<string, Attempt[]> }>();
function workIndex(db: Snapshot) {
  let cache = lookups.get(db);
  if (!cache) {
    const histories = new Map<string, Attempt[]>();
    const targets = new Map<string, Target>();
    for (const t of db.targets) targets.set(t.task + '/' + t.pupil, t);
    for (const a of db.attempts) {
      const key = a.task + '/' + a.pupil;
      const list = histories.get(key) ?? [];
      list.push(a);
      histories.set(key, list);
    }
    for (const list of histories.values()) list.sort((a, b) => a.seq - b.seq);
    cache = { targets, histories };
    lookups.set(db, cache);
  }
  return cache;
}
export function rowState(t: Task, who: string, db: Snapshot) {
  const cache = workIndex(db),
    key = t.id + '/' + who;
  const tr = cache.targets.get(key);
  const history = cache.histories.get(key) ?? [];
  const draft = history.find((a) => !a.submitted),
    mark = selectMark(t, history);
  const finished = !!mark && (!mastery(t.kind) || history.some((a) => a.score === 10));
  const label =
    t.kind === 'outline'
      ? tr?.opened
        ? 'Đã mở'
        : 'Chưa mở'
      : draft && !closed(t, db.time)
        ? 'Đang làm'
        : !mark
          ? 'Chưa nộp'
          : mastery(t.kind)
            ? finished
              ? 'Hoàn thành'
              : 'Cần thử lại'
            : mark.score != null
              ? 'Đã chấm'
              : db.role === 'pupil' && t.kind === 'exam' && !closed(t, db.time)
                ? 'Đã nộp'
                : 'Chờ chấm';
  return { tr, history, mark, draft, finished, label, late: !!mark?.submitted && mark.submitted > t.due };
}
export const studySlots = [
  'geoeasy_learning_progress_v1',
  'geoeasy_review_history_v1',
  'geoeasy_review_attempt_v1',
  'geoeasy_inquiry_progress_v1',
];
