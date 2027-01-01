import { auth, identity, resetCode } from './identity.mjs';
import { Invalid, check, str, num, ids, taskContent, evaluate, studentTask } from './rules.mjs';
import { createClasses } from './seed.mjs';
import { notify, remind, subscriptionData } from './alerts.mjs';
import { download, upload } from './storage.mjs';
import { closed, studySlots } from '../src/features/classroom/types.ts';

const json = JSON.stringify,
  parse = JSON.parse,
  uid = () => crypto.randomUUID();
const code = () => uid().replaceAll('-', '').slice(0, 9).toUpperCase();
const task = (x) => ({ ...x, settings: parse(x.settings), questions: parse(x.questions), rooms: parse(x.rooms) });
const attempt = (x) => ({ ...x, answers: parse(x.answers), marks: x.marks ? parse(x.marks) : null });
const roomId = (x) => str(x, 70, 1);
const forbidden = 'Bạn không có quyền thực hiện thao tác này.';
const stale = 'Bài đã thay đổi. Tải lại để xem bản mới nhất.';
export function context(env, wait, now = Date.now()) {
  const stmt = (sql, ...args) => (args.length ? env.DB.prepare(sql).bind(...args) : env.DB.prepare(sql));
  const one = (...a) => stmt(...a).first(),
    run = (...a) => stmt(...a).run();
  const all = async (...a) => (await stmt(...a).all()).results;
  return {
    env,
    one,
    run,
    stmt,
    all,
    wait,
    now,
    code,
    batch: (items) => (items.length ? env.DB.batch(items) : Promise.resolve([])),
  };
}
const empty = { rooms: [], logs: [], people: [], targets: [], tasks: [], attempts: [], members: [], notices: [] };
async function snapshot(ctx) {
  const { actor, now, all, env } = ctx;
  const { role, owner, user } = actor,
    teacher = role === 'teacher',
    who = user?.id;
  const result = { ...empty, role, owner, time: now, user, vapid: env.VAPID_PUBLIC };
  if (role === 'guest') return result;
  await remind(ctx);
  if (teacher) {
    const listRooms = () => all('SELECT * FROM classrooms ORDER BY archived,year DESC,grade,title');
    result.rooms = await listRooms();
    if (!result.rooms.length) {
      await createClasses(ctx);
      result.rooms = await listRooms();
    }
    result.people = await all('SELECT id,name,username,disabled,demo FROM pupils ORDER BY name');
    result.logs = await all('SELECT * FROM journal ORDER BY day DESC,updated DESC');
  } else {
    result.rooms = await all(
      'SELECT id,title,year,grade,archived FROM classrooms WHERE id IN (SELECT room FROM roster WHERE pupil=?) ORDER BY year DESC',
      who,
    );
    result.notices = await all('SELECT * FROM notices WHERE pupil=? ORDER BY created DESC LIMIT 80', who);
  }
  const list = (query, where, order = '') =>
    all(query + (teacher ? '' : ' WHERE ' + where + '=?') + order, ...(teacher ? [] : [who]));
  result.members = await list('SELECT * FROM roster', 'pupil', ' ORDER BY updated DESC');
  result.targets = await list('SELECT * FROM targets', 'pupil');
  const tasks = (
    await all(
      'SELECT t.*,m.name filename,m.mime FROM tasks t LEFT JOIN media m ON t.material=m.id' +
        (teacher ? '' : ' WHERE t.id IN (SELECT task FROM targets WHERE pupil=?)') +
        ' ORDER BY t.created DESC',
      ...(teacher ? [] : [who]),
    )
  ).map(task);
  const attempts = (
    await list(
      'SELECT a.*,m.name filename FROM attempts a LEFT JOIN media m ON a.upload=m.id',
      'a.pupil',
      ' ORDER BY a.start DESC',
    )
  ).map(attempt);
  const lookup = new Map(tasks.map((t) => [t.id, t]));
  result.attempts = attempts.flatMap((a) => {
    const t = lookup.get(a.task);
    if (!t) return [];
    if (teacher && !a.submitted) return [{ ...a, answers: [], upload: null, filename: null }];
    if (a.submitted && (teacher || t.kind !== 'exam' || closed(t, now))) {
      const { results, subtotal } = evaluate(t, a.answers);
      return [{ ...a, results, subtotal }];
    }
    return [{ ...a, score: null, marks: null, comment: '', manual: 0 }];
  });
  result.tasks = tasks.map((t) => {
    if (teacher) return t;
    const shown = studentTask(
      t,
      attempts.some((a) => a.task === t.id && a.submitted),
      now,
    );
    if (t.kind === 'exam' && !closed(t, now) && !attempts.some((a) => a.task === t.id)) {
      return { ...shown, material: null, link: null, questions: [] };
    }
    return shown;
  });
  return result;
}
async function teacherAction(ctx, action, b) {
  const { stmt, one, all, batch, run, now } = ctx;
  const activeRoom = async (id) => {
    const c = await one('SELECT * FROM classrooms WHERE id=? AND archived=0', roomId(id));
    check(c, 'Lớp đã lưu trữ hoặc không tồn tại.');
    return c;
  };
  switch (action) {
    case 'sample': // Older open tabs can only create the new, empty classes.
    case 'createClasses':
      await createClasses(ctx);
      break;
    case 'createRoom': {
      const title = str(b.title, 42, 1),
        year = num(b.year, 2020, 2099),
        grade = num(b.grade, 6, 12),
        id = uid();
      const sql = [stmt('INSERT INTO classrooms VALUES(?,?,?,?,?,0)', id, title, grade, year, code())];
      if (b.from) {
        const old = await one('SELECT * FROM classrooms WHERE id=?', roomId(b.from));
        check(old && year === old.year + 1, 'Chọn đúng năm học tiếp theo.');
        const conflict = await one(
          "SELECT 1 FROM roster a JOIN roster b ON a.pupil=b.pupil WHERE a.room=? AND a.status='active' AND b.year=? AND b.status='active'",
          old.id,
          year,
        );
        check(!conflict, 'Một số em đã có lớp ở năm học mới. Hãy kiểm tra danh sách.');
        sql.push(
          stmt(
            "INSERT INTO roster SELECT pupil,?,?,'active',? FROM roster WHERE room=? AND status='active'",
            id,
            year,
            now,
            old.id,
          ),
          stmt(
            "UPDATE roster SET status='rejected' WHERE year=? AND status='pending' AND pupil IN (SELECT pupil FROM roster WHERE room=?)",
            year,
            id,
          ),
          stmt('UPDATE classrooms SET archived=1 WHERE id=?', old.id),
        );
      }
      await batch(sql);
      return { id };
    }
    case 'code':
      await activeRoom(b.room);
      await run('UPDATE classrooms SET code=? WHERE id=?', code(), b.room);
      break;
    case 'archive':
      await run('UPDATE classrooms SET archived=? WHERE id=?', b.archived ? 1 : 0, roomId(b.room));
      break;
    case 'review': {
      const c = await activeRoom(b.room),
        set = json(ids(b.pupils));
      const p =
        "SELECT pupil FROM roster WHERE room=? AND status='pending' AND pupil IN (SELECT value FROM json_each(?))";
      const q = [];
      if (b.approve) {
        q.push(
          stmt(
            "UPDATE roster SET status='moved',updated=? WHERE status='active' AND year=? AND pupil IN (" + p + ')',
            now,
            c.year,
            c.id,
            set,
          ),
        );
      }
      q.push(
        stmt(
          "UPDATE roster SET status=?,updated=? WHERE room=? AND status='pending' AND pupil IN (SELECT value FROM json_each(?))",
          b.approve ? 'active' : 'rejected',
          now,
          c.id,
          set,
        ),
      );
      if (b.approve)
        q.push(
          stmt(
            "INSERT OR IGNORE INTO targets(task,pupil,room) SELECT t.id,r.pupil,r.room FROM tasks t JOIN roster r ON r.room=? WHERE r.status='active' AND r.updated=? AND r.pupil IN (SELECT value FROM json_each(?)) AND t.closed IS NULL AND t.due>? AND json_extract(t.settings,'$.whole')=1 AND EXISTS(SELECT 1 FROM json_each(t.rooms) j WHERE j.value=r.room)",
            c.id,
            now,
            set,
            now,
          ),
        );
      await batch(q);
      break;
    }
    case 'disable': {
      const id = roomId(b.pupil);
      await batch([
        stmt('UPDATE pupils SET disabled=?,reset=NULL WHERE id=?', b.disabled ? 1 : 0, id),
        stmt('DELETE FROM auth_sessions WHERE pupil=?', id),
        stmt('DELETE FROM devices WHERE pupil=?', id),
      ]);
      break;
    }
    case 'resetCode':
      return resetCode(ctx, roomId(b.pupil));
    case 'journal': {
      const c = await activeRoom(b.room);
      const day = str(b.day, 10, 10),
        lesson = str(b.lesson, 80, 1);
      check(
        /^\d{4}-\d{2}-\d{2}$/.test(day) &&
          Number.isFinite(Date.parse(day)) &&
          lesson.startsWith('geo' + c.grade + '-'),
        'Kiểm tra ngày dạy và khối lớp.',
      );
      await run(
        'INSERT INTO journal VALUES(?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET day=excluded.day,periods=excluded.periods,lesson=excluded.lesson,section=excluded.section,plan=excluded.plan,actual=excluded.actual,note=excluded.note,reason=excluded.reason,updated=excluded.updated WHERE journal.room=excluded.room',
        b.id ? roomId(b.id) : uid(),
        c.id,
        day,
        num(b.periods, 1, 20),
        lesson,
        str(b.section, 400),
        str(b.plan, 1200),
        str(b.actual, 1200, 1),
        str(b.note, 1200),
        str(b.reason, 800),
        now,
      );
      break;
    }
    case 'publish': {
      const rooms = ids(b.rooms);
      const matched = await all(
        'SELECT * FROM classrooms WHERE archived=0 AND id IN (SELECT value FROM json_each(?))',
        json(rooms),
      );
      const c = matched[0];
      check(
        c && matched.length === rooms.length && matched.every((r) => r.year === c.year && r.grade === c.grade),
        'Chỉ chọn các lớp cùng khối và năm học.',
      );
      const everyone = b.pupils === null,
        selected = everyone ? [] : ids(b.pupils);
      const valid = await all(
        "SELECT r.* FROM roster r JOIN pupils p ON r.pupil=p.id WHERE r.status='active' AND p.disabled=0 AND r.room IN (SELECT value FROM json_each(?)) AND (?=1 OR r.pupil IN (SELECT value FROM json_each(?)))",
        json(rooms),
        +everyone,
        json(selected),
      );
      check(
        valid.length && (everyone || valid.length === selected.length),
        'Chọn học sinh đang hoạt động trong lớp.',
      );
      const id = uid(),
        t = taskContent(b, now, c.grade);
      t.settings.whole = everyone;
      if (b.material) {
        const file = await one("SELECT * FROM media WHERE id=? AND owner='teacher'", roomId(b.material));
        check(
          file && (t.kind === 'outline' || file.mime === 'application/pdf' || file.mime.startsWith('image/')),
          'Đề cần là PDF hoặc ảnh.',
        );
      }
      await batch([
        stmt(
          'INSERT INTO tasks(id,title,kind,instructions,year,rooms,created,due,settings,questions,material,link) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',
          id,
          t.title,
          t.kind,
          t.instructions,
          c.year,
          json(rooms),
          now,
          t.due,
          json(t.settings),
          json(t.questions),
          b.material || null,
          t.link,
        ),
        stmt(
          "INSERT INTO targets(task,pupil,room) SELECT ?,value->>'pupil',value->>'room' FROM json_each(?)",
          id,
          json(valid.map(({ pupil, room }) => ({ pupil, room }))),
        ),
      ]);
      await notify(ctx, id, 'new', t.kind === 'outline' ? 'Đề cương mới đã được gửi.' : 'Em có bài mới.');
      return { id };
    }
    case 'close': {
      const changed = await run('UPDATE tasks SET closed=? WHERE id=? AND closed IS NULL', now, roomId(b.task));
      check(changed.meta.changes, 'Bài đã đóng.');
      await notify(ctx, b.task, 'close', 'Đã đóng đề. Em có thể xem lại bài.');
      break;
    }
    case 'extra': {
      const t = await one(
        "SELECT * FROM tasks WHERE id=? AND closed IS NULL AND due>? AND kind IN ('exam','practice')",
        roomId(b.task),
        now,
      );
      check(t, 'Chỉ cấp lượt bù khi đề đang mở.');
      await run('UPDATE targets SET extra=extra+1 WHERE task=? AND pupil=?', t.id, roomId(b.pupil));
      break;
    }
    case 'grade': {
      const a = await one(
        'SELECT a.*,t.kind,t.due,t.closed,t.questions FROM attempts a JOIN tasks t ON a.task=t.id WHERE a.id=? AND a.submitted IS NOT NULL',
        roomId(b.id),
      );
      check(
        a && Number.isFinite(b.score) && b.score >= 0 && b.score <= 10,
        'Điểm cần nằm trong khoảng từ 0 đến 10.',
      );
      const comment = str(b.comment, 1600);
      const questions = parse(a.questions);
      let marks = a.marks;
      if (b.marks) {
        check(Array.isArray(b.marks) && b.marks.length === questions.length);
        questions.forEach((q, i) => {
          const v = b.marks[i];
          if (q.type === 'file' || q.type === 'essay')
            check(
              Number.isFinite(v) && v >= 0 && v <= Math.round(q.points * 100) / 100,
              'Điểm từng câu vượt giới hạn.',
            );
          else check(v === null);
        });
        marks = json(b.marks);
      }
      await batch([
        stmt('INSERT INTO grade_log VALUES(?,?,?,?,?,?,?)', uid(), a.id, a.score, b.score, marks, comment, now),
        stmt('UPDATE attempts SET score=?,marks=?,comment=?,manual=1 WHERE id=?', b.score, marks, comment, a.id),
      ]);
      if (a.kind !== 'exam' || a.closed || now >= a.due)
        await notify(ctx, a.task, 'graded' + a.id + '-' + now, 'Giáo viên vừa trả kết quả.', a.pupil);
      break;
    }
    default:
      throw new Invalid('Không tìm thấy thao tác.', 404);
  }
  return { ok: true };
}

