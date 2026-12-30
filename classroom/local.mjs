// Static hosting only. Reuse the real classroom rules with a local SQLite database.
// Nothing here opens a connection to a classroom server or uses a visitor's identity.
import { endpoint } from './api.mjs';

export function localDatabase(db) {
  db.run('PRAGMA foreign_keys = ON');
  return {
    prepare(sql) {
      let args = [];
      function rows(first = false) {
        const statement = db.prepare(sql);
        try {
          statement.bind(args);
          const result = [];
          while (statement.step()) {
            if (first) return statement.getAsObject();
            result.push(statement.getAsObject());
          }
          return first ? null : result;
        } finally {
          statement.free();
        }
      }
      return {
        bind(...values) {
          args = values;
          return this;
        },
        first: () => rows(true),
        all: () => ({ results: rows() }),
        run() {
          db.run(sql, args);
          return { meta: { changes: db.getRowsModified() } };
        },
      };
    },
    batch(items) {
      db.run('BEGIN');
      try {
        const out = items.map((x) => x.run());
        db.run('COMMIT');
        return out;
      } catch (err) {
        db.run('ROLLBACK');
        throw err;
      }
    },
  };
}

export async function localCall({ db, files, session = '', samplePdf }, path, body) {
  // An in-memory request fixture, never sent to the network. Each tab has its own demo role.
  const origin = 'https://classroom.invalid';
  const file = body instanceof Blob;
  const payload = file ? body : new Blob([JSON.stringify(body) ?? '']);
  let next;
  const env = {
    onLocalSession(value) {
      next = value;
    },
    DB: localDatabase(db),
    BUCKET: files,
    DEMO_PDF: samplePdf,
    TEACHER_EMAIL: 'sample@demo.invalid',
  };
  const req = {
    url: origin + '/api/class/' + path,
    method: body === undefined ? 'GET' : 'POST',
    headers: new Headers({
      'oai-authenticated-user-id': 'offline-demo',
      'oai-authenticated-user-email': env.TEACHER_EMAIL,
      'x-geoeasy': 'classroom',
      origin,
      'content-type': file ? 'application/octet-stream' : 'application/json',
      'content-length': String(payload.size),
      cookie: session,
    }),
    arrayBuffer: () => payload.arrayBuffer(),
    body: file ? payload.stream() : null,
  };
  const response = await endpoint(req, env);
  return { response, next };
}
