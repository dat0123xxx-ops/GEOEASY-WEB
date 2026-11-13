import { createHash } from 'node:crypto';
import { readFile, lstat, realpath } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const manifest = JSON.parse(await readFile(new URL('./CHECKSUMS.json', import.meta.url), 'utf8'));

if (manifest.algorithm !== 'sha256' || !Array.isArray(manifest.files) || manifest.files.length === 0) {
  throw new Error('CHECKSUMS.json không có cấu trúc được hỗ trợ.');
}

const failures = [];
const seen = new Set();
let verified = 0;

for (const entry of manifest.files) {
  const relative = entry.path;
  if (typeof relative !== 'string' || relative.includes('\\') || relative.startsWith('/') ||
      relative.split('/').some(part => part === '..' || part === '.' || part === '') || seen.has(relative)) {
    failures.push(`${String(relative)}: đường dẫn không hợp lệ hoặc trùng lặp`);
    continue;
  }
  seen.add(relative);
  try {
    const absolute = path.resolve(root, ...relative.split('/'));
    const resolved = await realpath(absolute);
    if (!resolved.startsWith(root + path.sep)) throw new Error('đường dẫn nằm ngoài dự án');
    const stat = await lstat(absolute);
    if (!stat.isFile() || stat.isSymbolicLink()) throw new Error('cần một file thông thường');
    const bytes = await readFile(absolute);
    const digest = createHash('sha256').update(bytes).digest('hex');
    if (bytes.length !== entry.bytes || digest !== entry.sha256) throw new Error('kích thước hoặc SHA-256 khác bản bàn giao');
    verified += 1;
  } catch (error) {
    failures.push(`${relative}: ${error.message}`);
  }
}

if (failures.length > 0) {
  console.error(`Kiểm tra không đạt: ${failures.length} file. Các file đã chỉnh sửa cũng sẽ có kết quả khác.`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Đã đối chiếu SHA-256 của ${verified} file trong bộ bàn giao. Tất cả đều khớp.`);
  console.log('Phép đối chiếu phát hiện file thiếu hoặc thay đổi so với danh sách đi kèm; không thay thế chữ ký xác thực.');
}
