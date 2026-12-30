import { buildPushPayload } from '@block65/webcrypto-web-push';
import { check } from './rules.mjs';

export function subscriptionData(s) {
  let url;
  try {
    url = new URL(s?.endpoint);
  } catch {}
  check(
    url &&
      url.protocol === 'https:' &&
      !url.port &&
      !url.username &&
      !url.password &&
      url.href.length <= 1800 &&
      /^(?:fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|(?:[a-z0-9-]+\.)*push\.apple\.com|(?:[a-z0-9-]+\.)*notify\.windows\.com)$/.test(
        url.hostname,
      ) &&
      /^[A-Za-z0-9_-]{86,90}$/.test(s.keys?.p256dh) &&
      /^[A-Za-z0-9_-]{20,24}$/.test(s.keys?.auth),
    'Dịch vụ thông báo của thiết bị này chưa được hỗ trợ.',
  );
  return { endpoint: url.href, keys: { auth: s.keys.auth, p256dh: s.keys.p256dh }, expirationTime: null };
}
async function send(ctx, devices) {
  const { env, run } = ctx;
  if (!env.VAPID_PUBLIC || !env.VAPID_PRIVATE) return;
  for (let start = 0; start < devices.length; start += 5) {
    await Promise.allSettled(
      devices.slice(start, start + 5).map(async (d) => {
        const s = subscriptionData(JSON.parse(d.subscription));
        const msg = await buildPushPayload(
          { data: { body: 'Mở Lớp của em để xem cập nhật mới.' }, options: { ttl: 7200 } },
          s,
          {
            subject: d.origin,
            publicKey: env.VAPID_PUBLIC.replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, ''),
            privateKey: env.VAPID_PRIVATE,
          },
        );
        const res = await fetch(s.endpoint, { ...msg, redirect: 'error' });
        if ([404, 410].includes(res.status))
          await run('DELETE FROM devices WHERE endpoint=? AND pupil=?', s.endpoint, d.pupil);
      }),
    );
  }
}
export async function notify(ctx, task, event, message, only = null) {
  const { run, all, now, wait } = ctx;
  const key = crypto.randomUUID();
  const inserted = await run(
    "INSERT OR IGNORE INTO notices (id,pupil,task,event,message,created) SELECT ?||pupil,pupil,?,?,?,? FROM targets x WHERE task=? AND (? IS NULL OR pupil=?) AND (?!='soon' OR NOT EXISTS(SELECT 1 FROM attempts a WHERE a.task=x.task AND a.pupil=x.pupil AND a.submitted IS NOT NULL))",
    key,
    task,
    event,
    message,
    now,
    task,
    only,
    only,
    event,
  );
  if (inserted.meta.changes) {
    const subscriptions = await all(
      'SELECT d.* FROM devices d JOIN notices n ON d.pupil=n.pupil JOIN pupils p ON p.id=d.pupil WHERE n.id=?||n.pupil AND p.disabled=0',
      key,
    );
    if (subscriptions.length) wait(send(ctx, subscriptions));
  }
}
// Runs on class activity, with a standalone dispatcher available for a scheduled Worker.
export async function remind(ctx) {
  const ended = await ctx.all(
    "SELECT id FROM tasks t WHERE t.kind='exam' AND t.closed IS NULL AND t.due<=? AND NOT EXISTS(SELECT 1 FROM notices n WHERE n.task=t.id AND n.event='close') LIMIT 5",
    ctx.now,
  );
  for (const t of ended) await notify(ctx, t.id, 'close', 'Đã đóng đề. Em có thể xem lại bài.');
  const upcoming = await ctx.all(
    "SELECT DISTINCT t.id FROM tasks t JOIN targets r ON r.task=t.id WHERE t.closed IS NULL AND t.due>? AND t.due<=? AND t.kind!='outline' AND NOT EXISTS(SELECT 1 FROM attempts a WHERE a.task=r.task AND a.pupil=r.pupil AND a.submitted IS NOT NULL) AND NOT EXISTS (SELECT 1 FROM notices n WHERE n.task=t.id AND n.event='soon') LIMIT 5",
    ctx.now,
    ctx.now + 86400000,
  );
  for (const t of upcoming) await notify(ctx, t.id, 'soon', 'Còn dưới 24 giờ đến hạn. Kiểm tra bài đã giao.');
}
