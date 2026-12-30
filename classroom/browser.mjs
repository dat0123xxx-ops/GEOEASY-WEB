// Lazy-loaded by the public static site. A private deployment uses its server instead.
import initSQL from 'sql.js';
import wasm from 'sql.js/dist/sql-wasm-browser.wasm?url';
import schema from '../drizzle/0000_classroom.sql?raw';
import pdf from './demo/De-mau-10.pdf?url';
import { localCall } from './local.mjs';
import { demoRoleKey } from '../src/features/classroom/localSession.ts';

const namespace = 'geoeasy-classroom-examples-v1';
const ready = initSQL({ locateFile: () => wasm });
let store;
function storage() {
  if (!store)
    store = new Promise((resolve, reject) => {
      const open = indexedDB.open(namespace, 1);
      open.onupgradeneeded = () => open.result.createObjectStore('local');
      open.onsuccess = () => resolve(open.result);
      open.onerror = () => reject(open.error);
    });
  return store;
}
function read(connection, name) {
  return new Promise((resolve, reject) => {
    const request = connection.transaction('local').objectStore('local').get(name);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
function save(connection, bytes, changes, revision) {
  return new Promise((resolve, reject) => {
    const tx = connection.transaction('local', 'readwrite');
    const table = tx.objectStore('local');
    tx.oncomplete = () => resolve();
    tx.onabort = () =>
      reject(
        new Error(
          'Chưa lưu được lớp mẫu. Hãy kiểm tra dung lượng hoặc tải lại trang nếu đang dùng nhiều thẻ.',
        ),
      );
    const current = table.get('revision');
    current.onsuccess = () => {
      if (current.result !== revision) return tx.abort();
      table.put((revision || 0) + 1, 'revision');
      table.put(bytes, 'database');
      for (const [key, data] of changes) {
        if (data) table.put(data, key);
        else table.delete(key);
      }
    };
  });
}

async function request(path, body, signal) {
  signal?.throwIfAborted();
  const [SQL, connection] = await Promise.all([ready, storage()]);
  const revision = await read(connection, 'revision');
  const bytes = await read(connection, 'database');
  const staged = new Map();
  let samplePdf;
  if (path === 'sample') {
    const res = await fetch(pdf, { signal, credentials: 'omit' });
    if (!res.ok) throw Error('Chưa tải được đề PDF mẫu.');
    samplePdf = new Uint8Array(await res.arrayBuffer());
    if (new TextDecoder().decode(samplePdf.subarray(0, 5)) !== '%PDF-')
      throw Error('Đề PDF mẫu chưa sẵn sàng.');
  }
  const db = new SQL.Database(bytes);
  try {
    if (!bytes) db.run(schema);
    const files = {
      get: async (key) => {
        const data = staged.has(key) ? staged.get(key) : await read(connection, key);
        return data ? { body: data } : null;
      },
      put: (key, value) => {
        staged.set(key, value);
      },
      delete: (key) => {
        staged.set(key, null);
      },
    };
    const session = sessionStorage.getItem(demoRoleKey) || '';
    const { response, next } = await localCall({ db, files, session, samplePdf }, path, body);
    signal?.throwIfAborted();
    if (db.exec('SELECT total_changes()')[0].values[0][0] || staged.size) {
      await save(connection, db.export(), staged, revision);
    }
    if (next != null) {
      if (next.endsWith('=')) sessionStorage.removeItem(demoRoleKey);
      else sessionStorage.setItem(demoRoleKey, next);
    }
    return response;
  } finally {
    db.close();
  }
}

let pending = Promise.resolve();
export function requestDemo(path, body, signal) {
  const job = () => request(path, body, signal);
  if (navigator.locks) return navigator.locks.request(namespace, job);
  const result = pending.then(job, job);
  pending = result.catch(() => {});
  return result;
}
