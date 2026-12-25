// Server entry points. The endpoint must authenticate before invoking handle().
// Do not accept a user ID, company index, clock or serialized world from clients.
import { act, advance } from '../engine.js';
import { DAY_MS } from '../storage.js';

const settings = 'name product price wage hours ads service delivery equipment interior storage supplier auto production managed';
const fields = {
  OPEN: 'lot industry staff ' + settings, MANAGE: 'business route ' + settings, ORDER: 'business quantity',
  CLEAR: 'business', CLOSE: 'business', LIST: 'business amount', BUY_BUSINESS: 'business amount',
  BUY_SURPLUS: 'business offer amount quantity product',
  DEVELOP: 'district lot plan extent amount',
  HIRE: 'business employee', FIRE: 'business employee', TRAIN: 'business employee',
  BUY_LOT: 'lot', SELL_LOT: 'lot', RENOVATE: 'lot', BUILD: 'lot', TOGGLE_RENT: 'lot',
  BORROW: 'amount', REPAY: 'amount', RESEARCH: 'id', BRAND: 'name', IDENTITY: 'name color logo',
  RECOVER: '', EXPAND: '', BID: 'id amount', BUY_CAR: 'id amount', BUILD_CAR: 'business name kind',
  RESTORE: 'id amount', ASSIGN_CAR: 'id business amount', SELL_CAR: 'id amount', IPO: 'cents',
  BUYBACK: 'target quantity cents', BUY_SHARES: 'target quantity cents', SELL_SHARES: 'target quantity cents',
  OFFER_MERGER: 'target amount', DECLINE_MERGER: 'id', ACCEPT_MERGER: 'id amount',
  PROPOSE_CONTRACT: 'business kind seller quantity rate days', ACCEPT_CONTRACT: 'id rate',
  COUNTER_CONTRACT: 'id rate', CANCEL_CONTRACT: 'id'
};
const conflict = 'This world changed. Refresh it and review your order.';
const invalid = 'Invalid world request.';
const forbidden = 'World membership required.';

function command(input) {
  if (typeof input?.type !== 'string' || !Object.hasOwn(fields, input.type)) throw Error(invalid);
  const permitted = ('type ' + fields[input.type]).split(' ');
  const entries = Object.entries(input).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  for (const [key, value] of entries) {
    if (!permitted.includes(key)) throw Error(invalid);
    if (typeof value === 'string' && value.length <= 128) continue;
    if (typeof value === 'boolean' || Number.isSafeInteger(value) || value === null) continue;
    throw Error(invalid);
  }
  return Object.fromEntries(entries);
}

function view(world, snapshot) {
  const { actor, state, savedAt, paused } = snapshot;
  if (!Number.isInteger(actor) || state.companies[actor]?.ai !== false) throw Error(forbidden);
  return { slot: world, actor, state, savedAt, speed: paused ? 0 : 1 };
}

// read() must return an isolated snapshot. commit() must lock the world and
// compare membership, revision and receipt in a single database transaction.
export async function handle(store, subject, body) {
  if (!subject) throw Error(forbidden);
  if (body?.op === 'list') return { worlds: await store.list(subject) };
  const { op, world, requestId, revision, action } = body ?? {};
  if (!['open', 'dispatch'].includes(op) || !world || typeof world !== 'string') throw Error(invalid);
  const write = op === 'dispatch';
  if (write && (typeof requestId !== 'string' || !/^[a-zA-Z0-9_-]{1,128}$/.test(requestId)
    || !Number.isSafeInteger(revision) || revision < 0)) throw Error(invalid);
  const intent = write ? command(action) : null;
  const snapshot = await store.read(world, subject, write ? requestId : null);
  const current = view(world, snapshot);
  if (!write && body.ifRevision === current.state.revision) return { unchanged: true };
  if (!write) return current;
  if (snapshot.receipt) {
    if (JSON.stringify(command(snapshot.receipt)) !== JSON.stringify(intent)) throw Error(invalid);
    return current;
  }
  if (current.state.revision !== revision) throw Error(conflict);
  // The same engine resolves asset IDs, eligibility, prices, money and both
  // sides of an exchange. It never reads a client-supplied post-trade state.
  act(current.state, current.actor, intent);
  current.state.revision++;
  const result = await store.commit({ world, subject, actor: current.actor,
    requestId, action: intent, revision, state: current.state, clockAt: null });
  if (result.status === 'duplicate') return view(world, await store.read(world, subject, null));
  if (result.status !== 'committed') throw Error(conflict);
  return { ...current, savedAt: result.savedAt };
}

// Only a trusted scheduler may call this. Repeated or parallel workers race on
// revision and clock, so even simultaneous workers settle a day only once.
export async function advanceWorld(store, world, dayMs = DAY_MS) {
  const { state, clockAt, now, paused, empty } = await store.read(world, null, null);
  const days = Math.max(0, Math.min(30, Math.floor((now - clockAt) / dayMs)));
  if (!days) return 0;
  const revision = state.revision;
  const idle = paused || empty;
  if (!idle) {
    advance(state, days);
    state.revision++;
  }
  const result = await store.commit({ world, subject: null, actor: null, requestId: null, action: null,
    revision, state: idle ? null : state, clockAt: idle ? now : clockAt + days * dayMs,
    priorClock: clockAt });
  return result.status === 'committed' && !idle ? days : 0;
}

