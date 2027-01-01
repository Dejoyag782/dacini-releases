import { APPS, setup } from '../../lib/apps.js';

// Link previews and search engines open links too; they are not downloads.
const BOT = /(?<!cu)bot|crawl|spider|slurp|facebookexternalhit|meta-external|whatsapp|telegram|preview|curl|wget|python|headless/i;

// Counts one download, then sends the visitor to the file. A counting problem never stops a download.
export async function onRequestGet({ request, env, params, waitUntil, next }) {
  const app = String(params.app).toLowerCase();
  if (!Object.hasOwn(APPS, app)) return next();
  const agent = request.headers.get('user-agent') || '';
  const prefetch = /prefetch|prerender/i.test(request.headers.get('sec-purpose') || request.headers.get('purpose') || '');
  if (env.DB && agent && !BOT.test(agent) && !prefetch) {
    const day = new Date().toISOString().slice(0, 10);
    waitUntil(env.DB.batch([
      setup(env.DB),
      env.DB.prepare('INSERT INTO downloads (app, day, count) VALUES (?, ?, 1) ON CONFLICT (app, day) DO UPDATE SET count = count + 1').bind(app, day),
    ]).catch((e) => console.error('not counted', app, e.message)));
  }
  return new Response(null, { status: 302, headers: { location: APPS[app], 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}

// Checking a link is not a download.
export function onRequestHead({ params, next }) {
  const app = String(params.app).toLowerCase();
  return Object.hasOwn(APPS, app) ? new Response(null, { status: 302, headers: { location: APPS[app], 'cache-control': 'no-store' } }) : next();
}
