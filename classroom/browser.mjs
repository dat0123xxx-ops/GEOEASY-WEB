// Lazy-loaded by the public static site. A private deployment uses its server instead.
import initSQL from 'sql.js';
import wasm from 'sql.js/dist/sql-wasm-browser.wasm?url';
import schema from '../drizzle/0000_classroom.sql?raw';
import { inspectExample, newWorkspace } from './upgrade.mjs';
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
function save(connection, bytes, changes, revision, reset, upgraded) {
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
      // Old files and the old database disappear in the same IndexedDB commit.
      if (reset) table.clear();
      if (upgraded) table.put('2026-27', 'classes');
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
  const upgraded = (await read(connection, 'classes')) === '2026-27';
  let db = bytes ? new SQL.Database(bytes) : undefined;
  try {
    let session = sessionStorage.getItem(demoRoleKey) || '';
    const old = upgraded ? null : db ? inspectExample(db) : 'new';
    const confirm = path === 'replaceLocalClasses';
    if (
      confirm &&
      (session || old !== 'custom' || body?.revision !== (revision || 0) || body?.confirmed !== true)
    )
      return Response.json({ error: 'Dữ liệu đã thay đổi. Hãy mở lại trang và kiểm tra.' }, { status: 409 });
    const reset = !db || old === 'new' || old === 'sample' || confirm;
    if (reset) {
      const nextDb = newWorkspace(SQL, schema);
      db?.close();
      db = nextDb;
      session = '';
    }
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
    const { response, next } = await localCall(
      { db, files, session },
      confirm ? 'state' : path,
      confirm ? undefined : body,
    );
    signal?.throwIfAborted();
    const changed = reset || db.exec('SELECT total_changes()')[0].values[0][0] || staged.size > 0;
    if (changed) {
      await save(connection, db.export(), staged, revision, reset, old !== 'custom' || confirm);
    }
    if (reset) {
      sessionStorage.removeItem(demoRoleKey);
      for (const key of Object.keys(sessionStorage))
        if (key.startsWith('ge_pending_')) sessionStorage.removeItem(key);
    }
    if (next != null) {
      if (next.endsWith('=')) sessionStorage.removeItem(demoRoleKey);
      else sessionStorage.setItem(demoRoleKey, next);
    }
    if (old === 'custom' && path === 'state' && !session && response.ok) {
      const state = await response.json();
      if (state.role === 'teacher') state.previousClassRevision = (revision || 0) + Number(changed);
      return Response.json(state);
    }
    return response;
  } finally {
    db?.close();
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
