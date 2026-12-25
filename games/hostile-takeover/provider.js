export { DAY_MS, OFFLINE_CAP } from './storage.js';

function requestId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, x => x.toString(16).padStart(2, '0')).join('');
}

class Provider {
  constructor() {
    this.listeners = new Set();
    this.pending = Promise.resolve();
    this.state = null;
    this.actor = 0;
    this.slot = null;
    this.speed = 0;
    this.offline = true;
    this.report = null;
    this.savedAt = null;
  }
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  snapshot() { return this.state; }
  queue(task) {
    if (this.closed) return Promise.reject(Error('This game session has closed.'));
    const result = this.pending.then(task);
    this.pending = result.catch(() => {});
    return result;
  }
  publish(view) {
    if (view.unchanged) return this.state;
    const { slot, actor, speed, offline, savedAt, report, recovered, state } = view;
    Object.assign(this, { slot, actor, speed, offline, savedAt, report, recovered, state });
    for (const fn of this.listeners) {
      // A rendering error must never be mistaken for a rejected transaction.
      try { fn(state); } catch (error) { console.error(error); }
    }
    return state;
  }
  list() { return this.queue(() => this.call('list')); }
  change(method, args) {
    return this.queue(async () => this.publish(await this.call(method, args)));
  }
  create(slot, options = {}) { return this.change('create', { slot, options }); }
  open(slot, options = {}) { return this.change('open', { slot, options }); }
  dispatch(action, id = requestId()) { return this.change('dispatch', { action, requestId: id }); }
  advance(days = 1) { return this.change('advance', { days }); }
  configure(options) { return this.change('configure', options); }
  save() {
    return this.queue(async () => {
      this.savedAt = await this.call('save');
      return this.savedAt;
    });
  }
  exportSave() { return this.queue(() => this.call('exportSave')); }
  importSave(slot, text) { return this.change('importSave', { slot, text }); }
  close() {
    this.closed = true;
    this.listeners.clear();
    return this.pending.then(() => this.dispose());
  }
}

async function connectWorker() {
  if (!globalThis.Worker) return null;
  let worker;
  try {
    worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module', name: 'Hostile Takeover' });
    await new Promise((resolve, reject) => {
      worker.onerror = reject;
      worker.onmessage = e => e.data.ready ? resolve() : reject();
    });
    return worker;
  } catch {
    // Some managed browsers disable workers or lack module worker support.
    worker?.terminate();
    return null;
  }
}

export class LocalProvider extends Provider {
  mode = 'local';
  async call(method, args) {
    if (!this.session && !this.worker) {
      this.worker = await connectWorker();
      if (!this.worker) {
        const { LocalSession } = await import('./session.js');
        this.session = new LocalSession();
      }
    }
    if (this.session) {
      const result = await this.session.run(method, args);
      if (!result?.state) return result;
      return typeof structuredClone === 'function'
        ? structuredClone(result) : JSON.parse(JSON.stringify(result));
    }
    return new Promise((resolve, reject) => {
      this.worker.onmessage = ({ data }) => data.error ? reject(Error(data.error)) : resolve(data.result);
      this.worker.onmessageerror = this.worker.onerror = () => {
        this.worker.terminate();
        this.worker = null;
        reject(Error('Simulation interrupted. Reopen the slot to resume.'));
      };
      this.worker.postMessage({ method, args });
    });
  }
  async dispose() {
    this.worker?.terminate();
    if (this.session) await this.session.run('close');
  }
}

// The application supplies an authenticated Supabase client only once the
// authoritative endpoint has been deployed. No SDK, keys or remote calls are
// needed to start a local game. A realtime notice triggers a fresh read,
// never a client-side mutation or a second simulation clock.
export class SupabaseProvider extends Provider {
  mode = 'remote';
  constructor({ client, onError = console.error } = {}) {
    super();
    if (!client?.functions?.invoke) throw Error('Online worlds are not connected.');
    this.client = client;
    this.onError = onError;
  }
  async invoke(body) {
    const { data, error } = await this.client.functions.invoke('ht-world', { body });
    if (error || !data || data.error) throw Error(data?.error || error?.message || 'World unavailable.');
    return data;
  }
  dispatch(action, id = requestId()) {
    // Bind the order to the world and quote the player actually saw. A queued
    // refresh may change either before this operation reaches the network.
    return this.change('dispatch', { action, requestId: id, world: this.slot, revision: this.state?.revision });
  }
  async call(method, args = {}) {
    if (method === 'list') return (await this.invoke({ op: 'list' })).worlds;
    if (method === 'save' && this.state) return this.savedAt;
    if (!['open', 'dispatch', 'refresh'].includes(method) || args.options?.backup) {
      throw Error('Only the world server controls time and saves in online worlds.');
    }
    const world = method === 'open' ? args.slot : this.slot;
    if (!world || (method === 'dispatch' && !this.state)) throw Error('Open a world first.');
    if (method === 'dispatch' && world !== args.world) throw Error('World changed. Review your order.');
    const body = method === 'dispatch'
      ? { op: method, world, action: args.action, requestId: args.requestId, revision: args.revision }
      : { op: 'open', world, ...(method === 'refresh' && { ifRevision: this.state.revision }) };
    const data = await this.invoke(body);
    if (method === 'refresh' && data.unchanged) return { unchanged: true };
    if (data.slot !== world || !Number.isSafeInteger(data.state?.revision)
      || !Number.isInteger(data.actor) || !data.state.companies?.[data.actor]) {
      throw Error('Unexpected world response.');
    }
    if (method !== 'open' && data.state.revision <= this.state.revision) return { unchanged: true };
    if (method === 'open') this.listen(world);
    return { ...data, report: null, offline: false, recovered: false };
  }
  listen(world) {
    this.stopListening();
    const refresh = () => {
      if (this.closed || this.refreshing || this.slot !== world) return;
      this.refreshing = this.change('refresh').catch(this.onError).finally(() => { this.refreshing = null; });
    };
    // Polling also closes the initial subscribe race and handles reconnects.
    this.poll = setInterval(refresh, 20000);
    if (!this.client.channel) return;
    this.channel = this.client.channel('ht:' + world).on('postgres_changes', {
      event: '*', schema: 'public', table: 'ht_revisions', filter: 'world_id=eq.' + world
    }, refresh).subscribe(status => { if (status === 'SUBSCRIBED') refresh(); });
  }
  stopListening() {
    clearInterval(this.poll);
    if (this.channel) this.client.removeChannel(this.channel);
    this.channel = null;
  }
  dispose() { this.stopListening(); }
}
