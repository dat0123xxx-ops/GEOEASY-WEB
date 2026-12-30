import { useEffect, useState } from 'react';
import { Plus, Check, LibraryBig, Send, Trash2 } from 'lucide-react';
import { call, stamp, localDate, toggle, vietTime, type Panel } from './api';
import { formats, kinds, mastery, type Question, type Format, type Mode, type Settings } from './types';
import { scrollToWork, useLeaveWarning } from './interaction';
import { evenParts, match, parseKey, validQuestion, orderRooms, recipientsFor } from './workflow';
import { Paper, displayAnswer, PickFile, type Attachment } from './Paper';
import { Lesson, Sections, lessonName } from './Curriculum';
import { THREE_D_LIBRARY } from '../../content/threeDLibrary';
import { loadGradeLearningContent } from '../../content/gradeContentLoader';
import type { GradeNumber } from '../../types';
import type { GradeLearningContent } from '../../types/learning';

function Bank({ grade, add }: { grade: number; add: (q: Question[]) => void }) {
  const [bank, setBank] = useState<GradeLearningContent>(),
    [lesson, setLesson] = useState(''),
    [filter, setFilter] = useState(''),
    [selected, setSelected] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    loadGradeLearningContent(grade as GradeNumber)
      .then(setBank)
      .catch(() => setFailed(true));
  }, [grade]);
  if (!bank) return <p>{failed ? 'Chưa mở được kho. Hãy tải lại trang.' : 'Đang mở kho…'}</p>;
  const source = (ids: string[]) =>
    ids
      .map((id) => bank.sources.find((x) => x.id === id)?.title)
      .filter(Boolean)
      .join(', ');
  const pool = [
    ...bank.mcq.map((x) => ({
      ...x,
      q: {
        type: 'choice',
        prompt: x.question,
        options: x.options.map((o) => o.text),
        answer: x.answer,
        why: x.explanation,
        points: 1,
      } as Question,
    })),
    ...bank.caseStudies.map((x) => ({
      ...x,
      q: {
        type: 'tf',
        prompt: [
          x.title,
          x.passage,
          x.table?.unit,
          x.table?.columns.join(' | '),
          ...(x.table?.rows.map((r) => r.join(' | ')) || []),
          x.simulated ? 'Dữ kiện giả định' : source(x.sourceIds),
        ]
          .filter(Boolean)
          .join('\n'),
        options: x.statements.map((s) => s.text),
        answer: x.statements.map((s) => (s.answer ? 'T' : 'F')).join(''),
        why: x.statements.map((s, i) => 'abcd'[i] + '. ' + s.explanation).join('\n'),
        points: 1,
      } as Question,
    })),
  ];
  const matches = pool.filter((x) => (!lesson || x.lessonIds.includes(lesson)) && match(x.q.prompt, filter));
  return (
    <div className="gc-stack gc-hint">
      <h3>Kho ôn tập lớp {grade}</h3>
      <div className="gc-grid">
        <Lesson all grade={grade} id={lesson} change={setLesson} />
        <label>
          Từ khóa
          <input
            type="search"
            placeholder="Tìm cả từ không dấu"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </label>
      </div>
      <div className="gc-scroll">
        {matches.map(({ id, q }) => (
          <label key={id} className="gc-inline gc-item">
            <input
              type="checkbox"
              checked={selected.includes(id)}
              onChange={() => setSelected(toggle(selected, id))}
            />
            <span className="pre">
              {formats[q.type]} · {q.prompt}
            </span>
          </label>
        ))}
        {!matches.length && <p>Không có câu phù hợp.</p>}
      </div>
      <button
        type="button"
        disabled={!selected.length}
        onClick={() => add(pool.filter((x) => selected.includes(x.id)).map((x) => x.q))}
      >
        Thêm {selected.length} câu đã chọn
      </button>
    </div>
  );
}
function make(type: Format): Question {
  return {
    type,
    answer: '',
    options: ['choice', 'tf'].includes(type) ? ['', '', '', ''] : [],
    prompt: '',
    points: 1,
    why: '',
  };
}
const abc = ['A', 'B', 'C', 'D'];
function QuestionEditor({
  q,
  number,
  patch,
  remove,
  original,
}: {
  q: Question;
  number: number;
  patch: (p: Partial<Question>) => void;
  remove?: () => void;
  original: boolean;
}) {
  const { type } = q;
  return (
    <div className="gc-item gc-stack">
      <div className="gc-line spread">
        <b>
          Câu {number} · {formats[type]}
        </b>
        {remove && (
          <button className="bare" type="button" onClick={remove} aria-label={'Xóa câu ' + number}>
            <Trash2 />
          </button>
        )}
      </div>
      {(!original || q.prompt) && (
        <label>
          {type === 'tf' ? 'Dữ kiện chung' : 'Nội dung câu hỏi'}
          <textarea
            maxLength={4800}
            required={!original}
            value={q.prompt}
            onChange={(e) => patch({ prompt: e.target.value })}
          />
        </label>
      )}
      {type === 'choice' && original && (
        <div className="gc-line gc-chips" aria-label={'Đáp án câu ' + number}>
          {abc.map((x) => (
            <button type="button" key={x} aria-pressed={q.answer === x} onClick={() => patch({ answer: x })}>
              {x}
            </button>
          ))}
        </div>
      )}
      {type === 'choice' && !original && (
        <div className="gc-stack">
          {!original &&
            q.options.map((x, i) => (
              <label className="gc-inline" key={i}>
                {abc[i]}
                <input
                  required
                  value={x}
                  maxLength={950}
                  onChange={(e) =>
                    patch({ options: q.options.map((v, j) => (j === i ? e.target.value : v)) })
                  }
                />
              </label>
            ))}
          <label>
            Đáp án đúng
            <select required value={q.answer} onChange={(e) => patch({ answer: e.target.value })}>
              <option value="">Chọn đáp án</option>
              {abc.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        </div>
      )}
      {type === 'tf' &&
        q.options.map((x, i) => (
          <div className="gc-line" key={i}>
            <b>{'abcd'[i]}.</b>
            {!original && (
              <input
                required
                maxLength={950}
                placeholder="Nhận định"
                className="grow"
                aria-label={'Nhận định ' + 'abcd'[i]}
                value={x}
                onChange={(e) => patch({ options: q.options.map((v, j) => (j === i ? e.target.value : v)) })}
              />
            )}
            <select
              className="compact"
              aria-label={'Đáp án ' + 'abcd'[i]}
              required
              value={q.answer?.[i] === '-' ? '' : q.answer?.[i] || ''}
              onChange={(e) =>
                patch({
                  answer: Array.from((q.answer || '').padEnd(4, '-'), (v, j) =>
                    i === j ? e.target.value || '-' : v,
                  ).join(''),
                })
              }
            >
              <option value="">Chọn</option>
              <option value="T">Đúng</option>
              <option value="F">Sai</option>
            </select>
          </div>
        ))}
      {type === 'short' && (
        <label>
          Đáp án được chấp nhận
          <input
            value={q.answer}
            maxLength={640}
            required
            onChange={(e) => patch({ answer: e.target.value })}
            placeholder="Ví dụ, Địa ô | Quy luật địa ô"
          />
          <small>Ngăn cách bằng |. Số thập phân có thể dùng dấu phẩy hoặc dấu chấm.</small>
        </label>
      )}
      <details>
        <summary>{q.why ? 'Sửa giải thích' : 'Thêm giải thích'}</summary>
        <label>
          {type === 'file' || type === 'essay' ? 'Gợi ý sau khi nộp' : 'Giải thích'}
          <textarea maxLength={2400} value={q.why} onChange={(e) => patch({ why: e.target.value })} />
        </label>
      </details>
    </div>
  );
}
type Props = Panel & { selected: string[]; done: (roomId: string, id: string, multiple: boolean) => void };
function KeyEntry({ add, space }: { add: (qs: Question[]) => void; space: number }) {
  const [type, setType] = useState<'choice' | 'tf'>('choice'),
    [value, setValue] = useState('');
  const keys = parseKey(value, type);
  return (
    <div className="gc-hint gc-stack">
      <h3>Nhập nhanh đáp án</h3>
      <div className="gc-line gc-chips">
        {(['choice', 'tf'] as const).map((t) => (
          <button
            type="button"
            aria-pressed={type === t}
            key={t}
            onClick={() => {
              setType(t);
              setValue('');
            }}
          >
            {formats[t]}
          </button>
        ))}
      </div>
      <label>
        {type === 'choice'
          ? 'Mỗi chữ A, B, C hoặc D tạo một câu.'
          : 'Mỗi nhóm bốn ký tự Đ hoặc S tạo một cụm.'}
        <input
          value={value}
          maxLength={1200}
          placeholder={type === 'choice' ? 'B A D C C B' : 'SĐĐS, ĐĐSS'}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      {value.trim() && !keys.length && (
        <p role="alert" className="gc-warn">
          {type === 'choice' ? 'Chỉ dùng A, B, C hoặc D.' : 'Mỗi cụm cần đủ bốn ý. Ví dụ SĐĐS.'}
        </p>
      )}
      {keys.length > space && <p role="alert">Chỉ còn chỗ cho {space} câu.</p>}
      <button
        type="button"
        disabled={!keys.length || keys.length > space}
        onClick={() => {
          add(keys.map((answer) => ({ ...make(type), answer })));
          setValue('');
        }}
      >
        <Plus />
        Thêm {keys.length} {type === 'tf' ? 'cụm' : 'câu'} vào phiếu
      </button>
    </div>
  );
}
export default function Composer({ db, room, run, refresh, busy, done, selected }: Props) {
  const [step, setStep] = useState(0),
    [error, setError] = useState(''),
    [dirty, setDirty] = useState(false);
  const [grade, setGrade] = useState(room.grade),
    [rooms, setRooms] = useState(selected.length ? selected : [room.id]);
  const [individual, setIndividual] = useState(false),
    [chosen, setChosen] = useState<string[]>([]),
    [search, setSearch] = useState('');
  const [kind, setKind] = useState<Mode>('practice'),
    [title, setTitle] = useState(''),
    [instructions, setInstructions] = useState('');
  const [due, setDue] = useState(localDate(db.time + 7 * 86400000)),
    [opens, setOpens] = useState(''),
    [late, setLate] = useState(true);
  const [limit, setLimit] = useState(0),
    [policy, setPolicy] = useState<Settings['policy']>('best'),
    [tf, setTf] = useState<Settings['tf']>('even');
  const [questions, setQuestions] = useState<Question[]>([]),
    [parts, setParts] = useState<Record<string, number>>({}),
    [custom, setCustom] = useState(false);
  const [file, setFile] = useState<Attachment>(),
    [bank, setBank] = useState(false);
  const [lesson, setLesson] = useState(''),
    [section, setSection] = useState(''),
    [sectionTitle, setSectionTitle] = useState(''),
    [model, setModel] = useState(THREE_D_LIBRARY[0].href),
    [link, setLink] = useState('');
  const [sent, setSent] = useState('');
  const exam = kind === 'exam',
    outline = kind === 'outline',
    study = mastery(kind),
    paper = !study && !outline && !!file;
  const available = db.rooms.filter((r) => !r.archived && r.year === room.year).sort(orderRooms);
  const grades = [...new Set(available.map((r) => r.grade))].sort((a, b) => a - b);
  const candidates = available.filter((r) => r.grade === grade);
  const groups = candidates.filter((r) => rooms.includes(r.id));
  const people = groups.flatMap((r) => recipientsFor(db, r));
  const recipients = individual ? people.filter((p) => chosen.includes(p.id)) : people;
  const actual = groups.filter((r) => recipients.some((p) => p.roomId === r.id));
  const visible = people.filter((p) => match(p.room + ' ' + p.name + ' ' + p.username, search));
  const types = Object.keys(formats) as Format[];
  const sections = types.filter((t) => questions.some((q) => q.type === t));
  const sum = sections.reduce((a, t) => a + (parts[t] || 0), 0);
  const missing = questions.flatMap((q, i) => (validQuestion(q, paper) ? [] : [i]));
  const scoring =
    limit === 1
      ? 'Một lượt'
      : (limit ? limit + ' lượt' : 'Không giới hạn lượt') +
        ' · Lấy điểm ' +
        { best: 'cao nhất', last: 'lần gần nhất', first: 'lần đầu' }[policy];
  useLeaveWarning(
    dirty && !sent,
    'Đề đang soạn chưa được giao. Nếu rời trang, nội dung chưa lưu sẽ mất. Tiếp tục?',
  );
  function update(list: Question[]) {
    setDirty(true);
    setQuestions(list);
    setError('');
    const active = types.filter((t) => list.some((q) => q.type === t));
    if (!list.length) {
      setCustom(false);
      setParts({});
    } else if (!custom && active.join() !== sections.join()) setParts(evenParts(active));
  }
  function add(qs: Question[]) {
    if (qs.length + questions.length > 120) {
      setError('Mỗi đề có tối đa 120 câu.');
      return;
    }
    update([...questions, ...qs]);
    setBank(false);
    scrollToWork('gc-edit-' + questions.length);
  }
  function change(mode: Mode) {
    if (mode === kind) return;
    const compatible = ['practice', 'exam'].includes(kind) && ['practice', 'exam'].includes(mode);
    if (!compatible) {
      if (
        (questions.some((q) => q.prompt || q.answer || q.options.some(Boolean)) || file || link || lesson) &&
        !confirm('Đổi loại bài sẽ xóa phần nội dung đang soạn. Tiếp tục?')
      )
        return;
      setFile(undefined);
      setLesson('');
      setSection('');
      setSectionTitle('');
      setLink('');
      setBank(false);
      setCustom(false);
      setQuestions(mastery(mode) ? [make('short')] : []);
      setParts(mastery(mode) ? { short: 10 } : {});
    }
    setKind(mode);
    setLimit(mode === 'exam' ? 1 : 0);
    setError('');
    setDirty(true);
  }
  function checkFirst() {
    if (!title.trim()) return 'Điền tên bài.';
    if (!recipients.length) return 'Chọn ít nhất một học sinh đang hoạt động.';
    if (!due || !Number.isFinite(vietTime(due)) || vietTime(due) <= db.time)
      return 'Hạn cần sau thời điểm hiện tại.';
    if (exam && opens && !(vietTime(opens) < vietTime(due))) return 'Giờ mở phải trước giờ đóng.';
    return '';
  }
  function checkContent() {
    if (outline) {
      if (!file && !link.trim()) return 'Chọn tệp hoặc nhập đường dẫn đề cương.';
      if (link.trim() && (!URL.canParse(link) || !/^https:\/\//i.test(link.trim())))
        return 'Đường dẫn đề cương cần bắt đầu bằng https://';
      return '';
    }
    if (kind === 'reading' && !lesson) return 'Hãy chọn bài đọc.';
    if (!questions.length) return 'Thêm ít nhất một câu hỏi.';
    if (missing.length)
      return (
        'Câu ' +
        missing
          .slice(0, 5)
          .map((i) => i + 1)
          .join(', ') +
        (missing.length > 5 ? '…' : '') +
        ' còn thiếu nội dung hoặc đáp án.'
      );
    if (Math.abs(sum - 10) > 0.00001 || sections.some((t) => !(parts[t] > 0)))
      return 'Mỗi phần cần có điểm và tổng điểm phải bằng 10.';
    if (sections.some((t) => Math.abs(parts[t] * 100 - Math.round(parts[t] * 100)) > 0.000001))
      return 'Điểm mỗi phần chỉ có tối đa hai chữ số sau dấu phẩy.';
    if ((parts.essay || 0) * 100 + 1e-8 < questions.filter((q) => q.type === 'essay').length)
      return 'Hãy chia ít nhất 0,01 điểm cho mỗi câu tự luận để có thể chấm từng câu.';
    return '';
  }
  function move(index: number) {
    const err = index > step ? checkFirst() || (index === 2 ? checkContent() : '') : '';
    setError(err);
    if (err) {
      scrollToWork('gc-issue');
      return;
    }
    setStep(index);
    scrollToWork();
  }
  function publish() {
    const error = checkFirst() || checkContent();
    if (error) {
      setError(error);
      return;
    }
    const settings: Settings = {
      opens: exam && opens ? vietTime(opens) : 0,
      lesson,
      section,
      sectionTitle: section ? sectionTitle : '',
      model: kind === 'model' ? model : '',
      late: !exam && !outline && late,
      limit,
      tf,
      policy,
    };
    run(
      async () => {
        const r = await call('publish', {
          kind,
          title: title.trim(),
          instructions,
          link: outline ? link.trim() : '',
          material: file?.id,
          rooms: actual.map((r) => r.id),
          pupils: individual ? recipients.map((p) => p.id) : null,
          settings,
          due: vietTime(due),
          questions: questions.map((q, i) => ({
            ...q,
            prompt: q.prompt.trim() || 'Theo đề gốc, câu ' + (i + 1),
            points: parts[q.type] / questions.filter((x) => x.type === q.type).length,
          })),
        });
        setSent(r.id);
        await refresh();
        done(actual[0].id, r.id, actual.length > 1);
      },
      'Đã giao “' + title.trim() + '” cho ' + recipients.length + ' học sinh.',
    );
  }
  if (sent)
    return (
      <div className="gc-panel gc-stack">
        <h2>Đã giao bài</h2>
        <button
          disabled={busy}
          onClick={() =>
            run(async () => {
              await refresh();
              done(actual[0].id, sent, actual.length > 1);
            })
          }
        >
          Xem bài đã giao
        </button>
      </div>
    );
  const issue = step === 0 ? checkFirst() : step === 2 ? checkFirst() || checkContent() : checkContent();
  return (
    <div
      className="gc-stack"
      id="gc-work"
      tabIndex={-1}
      onChange={() => {
        setDirty(true);
        setError('');
      }}
    >
      <nav className="gc-steps" aria-label="Các bước giao bài">
        {['Người nhận và hạn', 'Nội dung', 'Kiểm tra và giao'].map((label, i) => (
          <button
            key={i}
            disabled={busy || i > step + 1}
            aria-current={step === i ? 'step' : undefined}
            onClick={() => move(i)}
          >
            <b>{i < step ? <Check /> : i + 1}</b>
            <span>{label}</span>
          </button>
        ))}
      </nav>
      {step === 0 && (
        <div className="gc-compose">
          <div className="gc-panel gc-stack">
            <h2>Thông tin bài</h2>
            <div className="gc-line gc-chips" role="group" aria-label="Loại bài">
              {Object.entries(kinds).map(([id, name]) => (
                <button key={id} aria-pressed={kind === id} onClick={() => change(id as Mode)}>
                  {name}
                </button>
              ))}
            </div>
            <label>
              Tên bài
              <input
                required
                value={title}
                maxLength={150}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ví dụ, Kiểm tra giữa kì I"
              />
            </label>
            <label>
              Hướng dẫn cho học sinh{' '}
              <textarea
                maxLength={4500}
                value={instructions}
                placeholder="Có thể để trống"
                onChange={(e) => setInstructions(e.target.value)}
              />
            </label>
            <div className="gc-grid">
              {exam && (
                <label>
                  Giờ mở chung
                  <input type="datetime-local" value={opens} onChange={(e) => setOpens(e.target.value)} />
                  <small>Để trống nếu mở ngay.</small>
                </label>
              )}
              <label>
                {exam ? 'Giờ đóng chung' : outline ? 'Mốc cần đọc' : 'Hạn nộp'} · giờ Việt Nam
                <input type="datetime-local" required value={due} onChange={(e) => setDue(e.target.value)} />
              </label>
              {!exam && !outline && (
                <label className="gc-inline">
                  <input type="checkbox" checked={late} onChange={(e) => setLate(e.target.checked)} />
                  Cho phép nộp trễ
                </label>
              )}
            </div>
            <div className="gc-line gc-chips">
              {[1, 3, 7].map((n) => (
                <button
                  key={n}
                  aria-pressed={due === localDate(db.time + n * 86400000)}
                  onClick={() => {
                    setError('');
                    setDirty(true);
                    setDue(localDate(db.time + n * 86400000));
                  }}
                >
                  Sau {n} ngày
                </button>
              ))}
            </div>
            {!study && !outline && (
              <div className="gc-grid">
                <label>
                  Số lượt làm
                  <select value={limit} onChange={(e) => setLimit(+e.target.value)}>
                    {!exam && <option value={0}>Không giới hạn</option>}
                    {Array.from({ length: 10 }, (_, i) => (
                      <option value={i + 1} key={i}>
                        {i === 0 ? '1 lượt · Không nộp lại' : i + 1 + ' lượt'}
                      </option>
                    ))}
                  </select>
                </label>
                {limit !== 1 && (
                  <label>
                    Điểm hiển thị
                    <select value={policy} onChange={(e) => setPolicy(e.target.value as Settings['policy'])}>
                      <option value="best">Cao nhất</option>
                      <option value="last">Lần gần nhất</option>
                      <option value="first">Lần đầu</option>
                    </select>
                  </label>
                )}
              </div>
            )}
            {exam && (
              <p className="gc-hint">
                Cả lớp dùng chung giờ đóng. Bản nháp chưa nộp sẽ không tính điểm. Học sinh xem điểm và đáp án
                sau khi đóng đề.
              </p>
            )}
            {study && <p>Học sinh được thử lại đến khi trả lời đúng câu ngắn.</p>}
          </div>
          <div className="gc-panel gc-stack">
            <div className="gc-line spread">
              <h2>Giao cho</h2>
              <select
                className="compact"
                aria-label="Chọn khối nhận bài"
                value={grade}
                onChange={(e) => {
                  const g = +e.target.value;
                  if (
                    (questions.length || file || lesson || title) &&
                    !confirm(
                      'Chuyển khối và chọn lại người nhận? Hãy kiểm tra nội dung phù hợp với khối mới.',
                    )
                  )
                    return;
                  setGrade(g);
                  setRooms([]);
                  setChosen([]);
                  setLesson('');
                  setSection('');
                  setSectionTitle('');
                  setSearch('');
                  setBank(false);
                }}
              >
                {grades.map((g) => (
                  <option key={g} value={g}>
                    Khối {g}
                  </option>
                ))}
              </select>
            </div>
            <div className="gc-line spread">
              <b>
                {recipients.length} học sinh · {actual.length} lớp
              </b>
              <button
                className="bare"
                onClick={() => {
                  setRooms(groups.length === candidates.length ? [] : candidates.map((r) => r.id));
                  setChosen([]);
                }}
              >
                {groups.length === candidates.length ? 'Bỏ chọn lớp' : 'Chọn cả khối'}
              </button>
            </div>
            <div className="gc-rooms">
              {candidates.map((r) => {
                const n = recipientsFor(db, r).length;
                return (
                  <label className="gc-inline pick" key={r.id}>
                    <input
                      type="checkbox"
                      checked={rooms.includes(r.id)}
                      onChange={() => {
                        setRooms(toggle(rooms, r.id));
                        setChosen(
                          chosen.filter((id) => !people.some((p) => p.roomId === r.id && p.id === id)),
                        );
                      }}
                    />
                    <span>
                      <b>{r.title}</b>
                      <small>{n} học sinh</small>
                    </span>
                  </label>
                );
              })}
            </div>
            <label className="gc-inline">
              <input type="checkbox" checked={individual} onChange={(e) => setIndividual(e.target.checked)} />
              Chọn từng học sinh
            </label>
            {individual && (
              <>
                <input
                  aria-label="Tìm người nhận"
                  placeholder="Tìm tên, tài khoản hoặc lớp"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <div className="gc-line">
                  <button
                    disabled={!visible.length}
                    onClick={() => setChosen([...new Set([...chosen, ...visible.map((p) => p.id)])])}
                  >
                    Chọn {visible.length} em đang hiện
                  </button>
                  <button className="bare" onClick={() => setChosen([])}>
                    Bỏ chọn hết
                  </button>
                </div>
                <div className="gc-scroll">
                  {visible.map((p) => (
                    <label key={p.id} className="gc-inline gc-item">
                      <input
                        type="checkbox"
                        checked={chosen.includes(p.id)}
                        onChange={() => setChosen(toggle(chosen, p.id))}
                      />
                      {p.room} · {p.name} ({p.username})
                    </label>
                  ))}
                  {!visible.length && <p>Chưa có học sinh phù hợp.</p>}
                </div>
              </>
            )}
          </div>
        </div>
      )}
      {step === 1 && (
        <>
          <div className="gc-panel gc-stack">
            <div className="gc-line spread">
              <div>
                <h2>{title}</h2>
                <p>
                  {kinds[kind]} · {actual.map((r) => r.title).join(', ')} · {recipients.length} học sinh
                </p>
              </div>
              {!study && !outline && (
                <button onClick={() => setBank(!bank)}>
                  <LibraryBig />
                  {bank ? 'Đóng kho' : 'Kho câu hỏi'}
                </button>
              )}
            </div>
            {kind === 'reading' && (
              <div className="gc-grid">
                <Lesson
                  grade={grade}
                  id={lesson}
                  change={(v) => {
                    setLesson(v);
                    setSection('');
                    setSectionTitle('');
                  }}
                />
                <Sections id={lesson} section={section} select={setSection} onTitle={setSectionTitle} />
              </div>
            )}
            {kind === 'model' && (
              <label>
                Mô hình 3D
                <select value={model} onChange={(e) => setModel(e.target.value as typeof model)}>
                  {THREE_D_LIBRARY.map((x) => (
                    <option value={x.href} key={x.id}>
                      {x.title}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {!study && (
              <>
                {outline && (
                  <label>
                    Đường dẫn đề cương
                    <input
                      type="url"
                      placeholder="https://"
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                    />
                  </label>
                )}
                <div className="gc-line spread">
                  {file ? (
                    <>
                      <b>{file.name}</b>
                      <button
                        disabled={busy}
                        onClick={() => {
                          setFile(undefined);
                          setError('');
                        }}
                      >
                        Gỡ tệp
                      </button>
                    </>
                  ) : (
                    <>
                      <div>
                        <b>{outline ? 'Đính kèm đề cương' : 'Dùng đề gốc có sẵn'}</b>
                        <small>
                          {outline
                            ? 'Chọn tệp hoặc điền đường dẫn.'
                            : 'Tải đề lên để nhập đáp án bên cạnh. Bạn cũng có thể tự soạn hoặc chọn câu từ kho.'}
                        </small>
                      </div>
                      <PickFile word={outline} change={setFile} run={run} disabled={busy} />
                    </>
                  )}
                </div>
              </>
            )}
            {bank && <Bank grade={grade} add={add} />}
            {error && (
              <p role="alert" className="gc-alert">
                {error}
              </p>
            )}
          </div>
          {outline && file && <Paper file={file} />}
          {!outline && (
            <div className={paper ? 'gc-dual' : 'gc-stack'}>
              {paper && <Paper file={file!} />}
              <div className="gc-stack">
                <div className="gc-panel gc-stack">
                  <div className="gc-line spread">
                    <h2>
                      {study ? 'Câu hỏi sau khi học' : paper ? 'Phiếu trả lời' : 'Nội dung đề'} ·{' '}
                      {questions.length} câu
                    </h2>
                    {missing.length > 0 && (
                      <button className="bare gc-warn" onClick={() => scrollToWork('gc-edit-' + missing[0])}>
                        Còn {missing.length} câu thiếu
                      </button>
                    )}
                  </div>
                  {paper && <KeyEntry add={add} space={120 - questions.length} />}
                  {questions.length > 4 && (
                    <div className="gc-numbers">
                      {questions.map((_, i) => (
                        <button
                          key={i}
                          aria-label={'Sửa câu ' + (i + 1)}
                          className={missing.includes(i) ? '' : 'answered'}
                          onClick={() => scrollToWork('gc-edit-' + i)}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                  )}
                  {questions.map((q, i) => (
                    <div id={'gc-edit-' + i} key={i} tabIndex={-1} className="gc-editor">
                      <QuestionEditor
                        q={q}
                        number={i + 1}
                        original={paper && !q.prompt}
                        patch={(patch) =>
                          setQuestions(questions.map((item, j) => (i === j ? { ...item, ...patch } : item)))
                        }
                        remove={
                          study
                            ? undefined
                            : () => {
                                if (
                                  (!q.answer && !q.prompt && !q.why && !q.options.some(Boolean)) ||
                                  confirm('Xóa câu ' + (i + 1) + ' khỏi đề?')
                                )
                                  update(questions.filter((_, j) => j !== i));
                              }
                        }
                      />
                    </div>
                  ))}
                  {!study && (
                    <div className="gc-line gc-add">
                      {types.map((t) => (
                        <button
                          key={t}
                          type="button"
                          disabled={questions.length >= 120 || (t === 'file' && sections.includes(t))}
                          onClick={() => add([make(t)])}
                        >
                          <Plus />
                          {formats[t]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {!!questions.length && !study && (
                  <div className="gc-panel gc-stack">
                    <div className="gc-line spread">
                      <h3>
                        Điểm từng phần{' '}
                        <span className={Math.abs(sum - 10) < 0.00001 ? 'gc-good' : 'gc-warn'}>
                          {+sum.toFixed(2)} / 10
                        </span>
                      </h3>
                      <button
                        onClick={() => {
                          setParts(evenParts(sections));
                          setCustom(false);
                        }}
                      >
                        Chia đều các phần
                      </button>
                    </div>
                    <div className="gc-grid">
                      {sections.map((t) => {
                        const n = questions.filter((q) => q.type === t).length;
                        const perQuestion = (parts[t] || 0) / n;
                        const display = Math.round(perQuestion * 100) / 100;
                        return (
                          <label key={t}>
                            {formats[t]} · {n} câu
                            <input
                              type="number"
                              inputMode="decimal"
                              min=".01"
                              max="10"
                              step=".01"
                              value={parts[t] || ''}
                              onChange={(e) => {
                                setCustom(true);
                                setParts({ ...parts, [t]: +e.target.value });
                              }}
                            />
                            <small>
                              {Math.abs(display - perQuestion) > 1e-8 ? '≈ ' : ''}
                              {display} điểm mỗi câu
                            </small>
                          </label>
                        );
                      })}
                    </div>
                    {sections.includes('tf') && (
                      <label>
                        Chấm từng cụm đúng / sai
                        <select value={tf} onChange={(e) => setTf(e.target.value as Settings['tf'])}>
                          <option value="even">Mỗi ý đúng được 25%</option>
                          <option value="scale">Đúng 1, 2, 3, 4 ý được 10%, 25%, 50%, 100%</option>
                        </select>
                      </label>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
      {step === 2 && (
        <div className="gc-compose">
          <div className="gc-panel gc-stack">
            <div className="gc-line spread">
              <span className="gc-tag">
                {kinds[kind]} · Khối {grade}
              </span>
              <button onClick={() => move(1)}>Sửa nội dung</button>
            </div>
            <h2>{title}</h2>
            {instructions && <p className="pre">{instructions}</p>}
            {lesson && (
              <b>
                {lessonName(lesson)} · {sectionTitle || 'Cả bài'}
              </b>
            )}
            {kind === 'model' && <b>{THREE_D_LIBRARY.find((x) => x.href === model)?.title}</b>}
            {file && <b>{file.name}</b>}
            {outline && link && <p>{link}</p>}
            {!outline && (
              <>
                <h3>
                  {questions.length} câu · {+sum.toFixed(2)} điểm
                </h3>
                {sections.map((t) => (
                  <div className="gc-line spread" key={t}>
                    <span>
                      {formats[t]} · {questions.filter((q) => q.type === t).length} câu
                    </span>
                    <b>{parts[t]} điểm</b>
                  </div>
                ))}
                {sections.includes('tf') && (
                  <p>{tf === 'even' ? 'Chia đều điểm cho từng ý.' : 'Chấm theo số ý đúng trong cụm.'}</p>
                )}
                <details>
                  <summary>Soát câu hỏi và đáp án</summary>
                  {questions.map((q, i) => (
                    <div key={i} className="gc-item">
                      <b className="pre">
                        Câu {i + 1} · {q.prompt || formats[q.type]}
                      </b>
                      {q.options.map(
                        (o, j) =>
                          o && (
                            <p key={j}>
                              {(q.type === 'tf' ? 'abcd' : 'ABCD')[j]}. {o}
                            </p>
                          ),
                      )}
                      <p className="gc-good">
                        {q.answer ? 'Đáp án · ' + displayAnswer(q, q.answer) : 'Giáo viên chấm'}
                      </p>
                    </div>
                  ))}
                </details>
              </>
            )}
          </div>
          <div className="gc-panel gc-stack">
            <div className="gc-line spread">
              <h3>Người nhận</h3>
              <button onClick={() => move(0)}>Sửa thông tin</button>
            </div>
            {actual.map((r) => (
              <div key={r.id} className="gc-item">
                <b>
                  {r.title} · {recipients.filter((p) => p.roomId === r.id).length} học sinh
                </b>
                {individual && (
                  <p>
                    {recipients
                      .filter((p) => p.roomId === r.id)
                      .map((p) => p.name + ' (' + p.username + ')')
                      .join(', ')}
                  </p>
                )}
              </div>
            ))}
            <div className="gc-hint">
              {exam && <p>Mở đề · {opens ? stamp(vietTime(opens)) : 'Ngay khi giao'}</p>}
              <b>
                {exam ? 'Đóng đề' : outline ? 'Mốc cần đọc' : 'Hạn nộp'} · {stamp(vietTime(due))}
              </b>
              {!outline && <p>{study ? 'Trả lời đúng câu ngắn để hoàn thành' : scoring}</p>}
              {exam ? (
                <p>Hiện điểm và đáp án sau khi đóng đề.</p>
              ) : (
                !outline && <p>{late ? 'Cho phép nộp trễ.' : 'Không nhận bài trễ.'}</p>
              )}
            </div>
          </div>
        </div>
      )}
      <div className="gc-panel gc-line spread gc-actions" id="gc-issue" tabIndex={-1}>
        <div>
          <b>
            {recipients.length} học sinh · {actual.length} lớp
            {step > 0 && !outline ? ' · ' + questions.length + ' câu' : ''}
          </b>
          {(issue || error) && (
            <small role="status" className="gc-warn">
              {error || issue}
            </small>
          )}
        </div>
        <div className="gc-line">
          {step > 0 && (
            <button disabled={busy} onClick={() => move(step - 1)}>
              Quay lại
            </button>
          )}
          {step < 2 ? (
            <button disabled={busy} className="prime" key="continue" onClick={() => move(step + 1)}>
              {step === 0 ? 'Soạn nội dung' : 'Xem lại trước khi giao'}
            </button>
          ) : (
            <button
              disabled={busy || !!issue}
              className="prime"
              key="publish"
              onClick={(e) => {
                if (e.detail <= 1) publish();
              }}
            >
              <Send />
              {busy ? 'Đang giao…' : 'Giao cho ' + recipients.length + ' học sinh'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
