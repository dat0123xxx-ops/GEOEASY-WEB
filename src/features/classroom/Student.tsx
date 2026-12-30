import { useState, useEffect, useRef } from 'react';
import {
  Bell,
  ArrowLeft,
  Check,
  ArrowUpRight,
  BookOpen,
  Box,
  Layers3,
  FileText,
  ClipboardCheck,
  Clock3,
} from 'lucide-react';
import { incomplete, studentWork, match, weight } from './workflow';
import { Modal, scrollToWork } from './interaction';
import { invite } from './Page';
import { call, ApiError, stamp, yearName, type Controls } from './api';
import { rowState, mastery, kinds, formats, closed, type Task, type Attempt, type Question } from './types';
import { Paper, PickFile, Review, type Attachment } from './Paper';
import { importStudy, importSummary } from '../../utils/studyStorage';
import { lessonName } from './Curriculum';

const icons = { reading: BookOpen, model: Box, outline: FileText, practice: Layers3, exam: ClipboardCheck };
const supported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
async function subscription() {
  return (await navigator.serviceWorker.getRegistration('/geoclass-sw.js'))?.pushManager.getSubscription();
}
async function push(enabled: boolean, vapid?: string) {
  if (!enabled) {
    const sub = await subscription();
    if (sub) {
      await call('unsubscribe', { endpoint: sub.endpoint });
      await sub.unsubscribe();
    }
    return;
  }
  if (!supported() || !vapid) throw Error('Thông báo đẩy chưa sẵn sàng trên trình duyệt này.');
  if ((await Notification.requestPermission()) !== 'granted')
    throw Error('Em chưa cho phép thông báo trên thiết bị này.');
  await navigator.serviceWorker.register('/geoclass-sw.js');
  const reg = await navigator.serviceWorker.ready;
  const sub =
    (await reg.pushManager.getSubscription()) ||
    (await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: Uint8Array.from(atob(vapid), (c) => c.charCodeAt(0)),
    }));
  await call('subscribe', { subscription: sub.toJSON() });
}
function Profile({ db, act, run, busy, show }: Controls & { show: (t: Task) => Promise<void> }) {
  const [code, setCode] = useState(invite),
    [on, setOn] = useState(false);
  const count = db.notices.filter((n) => !n.seen).length;
  useEffect(() => {
    if (supported())
      subscription()
        .then((s) => setOn(!!s))
        .catch(() => {});
  }, []);
  return (
    <aside className="gc-stack">
      <section className="gc-panel gc-stack">
        <h3>Thông tin lớp</h3>
        {db.members
          .filter((m) => m.status !== 'moved')
          .map((m) => {
            const r = db.rooms.find((x) => x.id === m.room)!;
            return (
              <div key={r.id}>
                <strong>
                  {r.title} · {yearName(r)}
                </strong>
                <small>
                  {r.archived
                    ? 'Lớp đã lưu'
                    : m.status === 'pending'
                      ? 'Đang chờ giáo viên duyệt'
                      : m.status === 'active'
                        ? 'Đã tham gia'
                        : 'Chưa được duyệt'}
                </small>
              </div>
            );
          })}
        <form
          className="gc-stack"
          onSubmit={async (e) => {
            e.preventDefault();
            if (await act('join', { code }, 'Đã gửi yêu cầu.')) setCode('');
          }}
        >
          <label>
            Vào lớp hoặc chuyển lớp
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
              placeholder="Nhập mã lớp"
            />
          </label>
          <button disabled={busy || !code.trim()}>Gửi yêu cầu</button>
          <small>
            Nếu đã có lớp cùng năm, em chỉ chuyển sau khi giáo viên duyệt. Các bài và điểm được giữ lại.
          </small>
        </form>
      </section>
      <section className="gc-panel gc-stack">
        <h3>
          <Bell /> Thông báo {count > 0 && '· ' + count + ' mới'}
        </h3>
        {supported() && db.vapid ? (
          <button
            disabled={busy}
            onClick={() =>
              run(
                async () => {
                  await push(!on, db.vapid);
                  setOn(!on);
                },
                on ? 'Đã tắt thông báo.' : 'Đã bật thông báo trên thiết bị này.',
              )
            }
          >
            {on ? 'Tắt thông báo đẩy' : 'Bật thông báo đẩy'}
          </button>
        ) : (
          <small>Thông báo đẩy chưa khả dụng trên thiết bị hoặc bản thử này.</small>
        )}
        {!!count && (
          <button className="bare" onClick={() => act('seen', {}, 'Đã đánh dấu đã đọc.')}>
            Đánh dấu đã đọc
          </button>
        )}
        {!db.notices.length && <p>Chưa có thông báo.</p>}
        <div className="gc-scroll">
          {db.notices.map((n) => (
            <div key={n.id} className="gc-item">
              <div>
                {!n.seen && '● '}
                {n.message}
              </div>
              {db.tasks
                .filter((t) => t.id === n.task)
                .map((t) => (
                  <button key={t.id} disabled={busy} className="bare" onClick={() => show(t)}>
                    {t.title}
                  </button>
                ))}
              <small>{stamp(n.created)}</small>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}
function Answer({
  q,
  i,
  value,
  set,
  run,
  attach,
  file,
  busy,
}: {
  q: Question;
  i: number;
  value: string;
  set: (s: string) => void;
  run: Controls['run'];
  attach: (f: Attachment) => void;
  file?: Attachment;
  busy: boolean;
}) {
  const name = 'Câu ' + (i + 1);
  return (
    <fieldset tabIndex={-1} id={'gc-answer-' + i} className="gc-item gc-stack gc-answer">
      <legend>
        {name} · {formats[q.type]} · {weight(q)} điểm
      </legend>
      {q.prompt !== 'Theo đề gốc, câu ' + (i + 1) && <b className="pre">{q.prompt}</b>}
      {q.type === 'choice' && (
        <div className={q.options.some(Boolean) ? 'gc-stack' : 'gc-letters'}>
          {'ABCD'.split('').map((letter, j) => (
            <label key={letter} className="gc-inline pick">
              <input type="radio" name={name} checked={value === letter} onChange={() => set(letter)} />
              {letter}
              {q.options[j] ? '. ' + q.options[j] : ''}
            </label>
          ))}
        </div>
      )}
      {q.type === 'tf' &&
        'abcd'.split('').map((letter, j) => (
          <div className="gc-line spread" key={letter}>
            <span>
              {letter}. {q.options[j]}
            </span>
            <div className="gc-line">
              {['T', 'F'].map((v) => (
                <label className="gc-inline pick" key={v}>
                  <input
                    type="radio"
                    name={name + letter}
                    aria-label={name + ' · Ý ' + letter + ' · ' + (v === 'T' ? 'Đúng' : 'Sai')}
                    checked={value[j] === v}
                    onChange={() =>
                      set(Array.from(value.padEnd(4, '-'), (x, k) => (k === j ? v : x)).join(''))
                    }
                  />
                  {v === 'T' ? 'Đúng' : 'Sai'}
                </label>
              ))}
            </div>
          </div>
        ))}
      {q.type === 'short' && (
        <input
          aria-label={name}
          value={value}
          onChange={(e) => set(e.target.value)}
          maxLength={750}
          placeholder="Câu trả lời của em"
        />
      )}
      {q.type === 'essay' && (
        <textarea
          rows={6}
          aria-label={name}
          value={value}
          onChange={(e) => set(e.target.value)}
          maxLength={10000}
          placeholder="Viết câu trả lời…"
        />
      )}
      {q.type === 'file' && (
        <>
          <PickFile change={attach} disabled={busy} word run={run} />
          {file && <p>Đã đính kèm · {file.name}</p>}
        </>
      )}
    </fieldset>
  );
}
type DetailProps = Controls & { t: Task; back: () => void };
// Temporarily retain pending edits in this tab only. A stale revision must never replace a newer server copy.
function Sheet({ t, draft, refresh, busy, run, back, db }: DetailProps & { draft: Attempt }) {
  const cacheKey = 'ge_pending_' + draft.pupil + '_' + draft.id;
  const [backup] = useState<{ answers: string[]; file?: Attachment } | undefined>(() => {
    try {
      const copy = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
      if (
        copy?.revision === draft.revision &&
        Array.isArray(copy.answers) &&
        copy.answers.every((v: unknown) => typeof v === 'string')
      )
        return copy;
      sessionStorage.removeItem(cacheKey);
    } catch {}
  });
  const [answers, setAnswers] = useState(backup?.answers ?? draft.answers),
    [file, setFile] = useState<Attachment | undefined>(
      backup ? backup.file : draft.upload ? { id: draft.upload, name: draft.filename!, mime: '' } : undefined,
    );
  const [label, setLabel] = useState(
      backup ? 'Đang khôi phục bản nháp trên máy…' : 'Bản nháp · ' + stamp(draft.saved),
    ),
    [conflict, setConflict] = useState(false);
  const ref = useRef({
    answers,
    file,
    number: backup ? 1 : 0,
    ack: 0,
    revision: draft.revision,
    timer: 0,
    blocked: false,
    sending: false,
    queue: Promise.resolve(),
  });
  const state = ref.current;
  useEffect(() => {
    scrollToWork();
  }, []);
  const [offset] = useState(() => db.time - Date.now()),
    [now, setNow] = useState(db.time);
  const expired = closed(t, now);
  function retain() {
    try {
      if (state.number === state.ack || state.blocked) sessionStorage.removeItem(cacheKey);
      else
        sessionStorage.setItem(
          cacheKey,
          JSON.stringify({ revision: state.revision, answers: state.answers, file: state.file }),
        );
    } catch {}
  }
  function send(submit = false) {
    clearTimeout(state.timer);
    const { number, answers, file } = state;
    const op = state.queue.then(async () => {
      if (state.blocked) throw Error('Bản nháp đã đổi ở cửa sổ khác. Tải lại trang trước khi sửa.');
      if (!submit && number === state.ack) return;
      setLabel(submit ? 'Đang nộp…' : 'Đang lưu…');
      try {
        const result = await call(submit ? 'submit' : 'save', {
          task: t.id,
          id: draft.id,
          revision: state.revision,
          answers,
          upload: file?.id || null,
          confirmBlank: submit,
        });
        state.revision = result.revision;
        state.ack = number;
        retain();
        if (state.number === number) setLabel(submit ? 'Đã nộp' : 'Đã lưu · ' + stamp(result.saved));
      } catch (e) {
        if (e instanceof ApiError && e.status === 409) {
          setConflict(true);
          state.blocked = true;
          retain();
        }
        setLabel(e instanceof ApiError ? e.message : 'Chưa lưu được bản nháp. Giữ trang này mở và kiểm tra dung lượng trình duyệt.');
        throw e;
      }
    });
    state.queue = op.catch(() => {});
    return op;
  }
  function change(next: string[], attachment?: Attachment) {
    state.number++;
    state.answers = next;
    state.file = attachment;
    retain();
    setAnswers(next);
    setFile(attachment);
    clearTimeout(state.timer);
    setLabel('Đang sửa…');
    state.timer = window.setTimeout(() => send().catch(() => {}), 600);
  }
  useEffect(() => {
    const clock = setInterval(() => setNow(Date.now() + offset), 1000);
    const resume = () => {
      if (!state.sending && !state.blocked && state.ack !== state.number) send().catch(() => {});
    };
    const leave = (e: BeforeUnloadEvent) => {
      if (state.number !== state.ack) {
        e.preventDefault();
        e.returnValue = true;
      }
    };
    if (backup) resume();
    window.addEventListener('beforeunload', leave);
    window.addEventListener('online', resume);
    return () => {
      clearInterval(clock);
      clearTimeout(state.timer);
      window.removeEventListener('beforeunload', leave);
      window.removeEventListener('online', resume);
      resume();
    };
  }, []);
  const blanks = incomplete(t.questions, answers, !!file);
  const complete = t.questions.length - blanks.length;
  const [confirming, setConfirming] = useState(false);
  const [numbers, setNumbers] = useState(false);
  function jump(i: number) {
    setConfirming(false);
    scrollToWork('gc-answer-' + i);
  }
  function finish() {
    setConfirming(false);
    run(async () => {
      state.sending = true;
      try {
        await send(true);
        await refresh();
        window.scrollTo({ top: 0, behavior: 'instant' });
      } finally {
        state.sending = false;
      }
    }, 'Đã nộp bài.');
  }
  const minutes = Math.ceil((t.due - now) / 60000);
  const remaining =
    minutes > 1440
      ? 'Đóng ' + stamp(t.due)
      : minutes > 60
        ? Math.floor(minutes / 60) + ' giờ ' + (minutes % 60) + ' phút nữa'
        : minutes + ' phút nữa';
  return (
    <div className="gc-stack gc-attempt" id="gc-work" tabIndex={-1}>
      <div className="gc-panel gc-stack gc-track">
        <div className="gc-line spread">
          <div className="gc-progress">
            <b>
              Đã trả lời {complete} / {t.questions.length} câu
            </b>
            <progress value={complete} max={t.questions.length} aria-label="Số câu đã trả lời" />
            <small role="status">{expired ? 'Đã hết giờ. Bản nháp chưa được nộp.' : label}</small>
          </div>
          {t.kind === 'exam' && minutes > 0 && (
            <b className={'gc-tag ' + (minutes < 16 ? 'warm' : '')}>
              <Clock3 />
              {remaining}
            </b>
          )}
          {conflict || expired ? (
            <button
              onClick={() =>
                run(async () => {
                  await refresh();
                  back();
                })
              }
            >
              Xem trạng thái
            </button>
          ) : (
            <div className="gc-line">
              {!!blanks.length && (
                <button type="button" className="bare" onClick={() => jump(blanks[0])}>
                  Đến câu còn thiếu
                </button>
              )}
              <button
                disabled={busy}
                onClick={() =>
                  run(async () => {
                    await send();
                    await refresh();
                    back();
                  })
                }
              >
                Lưu nháp và thoát
              </button>
            </div>
          )}
        </div>
        {t.questions.length > 1 && (
          <div className="gc-line spread">
            <button
              type="button"
              className="bare"
              aria-expanded={numbers}
              onClick={() => setNumbers(!numbers)}
            >
              {numbers ? 'Ẩn danh sách câu' : 'Chọn câu'} ·{' '}
              {blanks.length ? blanks.length + ' câu chưa xong' : 'Đã làm đủ'}
            </button>
            {numbers && (
              <div className="gc-numbers">
                {t.questions.map((q, i) => (
                  <button
                    key={i}
                    className={!blanks.includes(i) ? 'answered' : ''}
                    aria-label={'Câu ' + (i + 1) + (blanks.includes(i) ? ' chưa xong' : ' đã xong')}
                    onClick={() => jump(i)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <div className={t.material ? 'gc-dual' : 'gc-stack'}>
        {t.material && <Paper file={{ id: t.material, mime: t.mime!, name: t.filename! }} />}
        <div className="gc-panel gc-stack">
          <h2>Phiếu trả lời · Lượt {draft.seq}</h2>
          <fieldset disabled={expired || conflict || busy} className="gc-stack">
            {t.questions.map((q, i) => (
              <Answer
                key={i}
                q={q}
                i={i}
                value={answers[i] || ''}
                set={(v) => {
                  const copy = t.questions.map((_, k) => (i === k ? v : answers[k] || ''));
                  change(copy, file);
                }}
                run={run}
                attach={(f) => change(answers, f)}
                file={file}
                busy={busy}
              />
            ))}
            <div className="gc-stack gc-actions">
              <div className="gc-line spread">
                <button
                  className="bare"
                  onClick={() => {
                    setNumbers(true);
                    scrollToWork();
                  }}
                >
                  Đã làm {complete}/{t.questions.length} câu
                </button>
                <small>{label}</small>
              </div>
              <div className="gc-line spread">
                <button onClick={() => run(() => send())}>Lưu nháp</button>
                <button className="prime" onClick={() => setConfirming(true)}>
                  Nộp bài
                </button>
              </div>
            </div>
          </fieldset>
        </div>
      </div>
      {confirming && !expired && !conflict && (
        <Modal
          title={blanks.length ? 'Còn ' + blanks.length + ' câu chưa xong' : 'Xác nhận nộp bài'}
          close={() => setConfirming(false)}
        >
          <strong>
            {t.title} · Lượt {draft.seq}
          </strong>
          {blanks.length ? (
            <>
              <p>
                Chọn số câu để quay lại làm tiếp.
                {t.kind === 'exam'
                  ? ' Nếu nộp ngay, những phần còn trống sẽ không có điểm.'
                  : ' Em cần làm đủ các câu trước khi nộp.'}
              </p>
              <div className="gc-numbers">
                {blanks.map((i) => (
                  <button key={i} onClick={() => jump(i)}>
                    Câu {i + 1}
                    {t.questions[i].type === 'tf'
                      ? ' · Thiếu ý ' +
                        Array.from('abcd')
                          .filter((_, j) => !['T', 'F'].includes(answers[i]?.[j]))
                          .join(', ')
                      : ''}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p>Em đã trả lời đủ {complete} câu. Sau khi nộp, em không thể sửa lượt làm này.</p>
          )}
          <div className="gc-line spread">
            <button
              className={blanks.length ? 'prime' : ''}
              onClick={() => (blanks.length ? jump(blanks[0]) : setConfirming(false))}
            >
              {blanks.length ? 'Làm tiếp' : 'Xem lại'}
            </button>
            {(!blanks.length || t.kind === 'exam') && (
              <button className={blanks.length ? '' : 'prime'} disabled={busy} onClick={finish}>
                {blanks.length ? 'Vẫn nộp bài' : 'Xác nhận nộp'}
              </button>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
function Detail(props: DetailProps) {
  const { db, t, back, act, busy, run, refresh } = props;
  const { draft, mark, history, tr, finished, label } = rowState(t, db.user!.id, db);
  const [editing, setEditing] = useState(() => draft?.id || ''),
    [offset] = useState(() => db.time - Date.now()),
    [now, setNow] = useState(db.time);
  const locked = closed(t, now),
    early = t.settings.opens > now,
    outline = t.kind === 'outline';
  const ready = !t.settings.limit || draft || history.length < t.settings.limit + (tr?.extra || 0);
  const active = draft && editing === draft.id && !locked && !early;
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now() + offset), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (locked && !closed(t, db.time)) run(refresh);
  }, [locked]);
  const material = t.material && { id: t.material, mime: t.mime!, name: t.filename! };
  const s = t.settings;
  return (
    <div className="gc-stack">
      {!active && (
        <button onClick={back}>
          <ArrowLeft />
          Lớp của em
        </button>
      )}
      <div className="gc-panel gc-stack">
        <div className="gc-line spread">
          <strong>
            {kinds[t.kind]} · {label}
          </strong>
          <span>
            {t.kind === 'exam' && 'Mở ' + stamp(s.opens) + ' · '}Hạn {stamp(t.due)}
          </span>
        </div>
        <h2>{t.title}</h2>
        {t.instructions && <p className="pre">{t.instructions}</p>}
        {mastery(t.kind) && (
          <>
            <p>
              Học xong, em quay lại trả lời câu ngắn. Trả lời đúng để hoàn thành, nếu sai em được thử lại.
            </p>
            {s.lesson && (
              <a
                className="btn"
                href={'/bai-hoc/' + s.lesson + (s.section ? '#section-' + s.section : '')}
                target="_blank"
                rel="noreferrer"
              >
                {lessonName(s.lesson)} {s.sectionTitle} <ArrowUpRight />
              </a>
            )}
            {s.model && (
              <a className="btn" href={s.model} target="_blank" rel="noreferrer">
                Quan sát mô hình 3D <ArrowUpRight />
              </a>
            )}
          </>
        )}
        {outline ? (
          <>
            {t.link && (
              <a
                className="btn"
                href={t.link}
                target="_blank"
                rel="noreferrer"
                onClick={() => act('open', { task: t.id }, '')}
              >
                Mở đề cương <ArrowUpRight />
              </a>
            )}
            {material && <Paper file={material} onOpen={() => act('open', { task: t.id }, '')} />}
          </>
        ) : (
          <>
            {t.kind === 'exam' && (
              <p>
                Giờ đóng chung cho cả lớp. Hãy nộp trước hạn. Bản nháp chưa nộp sẽ không tính điểm. Xem đáp án
                và điểm sau khi đóng đề.
              </p>
            )}
            {!active && (
              <>
                {!!s.limit && (
                  <p>
                    Đã nộp {history.filter((a) => a.submitted).length} / {s.limit + (tr?.extra || 0)} lượt ·
                    Tính điểm {{ best: 'cao nhất', last: 'lần gần nhất', first: 'lần đầu' }[s.policy]}
                  </p>
                )}
                {mark?.score != null && <strong>Điểm hiển thị · {mark.score} / 10</strong>}
                {locked ? (
                  <p>Đã đóng bài.{draft ? ' Bản nháp cuối chưa nộp.' : ''}</p>
                ) : early ? (
                  <p>Chưa đến giờ mở.</p>
                ) : !ready ? (
                  <p>Đã hết lượt làm.</p>
                ) : mastery(t.kind) && finished ? (
                  <b className="gc-good">Đã hoàn thành</b>
                ) : (
                  <button
                    className="prime"
                    disabled={busy}
                    onClick={async () => {
                      const a = await act('start', { task: t.id }, '');
                      if (a) {
                        setEditing(a.id);
                        scrollToWork();
                      }
                    }}
                  >
                    {draft ? 'Tiếp tục bản nháp' : mark ? 'Thử lại' : 'Bắt đầu làm bài'}
                  </button>
                )}
              </>
            )}
          </>
        )}
      </div>
      {active ? (
        <Sheet {...props} key={draft.id} draft={draft} />
      ) : (
        !outline && (
          <>
            {material && (!!mark || locked) && <Paper file={material} />}
            {history
              .filter((a) => a.submitted)
              .reverse()
              .map((a, i) => (
                <details className="gc-panel" key={a.id} open={i === 0}>
                  <summary>
                    Lượt {a.seq} · {stamp(a.submitted!)} ·{' '}
                    {a.score != null
                      ? a.score + ' / 10'
                      : t.kind === 'exam' && !locked
                        ? 'Đã nộp'
                        : 'Chờ chấm'}
                  </summary>
                  {t.kind === 'exam' && !closed(t, db.time) ? (
                    <p>Đề còn mở. Kết quả và lời giải sẽ hiện sau khi đóng.</p>
                  ) : (
                    <Review t={t} a={a} />
                  )}
                </details>
              ))}
          </>
        )
      )}
    </div>
  );
}

export default function Student(c: Controls) {
  const { db, act, run } = c;
  const [id, setId] = useState(''),
    [filter, setFilter] = useState('all'),
    [search, setSearch] = useState(''),
    [schoolYear, setSchoolYear] = useState(0);
  const [now, setNow] = useState(db.time);
  useEffect(() => {
    setNow(db.time);
    const offset = db.time - Date.now();
    const clock = setInterval(() => setNow(Date.now() + offset), 15000);
    return () => clearInterval(clock);
  }, [db.time]);
  const years = [...new Set([...db.rooms.map((r) => r.year), ...db.tasks.map((t) => t.year)])].sort(
    (a, b) => b - a,
  );
  const year = schoolYear || years[0];
  const current = db.tasks.find((t) => t.id === id);
  const info = importSummary();
  const tasks = studentWork(db, year, now);
  const active = db.rooms.find(
    (r) => r.year === year && db.members.some((m) => m.room === r.id && m.status === 'active'),
  );
  const completed = tasks.filter((r) => r.done).length;
  const groups = [
    ['all', 'Tất cả', tasks],
    ['todo', 'Cần làm', tasks.filter((r) => r.todo)],
    ['done', 'Đã xong', tasks.filter((r) => r.done)],
    ['outline', 'Đề cương', tasks.filter((r) => r.t.kind === 'outline')],
  ] as const;
  const visible = (groups.find((g) => g[0] === filter)?.[2] ?? tasks).filter((r) =>
    match(kinds[r.t.kind] + ' ' + r.t.title, search),
  );
  async function show(t: Task) {
    if (t.kind !== 'outline' && !(await act('open', { task: t.id }, ''))) return;
    setId(t.id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  if (current)
    return (
      <Detail
        {...c}
        key={current.id}
        t={current}
        back={() => {
          setId('');
          scrollToWork('gc-tasks');
        }}
      />
    );
  return (
    <div className="gc-stack gc-hub">
      <div className="gc-line spread gc-title">
        <div>
          <h1>Lớp của em{active ? ' · ' + active.title : ''}</h1>
          <p>
            {db.user?.name} · {db.user?.username}
          </p>
        </div>
        {!!tasks.length && (
          <div className="gc-progress">
            <b>
              Đã xong {completed} / {tasks.length} nhiệm vụ
            </b>
            <progress value={completed} max={tasks.length} aria-label="Tiến độ nhiệm vụ" />
          </div>
        )}
      </div>
      {info && (
        <details className="gc-panel">
          <summary>Tiến độ tự học trên máy này · {info.lessons} bài đã mở</summary>
          <p>
            {info.sections} mục hoàn thành · {info.quizzes} bài có kết quả · {info.reviews} lượt ôn ·{' '}
            {info.inquiries} bài có câu hỏi khám phá.
          </p>
          <p>Chỉ nhập nếu đây là tiến độ của em. Tự học không tính là bài đã nộp.</p>
          <div className="gc-line">
            <button className="prime" disabled={c.busy} onClick={() => run(() => importStudy(true))}>
              Nhập vào tự học
            </button>
            <button disabled={c.busy} onClick={() => run(() => importStudy(false))}>
              Bỏ qua
            </button>
          </div>
        </details>
      )}
      <div className="gc-split">
        <section className="gc-panel gc-stack" tabIndex={-1} id="gc-tasks">
          <div className="gc-line spread">
            <h2>Bài của em</h2>
            {years.length > 1 && (
              <select
                className="compact"
                aria-label="Năm học"
                value={year}
                onChange={(e) => {
                  setSchoolYear(+e.target.value);
                  setFilter('all');
                  setSearch('');
                }}
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}–{y + 1}
                  </option>
                ))}
              </select>
            )}
            {!!tasks.length && (
              <input
                aria-label="Tìm bài được giao"
                placeholder="Tìm bài được giao"
                type="search"
                className="compact"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            )}
          </div>
          {!!tasks.length && (
            <div className="gc-line gc-chips" role="group" aria-label="Lọc nhiệm vụ">
              {groups.map(([k, name, items]) => (
                <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>
                  {name} <b>{items.length}</b>
                </button>
              ))}
            </div>
          )}
          {!tasks.length ? (
            <p>Khi giáo viên duyệt và giao bài, em sẽ thấy nhiệm vụ ở đây.</p>
          ) : (
            !visible.length && (
              <div className="gc-empty">
                <p>
                  {!search && filter === 'todo' ? 'Em đã làm xong các bài đang mở.' : 'Không có bài phù hợp.'}
                </p>
                <button
                  onClick={() => {
                    setFilter('all');
                    setSearch('');
                  }}
                >
                  Xem tất cả
                </button>
              </div>
            )
          )}
          {visible.map(({ t, label, mark, done, early, locked, resume, todo, draft }) => {
            const Icon = icons[t.kind];
            const late = t.due < now,
              soon = todo && !late && t.due - now < 86400000;
            const hint = resume
              ? 'Tiếp tục bản nháp'
              : early
                ? 'Chưa mở'
                : locked && !done
                  ? 'Đã đóng · Chưa hoàn thành'
                  : late && todo && t.kind !== 'outline'
                    ? 'Còn nhận bài trễ'
                    : soon
                      ? 'Sắp đến hạn'
                      : label;
            return (
              <button
                key={t.id}
                disabled={c.busy}
                className={'gc-task' + (resume ? ' gc-resume' : '')}
                onClick={() => show(t)}
              >
                <span className="gc-kind">
                  <Icon />
                </span>
                <span>
                  <small>{kinds[t.kind]}</small>
                  <b>{t.title}</b>
                  <small>
                    {early ? 'Mở ' + stamp(t.settings.opens) : 'Hạn ' + stamp(t.due)}
                    {resume && draft ? ' · Lưu lúc ' + stamp(draft.saved) : ''}
                  </small>
                </span>
                <span className="gc-task-state">
                  <span
                    className={
                      'gc-tag ' +
                      ((soon || (late && todo) || (locked && !done)) && !resume
                        ? 'warm'
                        : early
                          ? 'neutral'
                          : '')
                    }
                  >
                    {done && !resume && <Check />}
                    {hint}
                  </span>
                  {mark?.score != null && <strong>{mark.score} / 10</strong>}
                </span>
              </button>
            );
          })}
        </section>
        <Profile {...c} show={show} />
      </div>
    </div>
  );
}
