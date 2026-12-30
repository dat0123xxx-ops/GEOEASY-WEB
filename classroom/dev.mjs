// In-memory development adapters. Never imported by the production worker.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { endpoint } from './api.mjs';

export function localEnv() {
  const sql = new DatabaseSync(':memory:'),
    objects = new Map();
  sql.exec(readFileSync('drizzle/0000_classroom.sql', 'utf8'));
  const DB = {
    prepare(query) {
      const statement = sql.prepare(query);
      let args = [];
      return {
        bind(...values) {
          args = values;
          return this;
        },
        first: () => statement.get(...args) ?? null,
        all: () => ({ results: statement.all(...args) }),
        run: () => ({ meta: statement.run(...args) }),
      };
    },
    batch(stmts) {
      sql.exec('BEGIN');
      try {
        const results = stmts.map((s) => s.run());
        sql.exec('COMMIT');
        return results;
      } catch (err) {
        sql.exec('ROLLBACK');
        throw err;
      }
    },
  };
  return {
    DB,
    DEMO_PDF: readFileSync('classroom/demo/De-mau-10.pdf'),
    BUCKET: {
      get: (k) => objects.get(k),
      put: (k, body) => objects.set(k, { body }),
      delete: (k) => objects.delete(k),
    },
    TEACHER_EMAIL: 'teacher@demo.invalid',
  };
}
export function classPlugin() {
  return {
    name: 'local-classroom',
    apply: 'serve',
    configureServer(server) {
      const env = localEnv();
      server.middlewares.use(async (req, res, next) => {
        if (!req.url.startsWith('/api/class/')) return next();
        try {
          const headers = new Headers(req.headers);
          headers.set('oai-authenticated-user-email', env.TEACHER_EMAIL);
          headers.set('oai-authenticated-user-id', 'local');
          const parts = [];
          for await (const part of req) parts.push(part);
          const origin = 'http://' + req.headers.host;
          const request = new Request(origin + req.url, {
            headers,
            method: req.method,
            body: parts.length ? Buffer.concat(parts) : undefined,
          });
          const result = await endpoint(request, env);
          result.headers.forEach((v, k) => res.setHeader(k, v));
          res.statusCode = result.status;
          res.end(Buffer.from(await result.arrayBuffer()));
        } catch (err) {
          next(err);
        }
      });
    },
  };
}
