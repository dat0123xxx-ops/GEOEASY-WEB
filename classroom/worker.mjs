import { endpoint, context } from './api.mjs';
import { remind } from './alerts.mjs';

export default {
  async fetch(request, env, ctx) {
    const path = new URL(request.url).pathname;
    if (path.startsWith('/api/class/')) return endpoint(request, env, (p) => ctx.waitUntil(p));
    if (/\.[a-z0-9]+$/i.test(path)) return env.ASSETS?.fetch(request) ?? new Response(null, { status: 404 });
    return new Response(GEO_INDEX, {
      headers: {
        'Content-Type': 'text/html;charset=utf-8',
        'Cache-Control': 'no-cache',
        'Referrer-Policy': 'same-origin',
      },
    });
  },
  scheduled(event, env, ctx) {
    ctx.waitUntil(remind(context(env, (p) => ctx.waitUntil(p))));
  },
};
