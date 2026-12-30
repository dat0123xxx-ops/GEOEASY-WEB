import { useEffect, useRef, useState } from 'react';
import { LogOut, ShieldCheck, RefreshCw, GraduationCap, ArrowRight, KeyRound } from 'lucide-react';
import { call, type Controls } from './api';
import type { Snapshot } from './types';
import { studyId, studyWarning } from '../../utils/studyStorage';
import Teacher from './Teacher';
import Student from './Student';
import './class.css';
import './workflow.css';

export const invite = new URLSearchParams(location.search).get('ma')?.trim() || '';
export async function switchAccount(action: string, data: object = {}) {
  await call(action, data);
  try {
    for (const k of Object.keys(sessionStorage))
      if (k.startsWith('ge_pending_')) sessionStorage.removeItem(k);
  } catch {}
  location.replace(
    '/lop-cua-em' +
      (invite && ['login', 'logout'].includes(action) ? '?ma=' + encodeURIComponent(invite) : ''),
  );
}

function Account({ run, busy }: Controls) {
  const [tab, setTab] = useState(invite ? 'register' : 'login');
  const create = tab === 'register',
    reset = tab === 'reset';
  return (
    <div className="gc-login gc-panel">
      <div className="gc-stack">
        <GraduationCap size={34} />
        <h2>{create ? 'Đăng ký học sinh' : reset ? 'Đặt mật khẩu mới' : 'Đăng nhập'}</h2>
        <p>
          {create
            ? 'Dùng tên và mật khẩu giả, nhập mã lớp mẫu trên trình duyệt này. Chuyển về trang giáo viên để xét duyệt.'
            : reset
              ? 'Chuyển về trang giáo viên để cấp mã dùng một lần cho tài khoản mẫu.'
              : 'Chỉ dùng tài khoản và mật khẩu giả để thử trên trình duyệt này.'}
        </p>
      </div>
      <form
        className="gc-stack"
        key={tab}
        onSubmit={(e) => {
          e.preventDefault();
          const b = Object.fromEntries(new FormData(e.currentTarget));
          run(
            async () => {
              if (reset) {
                await call(tab, b);
                setTab('login');
              } else await switchAccount(tab, b);
            },
            reset ? 'Đã đổi mật khẩu. Em có thể đăng nhập.' : '',
          );
        }}
      >
        {create && (
          <>
            <label>
              Họ tên giả định
              <input required name="name" autoComplete="off" minLength={2} maxLength={90} />
            </label>
            <label>
              Mã lớp
              <input name="code" required defaultValue={invite} autoCapitalize="characters" />
            </label>
          </>
        )}
        <label>
          Tên đăng nhập
          <input
            required
            minLength={4}
            maxLength={32}
            name="username"
            autoComplete="off"
            autoCapitalize="none"
            placeholder="Ví dụ, hocvien01"
          />
        </label>
        {reset && (
          <label>
            Mã đặt lại
            <input required name="reset" autoComplete="one-time-code" />
          </label>
        )}
        <label>
          {reset ? 'Mật khẩu mới' : 'Mật khẩu'}
          <input
            name="pass"
            required
            minLength={10}
            type="password"
            autoComplete="new-password"
            placeholder="Ít nhất 10 ký tự"
          />
        </label>
        <button className="prime" disabled={busy}>
          {create ? 'Gửi yêu cầu' : reset ? 'Lưu mật khẩu' : 'Đăng nhập'}
          <ArrowRight />
        </button>
        <div className="gc-line">
          <button
            type="button"
            className="bare"
            onClick={() => setTab(create || reset ? 'login' : 'register')}
          >
            {create || reset ? 'Trở lại đăng nhập' : 'Tạo tài khoản'}
          </button>
          {!reset && (
            <button type="button" className="bare" onClick={() => setTab('reset')}>
              <KeyRound />
              Quên mật khẩu
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default function Classroom() {
  const [db, setDb] = useState<Snapshot>(),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState(''),
    [failed, setFailed] = useState(false);
  const [warning, setWarning] = useState(studyWarning);
  const lock = useRef(false),
    timer = useRef(0);
  async function refresh() {
    const s = await call<Snapshot>('state');
    if (!studyWarning() && studyId() !== s.user?.id) {
      location.reload();
      return;
    }
    setDb(s);
  }
  const run: Controls['run'] = async (fn, success = '') => {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setNotice('');
    clearTimeout(timer.current);
    try {
      const result = await fn();
      setFailed(false);
      setNotice(success);
      if (success) timer.current = window.setTimeout(() => setNotice(''), 4700);
      return result;
    } catch (e) {
      setFailed(true);
      setNotice(e instanceof Error ? e.message : 'Thao tác chưa thành công.');
    } finally {
      lock.current = false;
      setBusy(false);
    }
  };
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    run(refresh);
    const onWarning = () => setWarning(studyWarning());
    window.addEventListener('ge-study-warning', onWarning);
    return () => {
      window.removeEventListener('ge-study-warning', onWarning);
      clearTimeout(timer.current);
    };
  }, []);
  const status = notice && (
    <button
      type="button"
      role={failed ? 'alert' : 'status'}
      className={'gc-message ' + (failed ? 'problem' : '')}
      onClick={() => setNotice('')}
    >
      {notice} ×
    </button>
  );
  if (!db)
    return (
      <section className="gc">
        <div className="gc-panel">
          {notice || 'Đang mở lớp học…'} {failed && <button onClick={() => run(refresh)}>Thử lại</button>}
        </div>
      </section>
    );
  const act: Controls['act'] = (action, payload, message = 'Đã lưu thay đổi.') =>
    run(async () => {
      const data = await call(action, payload);
      await refresh();
      return data;
    }, message);
  const c = { db, run, busy, act, refresh };
  return (
    <section className="gc">
      {status}
      <div className="gc-line spread gc-private">
        <span>
          <ShieldCheck /> Lớp mẫu · Chỉ lưu ở trình duyệt này. Dùng dữ liệu giả.
        </span>
        <div className="gc-line">
          {db.owner && db.role !== 'teacher' && (
            <button
              data-exit-class
              className="bare"
              disabled={busy}
              onClick={() => run(() => switchAccount('teacher'))}
            >
              Về trang giáo viên
            </button>
          )}
          {db.role !== 'guest' && (
            <button
              data-exit-class
              className="bare"
              disabled={busy}
              onClick={() => run(() => switchAccount('logout'))}
            >
              <LogOut />
              {db.role === 'teacher' ? 'Thử đăng nhập học sinh' : 'Đăng xuất'}
            </button>
          )}
          <button
            className="bare"
            aria-label="Cập nhật dữ liệu"
            title="Cập nhật dữ liệu"
            disabled={busy}
            onClick={() => run(refresh, 'Đã cập nhật.')}
          >
            <RefreshCw />
          </button>
        </div>
      </div>
      {warning && <p className="gc-alert">{warning}</p>}
      {db.role === 'teacher' ? (
        <Teacher {...c} />
      ) : db.role === 'pupil' ? (
        <Student {...c} />
      ) : (
        <Account {...c} />
      )}
    </section>
  );
}
