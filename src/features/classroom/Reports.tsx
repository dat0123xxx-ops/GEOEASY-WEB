import { useMemo, useState, useEffect } from 'react';
import { FileSpreadsheet, ClipboardCheck, Check, Save, List } from 'lucide-react';
import { stamp, type Panel } from './api';
import { closed, kinds, type Attempt, type Room } from './types';
import { Review, Paper } from './Paper';
import { saveExcel } from './export';
import {
  classRows,
  completed,
  filteredRows,
  markingQueue,
  match,
  pendingMarks,
  teacherTotal,
  weight,
  type WorkRow,
} from './workflow';
import { scrollToWork, useLeaveWarning } from './interaction';

function Grade({
  row,
  a,
  leave,
  next,
  remaining,
  act,
  db,
  busy,
}: Panel & { row: WorkRow; a: Attempt; leave: (id?: string) => void; next?: string; remaining: number }) {
  const t = row.task;
  const [scores, setScores] = useState(() => t.questions.map((_, i) => a.marks?.[i]?.toString() ?? ''));
  const [total, setTotal] = useState(a.score?.toString() ?? '');
  const [comment, setComment] = useState(a.comment);
  const [dirty, setDirty] = useState(false);
  useLeaveWarning(dirty, 'Điểm và nhận xét chưa lưu sẽ bị mất. Rời màn hình chấm bài?');
  const manual = t.questions.flatMap((q, i) => (q.type === 'essay' || q.type === 'file' ? [i] : []));
  const auto = t.questions.flatMap((_, i) => (manual.includes(i) ? [] : [i]));
  const calculated = teacherTotal(t, a, scores);
  const maxAuto = Math.round(auto.reduce((n, i) => n + t.questions[i].points, 0) * 100) / 100;
  function change(i: number, value: string) {
    const next = scores.map((x, j) => (i === j ? value : x));
    setScores(next);
    setTotal(String(teacherTotal(t, a, next)));
  }
  return (
    <div className="gc-stack" id="gc-mark" tabIndex={-1}>
      <div className="gc-line spread">
        <button data-exit-class disabled={busy} onClick={() => leave()}>
          <List />
          Danh sách bài
        </button>
        <span className="gc-tag">
          {remaining ? remaining + ' lượt chờ chấm' : 'Đã chấm hết trong danh sách'}
        </span>
      </div>
      <div className={t.material ? 'gc-dual' : 'gc-stack'}>
        {t.material && <Paper file={{ id: t.material, name: t.filename!, mime: t.mime! }} />}
        <form
          className="gc-panel gc-stack"
          onChange={() => setDirty(true)}
          onSubmit={async (e) => {
            e.preventDefault();
            const more = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'next';
            const marks = scores.map((v, i) => (manual.includes(i) ? Number(v) : null));
            if (
              await act(
                'grade',
                { id: a.id, marks, score: Number(total), comment },
                'Đã lưu ' +
                  total.replace('.', ',') +
                  ' điểm cho ' +
                  row.person.name +
                  ' · ' +
                  row.room.title +
                  '.',
              )
            ) {
              setDirty(false);
              leave(more ? next : undefined);
            }
          }}
        >
          <div className="gc-line spread">
            <h2>{row.person.name}</h2>
            <strong className="gc-tag">
              {row.room.title} · Lượt {a.seq}
            </strong>
          </div>
          <div>
            <b>{t.title}</b>
            <small>
              Đã nộp {stamp(a.submitted!)}
              {a.submitted! > t.due ? ' · Nộp trễ' : ''} · {row.person.username}
            </small>
          </div>
          {!!auto.length && (
            <details className="gc-hint" open={!manual.length}>
              <summary>
                Điểm tự động · {a.subtotal} / {maxAuto} · {auto.length} câu
              </summary>
              <Review a={a} t={t} teacher only={auto} showComment={false} />
            </details>
          )}
          {manual.some((i) => Math.abs(weight(t.questions[i]) - t.questions[i].points) > 1e-8) && (
            <small>
              Điểm tối đa từng câu được làm tròn khi hiển thị. Khi cho điểm tối đa, hệ thống cộng theo điểm
              gốc rồi mới làm tròn tổng.
            </small>
          )}
          {manual.map((i) => (
            <section className="gc-stack gc-hand" key={i}>
              <Review t={t} a={a} teacher only={[i]} showComment={false} />
              <div className="gc-line spread">
                <label className="gc-inline">
                  Điểm câu {i + 1}
                  <input
                    className="gc-score"
                    required
                    type="number"
                    inputMode="decimal"
                    value={scores[i]}
                    step=".01"
                    min="0"
                    max={weight(t.questions[i])}
                    onChange={(e) => change(i, e.target.value)}
                  />{' '}
                  / {weight(t.questions[i])}
                </label>
                <div className="gc-line">
                  {[0, Math.round(t.questions[i].points * 50) / 100, weight(t.questions[i])]
                    .filter((v, j, list) => list.indexOf(v) === j)
                    .map((n) => (
                      <button
                        type="button"
                        aria-label={'Cho câu ' + (i + 1) + ' được ' + n + ' điểm'}
                        key={n}
                        aria-pressed={scores[i] === String(n)}
                        onClick={() => {
                          setDirty(true);
                          change(i, String(n));
                        }}
                      >
                        {n === weight(t.questions[i]) ? 'Tối đa' : n + ' đ'}
                      </button>
                    ))}
                </div>
              </div>
            </section>
          ))}
          <div className="gc-line spread gc-hint">
            <label className="gc-inline">
              Tổng điểm
              <input
                required
                className="gc-score"
                inputMode="decimal"
                type="number"
                min="0"
                max="10"
                step=".01"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
              />{' '}
              / 10
            </label>
            {total !== '' && Number(total) !== calculated ? (
              <button
                type="button"
                onClick={() => {
                  setDirty(true);
                  setTotal(String(calculated));
                }}
              >
                Dùng tổng {calculated} điểm
              </button>
            ) : (
              <small>Cộng tự động, có thể sửa.</small>
            )}
          </div>
          <label>
            Nhận xét
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={1600}
              placeholder="Ghi điều em làm tốt và điểm cần sửa"
            />
          </label>
          {t.kind === 'exam' && !closed(t, db.time) && <p>Kết quả sẽ hiện khi đóng đề.</p>}
          <div className="gc-line spread gc-actions">
            <button type="submit" className={next ? '' : 'prime'} disabled={busy}>
              <Save />
              Lưu điểm
            </button>
            {next && (
              <button type="submit" className="prime" value="next" disabled={busy}>
                <Check />
                Lưu và chấm tiếp
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
type Props = Panel & {
  initial: string;
  report: boolean;
  filter: string;
  across: boolean;
  scope: Room[];
  initialTask: string;
  saveSelection: (task: string, filter: string) => void;
};
export default function Reports(p: Props) {
  const { room, db, act, report, scope, across, busy } = p;
  const data = useMemo(() => scope.flatMap((r) => classRows(db, r)), [db, scope]);
  const work = Array.from(new Map(data.map((x) => [x.task.id, x.task])).values()).sort(
    (a, b) => b.created - a.created,
  );
  const [who, setWho] = useState(p.initial),
    [query, setQuery] = useState(''),
    [task, setTask] = useState(
      p.initialTask
        ? work.find((t) => t.id === p.initialTask)?.id || ''
        : report || p.filter || across
          ? ''
          : work[0]?.id || '',
    ),
    [filter, setFilter] = useState(p.filter);
  const [open, setOpen] = useState('');
  useEffect(() => {
    p.saveSelection(task, filter);
  }, [task, filter]);
  const t = work.find((x) => x.id === task);
  const students = Array.from(
    new Map(data.filter((r) => !t || r.task.id === t.id).map((x) => [x.person.id, x])).values(),
  );
  const rows = data.filter(
    (r) =>
      (!task || r.task.id === task) &&
      (!who || r.person.id === who) &&
      match([r.room.title, r.person.name, r.person.username, r.task.title].join(' '), query),
  );
  const matches = filteredRows(rows, filter, db.time);
  const [limit, setLimit] = useState(40);
  useEffect(() => setLimit(40), [filter, query, who, task]);
  const queue = markingQueue(matches);
  const selected = data.find((r) => r.history.some((a) => a.id === open && a.submitted));
  const attempt = selected?.history.find((a) => a.id === open);
  function show(id = '') {
    setOpen(id);
    scrollToWork(id ? 'gc-mark' : 'gc-reports');
  }
  if (selected && attempt) {
    const i = queue.findIndex((entry) => entry.a.id === open);
    const next = queue[i + 1] ?? queue.find((entry) => entry.a.id !== open);
    return (
      <Grade
        {...p}
        key={open}
        row={selected}
        a={attempt}
        leave={show}
        remaining={queue.length}
        next={next?.a.id}
      />
    );
  }
  const errors = new Map<string, number>();
  for (const r of rows)
    for (const a of r.history)
      a.results?.forEach((v, i) => {
        if (v !== false) return;
        const q = r.task.questions[i];
        const label =
          q.prompt === 'Theo đề gốc, câu ' + (i + 1) ? r.task.title + ' · Câu ' + (i + 1) : q.prompt;
        errors.set(label, (errors.get(label) || 0) + 1);
      });
  const frequent = [...errors].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const done = rows.filter(completed).length;
  const filters = [
    ['', 'Tất cả'],
    ['ungraded', 'Chờ chấm'],
    ['missing', 'Chưa nộp'],
    ['late', 'Nộp trễ'],
    ['unopened', 'Chưa mở'],
    ['retry', 'Cần thử lại'],
  ];
  const reset = () => {
    setQuery('');
    setTask('');
    setWho('');
    setFilter('');
  };
  const targetRooms = t ? db.rooms.filter((r) => t.rooms.includes(r.id)).map((r) => r.title) : [];
  const shownRooms = [...new Set(rows.map((r) => r.room.title))];
  const totalLabel =
    t?.kind === 'outline' ? 'đã mở đề cương' : t ? 'đã hoàn thành' : 'đã hoàn thành hoặc mở đề cương';
  return (
    <div className="gc-stack" id="gc-reports" tabIndex={-1}>
      <div className="gc-panel gc-stack">
        <div className="gc-line spread">
          <h2>
            {across
              ? t && shownRooms.length > 0 && shownRooms.length <= 4
                ? shownRooms.join(', ')
                : scope.length + ' lớp đang dạy'
              : room.title}{' '}
            <small>
              · {done} / {rows.length} {totalLabel}
            </small>
          </h2>
          {!across && (
            <button onClick={() => saveExcel(db, room)}>
              <FileSpreadsheet />
              Xuất Excel cả lớp
            </button>
          )}
        </div>
        <div className="gc-grid">
          <label>
            Bài được giao
            <select
              value={task}
              onChange={(e) => {
                setTask(e.target.value);
                setWho('');
              }}
            >
              <option value="">Tất cả bài</option>
              {work.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} · {stamp(t.due)}
                </option>
              ))}
            </select>
          </label>
          <label>
            Học sinh
            <select value={who} onChange={(e) => setWho(e.target.value)}>
              <option value="">Tất cả học sinh</option>
              {students.map((r) => (
                <option key={r.person.id} value={r.person.id}>
                  {across ? r.room.title + ' · ' : ''}
                  {r.person.name} · {r.person.username}
                </option>
              ))}
            </select>
          </label>
          <label>
            Tìm nhanh
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Lớp, học sinh hoặc tên bài"
            />
          </label>
        </div>
        {t && (
          <div className="gc-line spread gc-hint">
            <div>
              <b>
                {kinds[t.kind]} · {t.title}
              </b>
              <small>
                {t.kind === 'exam' && 'Mở ' + stamp(t.settings.opens) + ' · '}Hạn {stamp(t.due)} ·{' '}
                {closed(t, db.time) ? 'Đã đóng' : t.settings.opens > db.time ? 'Chưa mở' : 'Đang mở'}
              </small>
              {t.kind !== 'outline' && (
                <small>
                  Tính điểm {{ best: 'cao nhất', first: 'lần đầu', last: 'lần gần nhất' }[t.settings.policy]}{' '}
                  · {t.settings.limit || 'Không giới hạn'} lượt · {targetRooms.join(', ')}
                </small>
              )}
            </div>
            {t.kind !== 'outline' && !closed(t, db.time) && (
              <button
                disabled={busy}
                onClick={() =>
                  confirm(
                    'Đóng “' +
                      t.title +
                      '” cho ' +
                      targetRooms.join(', ') +
                      '? Bài chưa nộp vẫn là bản nháp.',
                  ) && act('close', { task: t.id }, 'Đã đóng bài.')
                }
              >
                Đóng bài
              </button>
            )}
          </div>
        )}
        <div className="gc-line gc-chips" role="group" aria-label="Lọc trạng thái">
          {filters.map(([key, label]) => {
            const count = filteredRows(rows, key, db.time).length;
            return (
              <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
                {label} <b>{count}</b>
              </button>
            );
          })}
          {(query || task || who || filter) && (
            <button className="bare" onClick={reset}>
              Xóa bộ lọc
            </button>
          )}
        </div>
        {!!frequent.length && (
          <details>
            <summary>Câu hay sai</summary>
            {frequent.map(([q, n]) => (
              <p key={q}>
                {n} lượt sai · {q}
              </p>
            ))}
          </details>
        )}
      </div>
      <div className="gc-panel">
        <div className="gc-line spread gc-list-head">
          <h3>{matches.length} bài của học sinh</h3>
          {!!queue.length && (
            <button className="prime" onClick={() => show(queue[0].a.id)}>
              <ClipboardCheck />
              Chấm liên tiếp · {queue.length} lượt
            </button>
          )}
        </div>
        {!matches.length && (
          <div className="gc-empty">
            <p>
              {!data.length
                ? 'Chưa có bài được giao trong lớp.'
                : filter === 'ungraded'
                  ? 'Không còn bài chờ chấm theo bộ lọc này.'
                  : 'Không có bài phù hợp.'}
            </p>
            {!!data.length && <button onClick={reset}>Hiện tất cả bài</button>}
          </div>
        )}
        {matches.slice(0, limit).map((r) => {
          const waiting = pendingMarks(r);
          return (
            <div key={r.person.id + '/' + r.task.id} className="gc-submission">
              <details className="gc-detail">
                <summary>
                  <div className="gc-line spread">
                    <div>
                      <strong>
                        {across && <span className="gc-tag">{r.room.title}</span>} {r.person.name}
                      </strong>
                      <small>
                        {r.task.title}
                        {r.task.settings.sectionTitle ? ' · ' + r.task.settings.sectionTitle : ''}
                      </small>
                    </div>
                    <span className="gc-line">
                      <span className={'gc-tag ' + (waiting.length || r.late ? 'warm' : '')}>
                        {r.label}
                        {r.late ? ' · Trễ' : ''}
                      </span>
                      {r.mark?.score != null && <b>{r.mark.score} / 10</b>}
                    </span>
                  </div>
                </summary>
                <div className="gc-hint gc-stack">
                  <span>
                    {r.tr?.opened ? 'Mở lần đầu ' + stamp(r.tr.opened) : 'Chưa mở'} · Hạn {stamp(r.task.due)}
                  </span>
                  {r.history.map((a) =>
                    a.submitted ? (
                      <div className="gc-line spread" key={a.id}>
                        <div>
                          Lượt {a.seq} · {stamp(a.submitted)}
                          {a.submitted > r.task.due ? ' · Trễ' : ''} · {a.score ?? 'Chờ chấm'}
                          {a.manual ? ' · GV đã chấm' : ''}
                          <small>
                            {a.results?.some((v) => v === false) &&
                              'Sai câu ' +
                                a.results.flatMap((v, j) => (v === false ? [j + 1] : [])).join(', ')}
                          </small>
                        </div>
                        <button onClick={() => show(a.id)}>
                          {a.score == null ? 'Chấm lượt ' + a.seq : 'Xem và sửa điểm'}
                        </button>
                      </div>
                    ) : (
                      <span key={a.id}>Lượt {a.seq} · Bản nháp riêng của học sinh</span>
                    ),
                  )}
                  {!!r.task.settings.limit && !closed(r.task, db.time) && r.task.due > db.time && (
                    <button
                      disabled={busy}
                      onClick={() =>
                        confirm('Cấp thêm một lượt cho ' + r.person.name + '?') &&
                        act('extra', { task: r.task.id, pupil: r.person.id })
                      }
                    >
                      Cấp thêm lượt · Đã cấp {r.tr?.extra || 0}
                    </button>
                  )}
                </div>
              </details>
              {!!waiting.length && (
                <button className="gc-quick" onClick={() => show(waiting[0].id)}>
                  Chấm bài{waiting.length > 1 ? ' · ' + waiting.length + ' lượt' : ''}
                </button>
              )}
            </div>
          );
        })}
        {matches.length > limit && (
          <button className="gc-more" onClick={() => setLimit((n) => n + 40)}>
            Xem thêm {Math.min(matches.length - limit, 40)} bài · Còn {matches.length - limit}
          </button>
        )}
      </div>
    </div>
  );
}
