import bcrypt from 'bcryptjs';
import { check, str } from './rules.mjs';
const id = () => crypto.randomUUID().replaceAll('-', '');
const digest = async (x) =>
  Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(x))), (b) =>
    b.toString(16).padStart(2, '0'),
  ).join('');
export const cookie = (token, max = 28800) =>
  '__Host-ge_class=' + token + '; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=' + max;
export async function identity(ctx, req) {
  // The host authenticates the sole teacher. A student session never grants teacher rights.
  const email = req.headers.get('oai-authenticated-user-email')?.toLowerCase();
  const owner =
    !!email && email === ctx.env.TEACHER_EMAIL?.toLowerCase() && !!req.headers.get('oai-authenticated-user-id');
  const token = req.headers.get('cookie')?.match(/(?:^|;\s*)__Host-ge_class=([^;]+)/)?.[1];
  let user;
  if (token && token !== 'guest') {
    ctx.session = await digest(token);
    user = await ctx.one(
      'SELECT p.id,p.name,p.username,p.disabled,p.demo FROM pupils p JOIN auth_sessions s ON p.id=s.pupil WHERE s.token=? AND s.expires>? AND p.disabled=0',
      ctx.session,
      ctx.now,
    );
  }
  return { owner, user, role: user ? 'pupil' : owner && !token ? 'teacher' : 'guest' };
}
async function enter(ctx, who) {
  const token = id() + id();
  const statements = [
    ctx.stmt('DELETE FROM auth_sessions WHERE expires<=? OR token=?', ctx.now, ctx.session || ''),
  ];
  if (who !== 'teacher' && who !== 'guest')
    statements.push(
      ctx.stmt('INSERT INTO auth_sessions VALUES(?,?,?)', await digest(token), who, ctx.now + 28800000),
    );
  await ctx.batch(statements);
  ctx.cookie = who === 'teacher' ? cookie('', 0) : cookie(who === 'guest' ? 'guest' : token);
  ctx.env.onLocalSession?.(ctx.cookie.split(';')[0]);
  return { ok: true };
}
const password = (v) => {
  check(
    typeof v === 'string' && v.trim().length >= 10 && new TextEncoder().encode(v).length <= 72,
    'Mật khẩu cần ít nhất 10 ký tự và tối đa 72 byte.',
  );
  return v;
};
async function guard(ctx, key, cap) {
  const bucket = Math.floor(ctx.now / 600000);
  const n = await ctx.one(
    'INSERT INTO auth_limits VALUES(?,?,1) ON CONFLICT(scope) DO UPDATE SET bucket=excluded.bucket,count=CASE WHEN bucket=excluded.bucket THEN count+1 ELSE 1 END RETURNING count',
    await digest(key),
    bucket,
  );
  check(n.count <= cap, 'Thử quá nhiều lần. Hãy đợi ít phút rồi thử lại.', 429);
}
export async function resetCode(ctx, pupil) {
  const key = id().slice(0, 12).toUpperCase();
  const result = await ctx.run(
    'UPDATE pupils SET reset=?,expires=? WHERE id=? AND disabled=0 AND demo=0',
    await digest(key),
    ctx.now + 900000,
    pupil,
  );
  check(result.meta.changes, 'Chỉ cấp mã cho tài khoản học sinh đang hoạt động có mật khẩu.');
  return { key };
}
export async function auth(ctx, action, b, req) {
  const { one, stmt, batch, now, actor } = ctx;
  if (['logout', 'teacher'].includes(action) && actor.user && typeof b.endpoint === 'string') {
    await ctx.run('DELETE FROM devices WHERE pupil=? AND endpoint=?', actor.user.id, b.endpoint);
  }
  if (action === 'logout') return enter(ctx, 'guest');
  if (action === 'teacher') {
    check(actor.owner, 'Chỉ chủ sở hữu được dùng trang giáo viên.', 403);
    return enter(ctx, 'teacher');
  }
  if (action === 'viewAs') {
    check(
      actor.role === 'teacher' && (await one('SELECT 1 FROM pupils WHERE id=? AND demo=1 AND disabled=0', b.pupil)),
      'Chỉ được xem bằng hồ sơ mẫu.',
      403,
    );
    return enter(ctx, b.pupil);
  }
  if (!['register', 'login', 'reset'].includes(action)) return null;
  const username = str(b.username, 32, 4).toLowerCase();
  check(
    /^[a-z0-9][a-z0-9_.-]{3,31}$/.test(username),
    'Tên đăng nhập dùng 4–32 chữ cái không dấu, số, dấu chấm, gạch dưới hoặc gạch ngang.',
  );
  await guard(ctx, 'address.' + (req.headers.get('cf-connecting-ip') || 'local'), 250);
  await guard(ctx, username, 12);
  const pupil = await one('SELECT * FROM pupils WHERE username=?', username);
  if (action === 'register') {
    const name = str(b.name, 90, 2),
      cid = crypto.randomUUID();
    const room = await one(
      'SELECT id,year FROM classrooms WHERE code=? AND archived=0',
      str(b.code, 32, 1).toUpperCase(),
    );
    check(room, 'Mã lớp chưa đúng hoặc lớp đã lưu trữ.');
    check(!pupil, 'Tên đăng nhập đã dùng. Hãy chọn tên khác.');
    const pass = await bcrypt.hash(password(b.pass), 10);
    await batch([
      stmt('INSERT INTO pupils(id,username,name,pass,created) VALUES(?,?,?,?,?)', cid, username, name, pass, now),
      stmt("INSERT INTO roster VALUES(?,?,?,'pending',?)", cid, room.id, room.year, now),
    ]);
    return enter(ctx, cid);
  }
  if (action === 'reset') {
    const key = await digest(str(b.reset, 45, 1).toUpperCase());
    check(pupil && !pupil.disabled && pupil.reset === key && pupil.expires > now, 'Mã không đúng hoặc đã hết hạn.');
    const pass = await bcrypt.hash(password(b.pass), 10);
    const [r] = await batch([
      stmt(
        'UPDATE pupils SET pass=?,reset=NULL,expires=NULL WHERE id=? AND reset=? AND expires>? AND disabled=0',
        pass,
        pupil.id,
        key,
        now,
      ),
      stmt('DELETE FROM auth_sessions WHERE pupil=?', pupil.id),
      stmt('DELETE FROM devices WHERE pupil=?', pupil.id),
    ]);
    check(r.meta.changes, 'Mã đã sử dụng.');
    return { ok: true };
  }
  check(
    pupil?.pass && !pupil.disabled && (await bcrypt.compare(strPass(b.pass), pupil.pass)),
    'Không đăng nhập được. Kiểm tra tên, mật khẩu hoặc liên hệ giáo viên.',
    401,
  );
  return enter(ctx, pupil.id);
}
function strPass(v) {
  check(typeof v === 'string' && new TextEncoder().encode(v).length <= 72);
  return v;
}
