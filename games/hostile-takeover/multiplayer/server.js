// Server-only adapter. Inject a service client created in the deployment
// environment, never the browser's client and never an unverified session.
import { handle } from './authority.js';

export function supabaseStore(service) {
  async function rpc(name, args) {
    const { data, error } = await service.rpc(name, args);
    if (error) throw Error('World unavailable. Check access and retry.');
    return data;
  }
  return {
    list: subject => rpc('ht_list', { p_user: subject }),
    read: (world, subject, requestId) => rpc('ht_read', {
      p_world: world, p_user: subject, p_request: requestId
    }),
    commit: t => rpc('ht_commit', {
      p_world: t.world, p_user: t.subject, p_actor: t.actor, p_request: t.requestId,
      p_action: t.action, p_revision: t.revision, p_state: t.state,
      p_clock: t.clockAt, p_prior_clock: t.priorClock ?? null
    })
  };
}

export function endpoint(service, siteOrigin) {
  if (!siteOrigin || siteOrigin === '*') throw Error('Set the Gamez site origin.');
  const store = supabaseStore(service);
  const headers = {
    'Access-Control-Allow-Origin': siteOrigin,
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json'
  };
  const reply = (data, status = 200) => new Response(JSON.stringify(data), { headers, status });
  return async request => {
    const origin = request.headers.get('origin');
    if (origin && origin !== siteOrigin) return reply({ error: 'Origin unavailable.' }, 403);
    if (request.method === 'OPTIONS') return reply({});
    if (request.method !== 'POST') return reply({ error: 'POST required.' }, 405);
    const token = request.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1];
    if (!token) return reply({ error: 'Sign in to play.' }, 401);
    const auth = await service.auth.getUser(token);
    if (auth.error || !auth.data?.user?.id) return reply({ error: 'Sign in to play.' }, 401);
    if (Number(request.headers.get('content-length')) > 16384) {
      return reply({ error: 'Command too large.' }, 413);
    }
    let input;
    try {
      const text = await request.text();
      if (text.length > 16384) return reply({ error: 'Command too large.' }, 413);
      input = JSON.parse(text);
    } catch {
      return reply({ error: 'Invalid command.' }, 400);
    }
    try {
      return reply(await handle(store, auth.data.user.id, input));
    } catch (error) {
      return reply({ error: error.message || 'World operation failed.' });
    }
  };
}
