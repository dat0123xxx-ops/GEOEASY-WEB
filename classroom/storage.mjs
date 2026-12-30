import { unzipSync } from 'fflate';
import { check, str } from './rules.mjs';

const types = {
  pdf: 'application/pdf',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  doc: 'application/msword',
};
export function contentType(name, bytes) {
  const ext = name.toLowerCase().split('.').at(-1);
  const initial = (...seq) => seq.every((n, i) => n === bytes[i]);
  const text = String.fromCharCode(...bytes.subarray(0, 12));
  let ok = false;
  if (ext === 'pdf') ok = text.startsWith('%PDF-');
  if (ext === 'png') ok = initial(137, 80, 78, 71, 13, 10, 26, 10);
  if (ext === 'jpg' || ext === 'jpeg') ok = initial(255, 216, 255);
  if (ext === 'webp') ok = text.startsWith('RIFF') && text.slice(8) === 'WEBP';
  if (ext === 'doc') ok = initial(208, 207, 17, 224, 161, 177, 26, 225);
  if (ext === 'docx' && initial(80, 75)) {
    let document = false,
      manifest = false,
      macro = false;
    try {
      unzipSync(bytes, {
        filter: (f) => {
          if (f.name === 'word/document.xml') document = true;
          if (f.name === '[Content_Types].xml') manifest = true;
          if (/vbaProject/i.test(f.name)) macro = true;
          return false;
        },
      });
      ok = document && manifest && !macro;
    } catch {}
  }
  check(ok, 'Tệp không đúng định dạng. Dùng PDF, Word, JPG, PNG hoặc WebP.');
  return types[ext];
}
export async function upload(ctx, owner, request) {
  const declared = Number(request.headers.get('content-length'));
  check(request.body && declared <= 10485760, 'Chọn một tệp tối đa 10 MB.');
  const name = str(new URL(request.url).searchParams.get('name'), 165, 1);
  check(!/[\x00-\x1f\\/:]/.test(name), 'Tên tệp chứa kí tự không hợp lệ.');
  const reader = request.body.getReader(),
    parts = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 10485760) {
      await reader.cancel();
      check(false, 'Chọn một tệp tối đa 10 MB.');
    }
    parts.push(value);
  }
  check(size > 0 && (!declared || size === declared));
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const part of parts) {
    bytes.set(part, offset);
    offset += part.length;
  }
  const mime = contentType(name, bytes),
    id = crypto.randomUUID();
  await ctx.env.BUCKET.put('work/' + id, bytes, { httpMetadata: { contentType: mime } });
  try {
    await ctx.run('INSERT INTO media VALUES (?,?,?,?,?,?)', id, owner, name, mime, size, ctx.now);
  } catch (e) {
    await ctx.env.BUCKET.delete('work/' + id);
    throw e;
  }
  return { id, name, mime };
}
export async function download(ctx, actor, id) {
  const file = await ctx.one('SELECT * FROM media WHERE id=?', id);
  const allow =
    file &&
    (file.owner === actor ||
      (actor === 'teacher' &&
        (await ctx.one('SELECT id FROM attempts WHERE upload=? AND submitted IS NOT NULL', id))) ||
      (await ctx.one(
        "SELECT 1 FROM tasks t JOIN targets x ON x.task=t.id WHERE x.pupil=? AND t.material=? AND (t.kind!='exam' OR t.due<=? OR t.closed IS NOT NULL OR EXISTS (SELECT 1 FROM attempts a WHERE a.task=t.id AND a.pupil=x.pupil))",
        actor,
        id,
        ctx.now,
      )));
  check(allow, 'Không tìm thấy tệp của bạn.', 404);
  const obj = await ctx.env.BUCKET.get('work/' + id);
  check(obj, 'Tệp không còn tồn tại.', 404);
  const inline = file.mime.startsWith('image/') || file.mime === 'application/pdf';
  return new Response(obj.body, {
    headers: {
      'Content-Type': file.mime,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; sandbox",
      'Content-Disposition':
        (inline ? 'inline' : 'attachment') + "; filename*=UTF-8''" + encodeURIComponent(file.name),
    },
  });
}
