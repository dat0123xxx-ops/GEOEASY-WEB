import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ArrowUpRight,
  Users,
  UserPlus,
  ClipboardCheck,
  ChartNoAxesColumn,
  Plus,
  Send,
  LayoutGrid,
  GraduationCap,
  School,
  Clock3,
} from 'lucide-react';
import { call, roster, yearName, localDate, toggle, type Controls, type Panel } from './api';
import { match, orderRooms, roomSummary, recipientsFor } from './workflow';
import { type Log, type Room, type Pupil } from './types';
import { Lesson, Sections, lessonName } from './Curriculum';
import { useLeaveWarning } from './interaction';
import { switchAccount } from './Page';
import Composer from './Composer';
import Reports from './Reports';

const tabs = ['Tổng quan', 'Thành viên', 'Sổ dạy', 'Bài đã giao', 'Báo cáo', 'Giao bài'];
const icons = [LayoutGrid, Users, BookOpen, ClipboardCheck, ChartNoAxesColumn, Send];

function Create({
  db,
  run,
  busy,
  refresh,
  show,
  from,
}: { show: (id: string) => void; from?: Room } & Controls) {
  const [year, setYear] = useState(from ? from.year + 1 : 2026);
  return (
    <form
      className="gc-stack gc-panel"
      onSubmit={(e) => {
        e.preventDefault();
        const o = Object.fromEntries(new FormData(e.currentTarget));
        run(async () => {
          const r = await call('createRoom', { title: o.title, grade: +o.grade, year, from: from?.id });
          await refresh();
          show(r.id);
        }, 'Đã tạo lớp.');
      }}
    >
      <h3>{from ? 'Chuyển cả danh sách ' + from.title + ' lên năm học mới' : 'Tạo lớp mới'}</h3>
      {from && (
        <p>Lớp cũ và kết quả sẽ được lưu trữ. {roster(db, from).length} học sinh sẽ được đưa vào lớp mới.</p>
      )}
      <div className="gc-grid">
        <label>
          Tên lớp
          <input name="title" placeholder="Ví dụ, 10B" required maxLength={42} />
        </label>
        <label>
          Khối
          <select name="grade" defaultValue={from ? Math.min(12, from.grade + 1) : 10}>
            {[6, 7, 8, 9, 10, 11, 12].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label>
          Năm bắt đầu
          <input
            type="number"
            min={2020}
            max={2099}
            value={year}
            onChange={(e) => setYear(+e.target.value)}
            disabled={!!from}
            required
          />
        </label>
      </div>
      <button className="prime" disabled={busy}>
        {from ? 'Lưu lớp cũ và chuyển danh sách' : 'Tạo lớp'} · {year}–{year + 1}
      </button>
    </form>
  );
}

function RoomCode({ room, act }: Panel) {
  const [qr, setQr] = useState('');
  const url = location.origin + '/lop-cua-em?ma=' + room.code;
  useEffect(() => {
    let keep = true;
    import('qrcode')
      .then((q) => q.default.toDataURL(url, { width: 280, margin: 2 }))
      .then((x) => {
        if (keep) setQr(x);
      })
      .catch(() => setQr(''));
    return () => {
      keep = false;
    };
  }, [url]);
  return (
    <aside className="gc-panel gc-stack gc-code">
      <h3>Mã vào lớp {room.title}</h3>
      {qr && <img src={qr} width="174" height="174" alt={'Mã QR lớp ' + room.title} />}
      <strong>{room.code}</strong>
      <p>
        Mã mẫu chỉ dùng trong trình duyệt này. Chọn Thử đăng nhập học sinh rồi nhập mã để xin vào lớp. Quét QR
        trên máy khác sẽ mở một bản mẫu riêng.
      </p>
      <div className="gc-line">
        {qr && (
          <a className="btn" href={qr} download={'QR-' + room.title + '.png'}>
            Tải QR
          </a>
        )}
        <button
          onClick={() =>
            confirm('Đổi mã sẽ làm mã QR cũ hết hiệu lực. Tiếp tục?') && act('code', { room: room.id })
          }
        >
          Đổi mã
        </button>
      </div>
    </aside>
  );
}

function Members(props: Panel & { show: (id: string) => void; report: (id: string) => void }) {
  const { db, room, act, run, show, report } = props,
    waiting = roster(db, room, 'pending'),
    people = roster(db, room);
  const [filter, setFilter] = useState(''),
    [selected, setSelected] = useState<string[]>([]),
    [key, setKey] = useState(''),
    [move, setMove] = useState(false);
  const review = async (approve: boolean, pupils = selected) => {
    if (!approve && !confirm('Từ chối các yêu cầu đã chọn?')) return;
    if (
      await act(
        'review',
        { room: room.id, pupils, approve },
        approve ? 'Đã duyệt vào lớp.' : 'Đã từ chối yêu cầu.',
      )
    )
      setSelected([]);
  };
  const reset = async (p: Pupil) => {
    if (!confirm('Bạn đã xác minh ' + p.name + ' và muốn tạo mã đặt lại?')) return;
    const r = await act('resetCode', { pupil: p.id }, '');
    if (r) setKey(p.username + ' · ' + r.key);
  };
  return (
    <div className="gc-split">
      <div className="gc-stack">
        {!!waiting.length && !room.archived && (
          <div className="gc-panel gc-stack">
            <div className="gc-line spread">
              <h2>{waiting.length} yêu cầu vào lớp</h2>
              <button
                onClick={() =>
                  setSelected(selected.length === waiting.length ? [] : waiting.map((p) => p.id))
                }
              >
                {selected.length === waiting.length ? 'Bỏ chọn' : 'Chọn tất cả'}
              </button>
            </div>
            {waiting.map((p) => {
              const prior = db.members.find(
                (m) => m.pupil === p.id && m.year === room.year && m.status === 'active',
              );
              return (
                <div className="gc-row" key={p.id}>
                  <label className="gc-inline">
                    <input
                      type="checkbox"
                      checked={selected.includes(p.id)}
                      onChange={() => setSelected(toggle(selected, p.id))}
                    />
                    {p.name} · {p.username}
                    {prior &&
                      ' · Chuyển từ ' +
                        db.rooms.find((r) => r.id === prior.room)?.title +
                        ' và giữ toàn bộ kết quả'}
                  </label>
                  <button onClick={() => review(true, [p.id])}>Duyệt</button>
                </div>
              );
            })}
            <div className="gc-line">
              <button className="prime" disabled={!selected.length} onClick={() => review(true)}>
                Duyệt {selected.length} em
              </button>
              <button disabled={!selected.length} onClick={() => review(false)}>
                Từ chối
              </button>
            </div>
          </div>
        )}
        <div className="gc-panel gc-stack">
          <div className="gc-line spread">
            <h2>Danh sách · {people.length}</h2>
            <input
              aria-label="Tìm học sinh"
              className="compact"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Tên hoặc tài khoản"
            />
          </div>
          {key && (
            <div className="gc-alert">
              <strong>{key}</strong> · Dùng một lần trong 15 phút.{' '}
              <button onClick={() => setKey('')}>Ẩn mã</button>
            </div>
          )}
          {!people.length && <p>Chưa có học sinh được duyệt vào lớp {room.title}.</p>}
          {people
            .filter((p) => match(p.name + ' ' + p.username, filter))
            .map((p) => (
              <div className="gc-row" key={p.id}>
                <div>
                  <button className="bare" onClick={() => report(p.id)}>
                    {p.name}
                    <ArrowUpRight />
                  </button>
                  <small>
                    {p.username}
                    {!!p.disabled && ' · Đã khóa'}
                  </small>
                </div>
                <div className="gc-line">
                  {p.demo ? (
                    <button
                      disabled={!!p.disabled}
                      onClick={() => run(() => switchAccount('viewAs', { pupil: p.id }))}
                    >
                      Xem vai học sinh
                    </button>
                  ) : (
                    <button disabled={!!p.disabled} onClick={() => reset(p)}>
                      Cấp mã đặt lại
                    </button>
                  )}
                  <button
                    onClick={() =>
                      confirm('Thay đổi quyền đăng nhập của ' + p.name + '?') &&
                      act('disable', { pupil: p.id, disabled: !p.disabled })
                    }
                  >
                    {p.disabled ? 'Mở khóa' : 'Khóa'}
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
      <div className="gc-stack">
        {!room.archived && <RoomCode {...props} />}
        <div className="gc-panel gc-stack">
          <h3>Năm học {yearName(room)}</h3>
          <button onClick={() => setMove(!move)}>{move ? 'Hủy chuyển' : 'Chuyển lên năm học mới'}</button>
          <button
            onClick={() =>
              confirm('Thay đổi trạng thái lưu trữ lớp ' + room.title + '?') &&
              act('archive', { room: room.id, archived: !room.archived })
            }
          >
            {room.archived ? 'Khôi phục lớp' : 'Lưu trữ lớp'}
          </button>
        </div>
        {move && <Create {...props} from={room} show={show} />}
      </div>
    </div>
  );
}

function Journal({ db, room, act, busy }: Panel) {
  const [dirty, setDirty] = useState(false);
  useLeaveWarning(dirty, 'Buổi dạy đang ghi chưa được lưu. Rời sổ dạy?');
  const logs = db.logs.filter((x) => x.room === room.id),
    last = logs[0];
  const [edit, setEdit] = useState<Log>(),
    [lesson, setLesson] = useState(last?.lesson || ''),
    [section, setSection] = useState(last?.section || '');
  function select(log?: Log) {
    if (dirty && !confirm('Bỏ thay đổi chưa lưu trong sổ dạy?')) return;
    setDirty(false);
    setEdit(log);
    setLesson(log?.lesson || '');
    setSection(log?.section || '');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  return (
    <div className="gc-split">
      {!room.archived && (
        <form
          onChange={() => setDirty(true)}
          key={edit?.id || 'new'}
          className="gc-panel gc-stack"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget,
              b = Object.fromEntries(new FormData(form));
            if (
              await act(
                'journal',
                { ...b, id: edit?.id, lesson, section, periods: +b.periods, room: room.id },
                'Đã ghi sổ dạy.',
              )
            ) {
              setDirty(false);
              form.reset();
              setEdit(undefined);
            }
          }}
        >
          <h2>
            {edit ? 'Cập nhật buổi dạy' : 'Ghi buổi dạy'} · {room.title}
          </h2>
          <div className="gc-grid">
            <label>
              Ngày dạy
              <input
                name="day"
                required
                type="date"
                defaultValue={edit?.day || localDate(db.time).slice(0, 10)}
              />
            </label>
            <label>
              Số tiết
              <input
                required
                name="periods"
                type="number"
                min="1"
                max="20"
                defaultValue={edit?.periods || 1}
              />
            </label>
          </div>
          <Lesson
            grade={room.grade}
            id={lesson}
            change={(x) => {
              setLesson(x);
              setSection('');
            }}
          />
          <Sections title id={lesson} section={section} select={setSection} />
          <label>
            Kế hoạch dự kiến
            <textarea name="plan" defaultValue={edit?.plan} />
          </label>
          <label>
            Nội dung thực dạy
            <textarea required name="actual" defaultValue={edit?.actual} />
          </label>
          <label>
            Lý do chậm hoặc bù tiết
            <input name="reason" defaultValue={edit?.reason} />
          </label>
          <label>
            Ghi chú cho tiết sau
            <input name="note" defaultValue={edit?.note} />
          </label>
          <div className="gc-line">
            <button className="prime" disabled={busy}>
              Lưu sổ dạy
            </button>
            {edit && (
              <button type="button" onClick={() => select()}>
                Hủy sửa
              </button>
            )}
          </div>
        </form>
      )}
      <aside className="gc-panel gc-stack">
        <h2>Lịch sử dạy học</h2>
        {!logs.length && <p>Chưa có buổi dạy.</p>}
        {logs.map((x) => (
          <div className="gc-item gc-stack" key={x.id}>
            <small>
              {x.day.split('-').reverse().join('/')} · {x.periods} tiết
            </small>
            <strong>{lessonName(x.lesson)}</strong>
            <span>{x.section || 'Cả bài'}</span>
            {x.plan && <p>Dự kiến · {x.plan}</p>}
            <div>Thực dạy · {x.actual}</div>
            {x.reason && <p>Điều chỉnh · {x.reason}</p>}
            {x.note && <p>Tiết sau · {x.note}</p>}
            {!room.archived && <button onClick={() => select(x)}>Sửa buổi dạy</button>}
          </div>
        ))}
      </aside>
    </div>
  );
}
export default function Teacher(c: Controls) {
  const { db, act, busy } = c;
  const [tab, setTab] = useState(0),
    [chosen, setChosen] = useState(''),
    [create, setCreate] = useState(false),
    [pupil, setPupil] = useState(''),
    [filter, setFilter] = useState('');
  const [year, setYear] = useState(0),
    [grade, setGrade] = useState(0),
    [search, setSearch] = useState(''),
    [scope, setScope] = useState(''),
    [checked, setChecked] = useState<string[]>([]),
    [all, setAll] = useState(false),
    [initialTask, setInitialTask] = useState('');
  const reportSelection = useRef({ task: '', filter: '' });
  const current =
    (year && db.rooms.some((r) => r.year === year) ? year : 0) ||
    db.rooms.find((r) => r.id === chosen)?.year ||
    db.rooms.find((r) => !r.archived)?.year ||
    db.rooms[0]?.year;
  const inYear = db.rooms.filter((r) => r.year === current).sort(orderRooms);
  const active = inYear.filter((r) => !r.archived);
  const grades = [...new Set(active.map((r) => r.grade))].sort((a, b) => a - b);
  const rooms = active.filter((r) => !grade || grade === r.grade);
  const room = inYear.find((r) => r.id === chosen) || rooms[0] || inYear[0];
  const overview = useMemo(() => rooms.map((r) => roomSummary(db, r)), [db, current, grade]);
  const totals = overview.reduce(
    (a, x) => [a[0] + x.people.length, a[1] + x.pending, a[2] + x.ungraded, a[3] + x.missing],
    [0, 0, 0, 0],
  );
  const tiles = [
    ['Học sinh', Users, 'people'],
    ['Chờ duyệt', UserPlus, 'pending'],
    ['Lượt chờ chấm', ClipboardCheck, 'ungraded'],
    ['Bài chưa nộp', Clock3, 'missing'],
  ] as const;
  const selection = rooms.filter((r) => checked.includes(r.id));
  const recipients = selection.reduce((n, r) => n + recipientsFor(db, r).length, 0);
  const sample = db.people.find((p) => p.demo && !p.disabled);
  const visible = overview.filter(
    ({ r, pending, people, log }) =>
      (scope === 'pending' ? pending : scope === 'people' ? people.length : true) &&
      match(r.title + ' ' + (log ? lessonName(log.lesson) + ' ' + log.section : ''), search),
  );
  function go(index: number, id = '', person = '', mode = '', across = false, taskId = '') {
    if (id) {
      setChosen(id);
      const r = db.rooms.find((x) => x.id === id);
      if (r) {
        setYear(r.year);
        if (grade && r.grade !== grade) setGrade(0);
      }
    }
    reportSelection.current = { task: taskId, filter: mode };
    setTab(index);
    setCreate(false);
    setPupil(person);
    setFilter(mode);
    setAll(across);
    setInitialTask(taskId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function changeScope(y: number, g: number) {
    setYear(y);
    setGrade(g);
    setSearch('');
    setChecked([]);
    setChosen('');
    setScope('');
  }
  function compose(group: Room[]) {
    if (!group.length) return;
    setChecked(group.map((r) => r.id));
    go(5, group[0].id);
  }
  const startRooms =
    tab === 0 && selection.length ? selection : room && !room.archived ? [room] : rooms.slice(0, 1);
  const toolbarTab = tab === 0 || all ? rooms : inYear;
  const title = tab === 5 ? 'Giao bài' : tab === 0 ? 'Quản lý lớp học' : tabs[tab];
  return (
    <div className="gc-stack gc-hub">
      <div className="gc-line spread gc-title">
        <div>
          <h1>{title}</h1>
          {room && (
            <p>
              {tab === 0 || all
                ? rooms.length + ' lớp' + (grade ? ' · Khối ' + grade : '')
                : tab === 5
                  ? 'Soạn đề và nhiệm vụ'
                  : room.title + (room.archived ? ' · Đã lưu trữ' : '')}{' '}
              · Năm học {yearName(room)}
            </p>
          )}
        </div>
        <div className="gc-line">
          {tab === 0 && sample && (
            <button
              disabled={busy}
              onClick={() => c.run(() => switchAccount('viewAs', { pupil: sample.id }))}
            >
              <GraduationCap />
              Xem vai học sinh
            </button>
          )}
          {tab === 0 && (
            <button onClick={() => setCreate(!create)}>
              <Plus />
              {create ? 'Hủy' : 'Tạo lớp'}
            </button>
          )}
          {tab !== 5 && !!startRooms.length && (
            <button data-exit-class className="prime" disabled={busy} onClick={() => compose(startRooms)}>
              <Send />
              {tab === 0 && selection.length ? 'Giao cho ' + selection.length + ' lớp' : 'Giao bài'}
            </button>
          )}
          {tab === 5 && (
            <button
              data-exit-class
              disabled={busy}
              onClick={() => {
                setChecked([]);
                go(0);
              }}
            >
              Hủy soạn
            </button>
          )}
        </div>
      </div>
      {tab === 0 && db.previousClassRevision != null && (
        <aside className="gc-panel gc-stack">
          <h2>Trình duyệt này có dữ liệu lớp học riêng</h2>
          <p>
            Bạn có thể tiếp tục dùng danh sách hiện tại hoặc thay bằng 9 lớp trống năm học 2026–2027 gồm 6A1,
            6A2, 7A1, 7A2, 8A1, 8A2, 9A1, 9A2 và 10B.
          </p>
          <div className="gc-line">
            <button
              disabled={busy}
              onClick={() => {
                if (
                  !confirm(
                    'Xóa toàn bộ lớp, tài khoản dùng thử, bài tập, tệp, điểm và sổ dạy trong trình duyệt này để tạo 9 lớp trống? Không thể hoàn tác. Tiến độ tự học ngoài lớp vẫn được giữ.',
                  )
                )
                  return;
                c.run(async () => {
                  await call('replaceLocalClasses', { revision: db.previousClassRevision, confirmed: true });
                  location.reload();
                });
              }}
            >
              Thay bằng 9 lớp trống
            </button>
          </div>
        </aside>
      )}
      {create && (
        <Create
          {...c}
          show={(id) => {
            setYear(0);
            setGrade(0);
            setChecked([]);
            go(1, id);
          }}
        />
      )}
      {!db.rooms.length ? (
        <div className="gc-panel gc-welcome">
          <div className="gc-stack">
            <h2>Lớp học năm 2026–2027</h2>
            <p>6A1, 6A2, 7A1, 7A2, 8A1, 8A2, 9A1, 9A2 và 10B. Mỗi lớp có một mã riêng.</p>
            <button
              className="prime"
              disabled={busy}
              onClick={() => act('createClasses', {}, 'Đã tạo danh sách lớp.')}
            >
              <School />
              Tạo 9 lớp trống
            </button>
          </div>
          <div className="gc-scenery" aria-hidden="true">
            <span>6A1</span>
            <span>9A2</span>
            <span>10B</span>
          </div>
        </div>
      ) : (
        <>
          {tab !== 5 && (
            <div className="gc-line spread gc-toolbar">
              <nav className="gc-line" aria-label="Công việc giáo viên">
                {tabs.slice(0, 5).map((name, i) => {
                  const Icon = icons[i];
                  return (
                    <button
                      key={name}
                      disabled={busy}
                      data-exit-class
                      aria-current={i === tab ? 'page' : undefined}
                      onClick={() => go(i)}
                    >
                      <Icon />
                      {name}
                    </button>
                  );
                })}
              </nav>
              {tab === 0 ? (
                <div className="gc-line">
                  <select
                    className="compact"
                    aria-label="Khối lớp"
                    value={grade}
                    onChange={(e) => changeScope(current, +e.target.value)}
                  >
                    <option value={0}>Tất cả khối</option>
                    {grades.map((g) => (
                      <option value={g} key={g}>
                        Khối {g}
                      </option>
                    ))}
                  </select>
                  <select
                    className="compact"
                    aria-label="Năm học"
                    value={current}
                    onChange={(e) => changeScope(+e.target.value, 0)}
                  >
                    {[...new Set(db.rooms.map((r) => r.year))]
                      .sort((a, b) => b - a)
                      .map((y) => (
                        <option value={y} key={y}>
                          {y}–{y + 1}
                        </option>
                      ))}
                  </select>
                </div>
              ) : (
                <select
                  data-exit-class
                  data-previous={all ? '*' : room?.id}
                  aria-label="Chọn lớp"
                  className="compact"
                  disabled={busy}
                  value={all ? '*' : room?.id}
                  onChange={(e) =>
                    go(
                      tab,
                      e.target.value === '*' ? '' : e.target.value,
                      '',
                      reportSelection.current.filter,
                      e.target.value === '*',
                      reportSelection.current.task,
                    )
                  }
                >
                  {tab === 3 && !!rooms.length && (
                    <option value="*">{grade ? 'Tất cả lớp khối ' + grade : 'Tất cả lớp đang dạy'}</option>
                  )}
                  {toolbarTab.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title} · {yearName(r)}
                      {r.archived ? ' · Đã lưu' : ''}
                    </option>
                  ))}
                </select>
              )}
            </div>
          )}
          {tab === 0 ? (
            <>
              <div className="gc-stats">
                {tiles.map(([name, Icon, key], i) => (
                  <button
                    key={key}
                    disabled={!totals[i]}
                    aria-pressed={scope === key}
                    onClick={() => {
                      if (i > 1) {
                        go(3, '', '', key, true);
                        return;
                      }
                      setScope(scope === key ? '' : key);
                      setSearch('');
                    }}
                  >
                    <Icon />
                    <span>{name}</span>
                    <b>{totals[i]}</b>
                  </button>
                ))}
              </div>
              <section className="gc-panel gc-overview">
                <div className="gc-line spread">
                  <h2>
                    {scope === 'pending'
                      ? 'Lớp chờ duyệt'
                      : scope === 'people'
                        ? 'Lớp có học sinh'
                        : 'Tiến độ giảng dạy'}{' '}
                    <small>· {visible.length} lớp</small>
                  </h2>
                  <div className="gc-line">
                    {(scope || search) && (
                      <button
                        className="bare"
                        onClick={() => {
                          setScope('');
                          setSearch('');
                        }}
                      >
                        Xóa bộ lọc
                      </button>
                    )}
                    <input
                      className="compact"
                      aria-label="Tìm lớp hoặc bài dạy"
                      placeholder="Tìm lớp hoặc bài dạy"
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>
                {selection.length ? (
                  <div className="gc-line spread gc-hint gc-selection">
                    <div role="status" aria-live="polite">
                      <b title={selection.map((r) => r.title).join(', ')}>
                        {selection.map((r) => r.title).join(', ')}
                      </b>{' '}
                      · {recipients} học sinh
                      <small>Chọn thêm lớp cùng khối {selection[0].grade} để giao chung một đề.</small>
                    </div>
                    <div className="gc-line">
                      <button className="bare" onClick={() => setChecked([])}>
                        Bỏ chọn
                      </button>
                      <button className="prime" onClick={() => compose(selection)}>
                        <Send />
                        Giao bài chung
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="gc-helper">
                    {totals[0] === 0 && totals[1] === 0
                      ? 'Chọn tên lớp để xem mã vào lớp và mã QR. Khi có học sinh xin vào, bạn có thể duyệt tại mục Thành viên.'
                      : 'Chọn ô cạnh tên lớp để giao bài chung. Nhấn số liệu để mở danh sách tương ứng.'}
                  </p>
                )}
                <div className="gc-roomline caption">
                  <span>Lớp</span>
                  <span>Buổi dạy gần nhất</span>
                  <span>Chờ duyệt</span>
                  <span>Chờ chấm</span>
                  <span>Chưa nộp</span>
                  <span>Thao tác</span>
                </div>
                {visible.map(({ r, people, log, pending, ungraded, missing, assigned }) => (
                  <div className={'gc-roomline' + (checked.includes(r.id) ? ' picked' : '')} key={r.id}>
                    <div className="gc-line gc-roomcell">
                      <label className="gc-choose-room">
                        <input
                          type="checkbox"
                          aria-label={'Chọn lớp ' + r.title}
                          disabled={!!selection.length && selection[0].grade !== r.grade}
                          checked={checked.includes(r.id)}
                          onChange={() => setChecked(toggle(checked, r.id))}
                        />
                      </label>
                      <button className="bare gc-room-name" onClick={() => go(1, r.id)}>
                        {r.title}
                        <small>{people.length} HS</small>
                      </button>
                    </div>
                    <button className="bare gc-position" onClick={() => go(2, r.id)}>
                      {log ? (
                        <>
                          <b>{lessonName(log.lesson)}</b>
                          <small>
                            {log.day.slice(5).split('-').reverse().join('/')} · {log.section || 'Cả bài'}
                          </small>
                        </>
                      ) : (
                        'Ghi buổi dạy đầu tiên'
                      )}
                    </button>
                    {[pending, ungraded, missing].map((n, i) => {
                      const label = ['Chờ duyệt', 'Chờ chấm', 'Chưa nộp'][i];
                      return (
                        <button
                          title={
                            i === 2 && assigned
                              ? assigned - missing + ' / ' + assigned + ' bài đã nộp'
                              : label
                          }
                          aria-label={r.title + ' · ' + label + ' · ' + n}
                          className={'bare gc-count ' + (n ? 'has' : '')}
                          key={i}
                          onClick={() =>
                            go(i ? 3 : 1, r.id, '', i === 1 ? 'ungraded' : i === 2 ? 'missing' : '')
                          }
                        >
                          {n}
                          <small>{label}</small>
                        </button>
                      );
                    })}
                    <div className="gc-line gc-next">
                      {people.length ? (
                        <button
                          aria-label={'Giao bài lớp ' + r.title}
                          title="Giao bài"
                          onClick={() => compose([r])}
                        >
                          <Send />
                        </button>
                      ) : (
                        <button
                          aria-label={'Mã vào lớp ' + r.title}
                          title="Xem mã lớp và duyệt học sinh"
                          onClick={() => go(1, r.id)}
                        >
                          <UserPlus />
                        </button>
                      )}
                      <button aria-label={'Báo cáo ' + r.title} title="Báo cáo" onClick={() => go(4, r.id)}>
                        <ChartNoAxesColumn />
                      </button>
                    </div>
                  </div>
                ))}
                {!visible.length && (
                  <p className="gc-empty">Không có lớp phù hợp. Hãy kiểm tra khối, năm học và từ khóa.</p>
                )}
                {inYear.some((r) => r.archived) && (
                  <details>
                    <summary>Lớp đã lưu trữ</summary>
                    {inYear
                      .filter((r) => r.archived)
                      .map((r) => (
                        <button key={r.id} onClick={() => go(1, r.id)}>
                          {r.title} · {yearName(r)}
                        </button>
                      ))}
                  </details>
                )}
              </section>
            </>
          ) : !room ? (
            <p className="gc-panel">Hãy chọn năm học có lớp.</p>
          ) : tab === 1 ? (
            <Members
              {...c}
              room={room}
              key={room.id}
              show={(id) => {
                setYear(0);
                setGrade(0);
                setChecked([]);
                go(1, id);
              }}
              report={(id) => go(4, room.id, id)}
            />
          ) : tab === 2 ? (
            <Journal {...c} room={room} key={room.id} />
          ) : tab === 5 ? (
            <Composer
              {...c}
              room={room}
              key={room.id}
              selected={checked}
              done={(roomId, id, multiple) => {
                setChecked([]);
                go(3, roomId, '', '', multiple, id);
              }}
            />
          ) : (
            <Reports
              {...c}
              room={room}
              key={[room.id, tab, pupil, filter, all, initialTask].join('-')}
              initial={pupil}
              report={tab === 4}
              filter={filter}
              scope={all ? rooms : [room]}
              across={all}
              initialTask={initialTask}
              saveSelection={(task, filter) => {
                reportSelection.current = { task, filter };
              }}
            />
          )}
        </>
      )}
    </div>
  );
}
