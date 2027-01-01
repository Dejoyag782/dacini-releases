import { APPS, setup } from '../../lib/apps.js';

// Total downloads of each app, for example {"cinecore": 12, ...}
export async function onRequestGet({ env }) {
  try {
    const [, { results }] = await env.DB.batch([setup(env.DB), env.DB.prepare('SELECT app, SUM(count) AS n FROM downloads GROUP BY app')]);
    const n = Object.fromEntries(results.map((r) => [r.app, r.n]));
    return Response.json(Object.fromEntries(Object.keys(APPS).map((a) => [a, n[a] || 0])), { headers: { 'cache-control': 'no-store' } });
  } catch (e) {
    console.error(e.message);
    return Response.json({ error: 'The counts are not available right now.' }, { status: 503, headers: { 'cache-control': 'no-store' } });
  }
}