async function pupilAction(ctx, action, b) {
  const {
    user: { id: pupil },
  } = ctx.actor;
  const { one, all, stmt, batch, run, now } = ctx;
  switch (action) {
    case 'join': {
      const c = await one('SELECT * FROM classrooms WHERE code=? AND archived=0', str(b.code, 26, 1).toUpperCase());
      check(c, 'Không tìm thấy lớp đang mở theo mã này.');
      const current = await one("SELECT * FROM roster WHERE year=? AND pupil=? AND status='active'", c.year, pupil);
      check(current?.room !== c.id, 'Em đang học ở lớp này.');
      await batch([
        stmt("DELETE FROM roster WHERE pupil=? AND year=? AND status='pending'", pupil, c.year),
        stmt(
          "INSERT INTO roster VALUES(?,?,?,'pending',?) ON CONFLICT(pupil,room) DO UPDATE SET status='pending',updated=excluded.updated",
          pupil,
          c.id,
          c.year,
          now,
        ),
      ]);
      return { ok: true };
    }
    case 'seen':
      await run('UPDATE notices SET seen=? WHERE pupil=? AND seen IS NULL', now, pupil);
      return { ok: true };
    case 'subscribe': {
      check(ctx.env.VAPID_PUBLIC && ctx.env.VAPID_PRIVATE, 'Thông báo đẩy chưa được cấu hình.');
      const s = subscriptionData(b.subscription);
      await run('INSERT OR REPLACE INTO devices VALUES (?,?,?,?)', s.endpoint, pupil, json(s), ctx.origin);
      return { ok: true };
    }
    case 'unsubscribe':
      await run('DELETE FROM devices WHERE pupil=? AND endpoint=?', pupil, str(b.endpoint, 1800));
      return { ok: true };
    case 'self': {
      if (!b.writes) {
        const rows = await all('SELECT slot,data,updated FROM study WHERE pupil=?', pupil);
        return {
          id: pupil,
          storage: Object.fromEntries(rows.map((s) => [s.slot, { data: s.data, updated: s.updated }])),
        };
      }
      check(
        pupil === b.pupil && Array.isArray(b.writes) && b.writes.length <= 5,
        'Tài khoản thay đổi. Mở lại trang để đồng bộ.',
        409,
      );
      const writes = b.writes.map((w) => {
        check(
          [...studySlots, 'importChoice'].includes(w.slot) && typeof w.data === 'string' && w.data.length <= 460000,
        );
        if (w.slot !== 'importChoice') check(typeof parse(w.data) === 'object');
        if (!w.updated) return stmt('INSERT OR IGNORE INTO study VALUES(?,?,?,?)', pupil, w.slot, w.data, now);
        return stmt(
          'UPDATE study SET data=?,updated=? WHERE pupil=? AND slot=? AND updated=?',
          w.data,
          Math.max(w.updated + 1, now),
          pupil,
          w.slot,
          num(w.updated, 1, 1e14),
        );
      });
      const r = await batch(writes);
      return { updates: r.map((v, i) => (v.meta.changes ? Math.max((b.writes[i].updated || 0) + 1, now) : null)) };
    }
  }
  check(['open', 'start', 'save', 'submit'].includes(action), forbidden, 403);
  const row = await one(
    'SELECT t.*,x.extra,x.room FROM tasks t JOIN targets x ON t.id=x.task WHERE t.id=? AND x.pupil=?',
    roomId(b.task),
    pupil,
  );
  check(row, 'Bài này không thuộc tài khoản của em.', 403);
  const t = task(row);
  await run('UPDATE targets SET opened=COALESCE(opened,?) WHERE task=? AND pupil=?', now, t.id, pupil);
  if (action === 'open') return { ok: true };
  check(t.kind !== 'outline');
  check(now >= (t.settings.opens || 0), 'Chưa tới giờ mở đề.', 409);
  check(!closed(t, now), 'Đề đã đóng. Hãy xem lại kết quả.', 409);
  const last = await one('SELECT * FROM attempts WHERE task=? AND pupil=? ORDER BY seq DESC LIMIT 1', t.id, pupil);
  if (action === 'start') {
    if (last && !last.submitted) return { id: last.id };
    if (t.kind === 'reading' || t.kind === 'model')
      check(
        !(await one('SELECT 1 FROM attempts WHERE task=? AND pupil=? AND score=10', t.id, pupil)),
        'Em đã hoàn thành nhiệm vụ này.',
      );
    const seq = (last?.seq || 0) + 1;
    check(!t.settings.limit || seq <= t.settings.limit + t.extra, 'Đã hết lượt làm bài.');
    const deadline = t.settings.late ? null : t.due;
    const id = uid();
    await run(
      'INSERT INTO attempts(id,task,pupil,seq,start,deadline,saved,answers) VALUES(?,?,?,?,?,?,?,?)',
      id,
      t.id,
      pupil,
      seq,
      now,
      deadline,
      now,
      '[]',
    );
    return { id };
  }
  check(last && !last.submitted && last.id === b.id && last.revision === b.revision, stale, 409);
  check(Array.isArray(b.answers) && b.answers.length <= t.questions.length);
  const answers = t.questions.map((q, i) => {
    const v = str(b.answers[i] ?? '', q.type === 'essay' ? 10000 : 750);
    if (q.type === 'tf') check(/^[TF-]{0,4}$/.test(v));
    if (q.type === 'choice') check(/^[ABCD]?$/.test(v));
    return v;
  });
  const file = b.upload || null;
  if (file)
    check(
      t.questions.some((q) => q.type === 'file') &&
        (await one('SELECT 1 FROM media WHERE id=? AND owner=?', roomId(file), pupil)),
      forbidden,
      403,
    );
  const submit = action === 'submit';
  if (submit) {
    const complete = t.questions.every((q, i) =>
      q.type === 'file' ? !!file : q.type === 'tf' ? /^[TF]{4}$/.test(answers[i]) : !!answers[i],
    );
    check(complete || (t.kind === 'exam' && b.confirmBlank), 'Còn câu chưa trả lời hoặc thiếu tệp bài làm.');
  }
  const result = submit ? evaluate(t, answers) : null;
  const change = await run(
    'UPDATE attempts SET answers=?,upload=?,saved=?,revision=revision+1,submitted=?,score=? WHERE id=? AND pupil=? AND submitted IS NULL AND revision=? AND NOT EXISTS (SELECT 1 FROM tasks WHERE id=? AND closed IS NOT NULL)',
    json(answers),
    file,
    now,
    submit ? now : null,
    result?.score ?? null,
    last.id,
    pupil,
    last.revision,
    t.id,
  );
  check(change.meta.changes, stale, 409);
  return { id: last.id, revision: last.revision + 1, saved: now };
}
export async function endpoint(req, env, wait = () => {}, now = Date.now()) {
  const ctx = context(env, wait, now),
    url = new URL(req.url);
  ctx.origin = url.origin;
  const respond = (data, code = 200) =>
    Response.json(data, {
      status: code,
      headers: {
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
        ...(ctx.cookie ? { 'Set-Cookie': ctx.cookie } : {}),
      },
    });
  try {
    const action = url.pathname.slice('/api/class/'.length);
    check(req.method === 'GET' || req.method === 'POST', 'Phương thức không hợp lệ.', 405);
    if (req.method === 'POST') {
      check(
        req.headers.get('x-geoeasy') === 'classroom' && req.headers.get('origin') === url.origin,
        forbidden,
        403,
      );
    }
    ctx.actor = await identity(ctx, req);
    const { user, role, owner } = ctx.actor;
    const who = role === 'teacher' ? 'teacher' : user?.id;
    if (req.method === 'GET') {
      if (action === 'me') return respond({ role, owner, user });
      if (action === 'state') return respond(await snapshot(ctx));
      if (action.startsWith('file/') && who) return await download(ctx, who, action.slice(5));
      throw new Invalid('Không tìm thấy nội dung.', 404);
    }
    if (action === 'upload') {
      check(
        who &&
          (role === 'teacher' || (await ctx.one("SELECT 1 FROM roster WHERE pupil=? AND status='active'", who))),
        forbidden,
        403,
      );
      return respond(await upload(ctx, who, req));
    }
    check(
      req.headers.get('content-type')?.startsWith('application/json') &&
        Number(req.headers.get('content-length') || 0) < 1800000,
      'Nội dung vượt giới hạn.',
    );
    const raw = await req.arrayBuffer();
    check(raw.byteLength < 1800000, 'Nội dung vượt giới hạn.');
    const b = JSON.parse(new TextDecoder().decode(raw));
    check(b && typeof b === 'object');
    const authResult = await auth(ctx, action, b, req);
    if (authResult) return respond(authResult);
    check(who, 'Vui lòng đăng nhập lại.', 401);
    const result = role === 'teacher' ? await teacherAction(ctx, action, b) : await pupilAction(ctx, action, b);
    return respond(result);
  } catch (error) {
    if (error instanceof Invalid) return respond({ error: error.message }, error.code);
    if (error instanceof SyntaxError || error instanceof TypeError)
      return respond({ error: 'Không đọc được dữ liệu. Kiểm tra lại các trường.' }, 400);
    if (/UNIQUE constraint/i.test(error.message))
      return respond({ error: 'Dữ liệu đã tồn tại. Hãy tải lại để kiểm tra.' }, 409);
    console.error('classroom error', error.name, url.pathname.split('/')[3]);
    return respond({ error: 'Chưa lưu được. Hãy thử lại hoặc tải lại trang.' }, 500);
  }
}
