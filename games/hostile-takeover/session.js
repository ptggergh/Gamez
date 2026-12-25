import { act, advance, createWorld } from './engine.js';
import { SaveStore, DAY_MS, OFFLINE_CAP, checkSlot, controls, decode, encode } from './storage.js';
import { validateImport } from './save-checks.js';

function totals(s) {
  const player = s.companies[0];
  let staff = 0, stock = 0;
  for (const b of s.businesses) {
    if (b.owner !== 0) continue;
    staff += b.staff.length;
    stock += b.stock;
  }
  return { cash: player.cash, debt: player.debt, stock, staff };
}

function catchUp(save, now) {
  const days = Math.min(OFFLINE_CAP, Math.floor((now - save.savedAt) / DAY_MS));
  if (!save.offline || !save.speed || days <= 0) return null;
  const s = save.state;
  const start = totals(s), fromDay = s.day;
  let revenue = 0, expenses = 0;
  for (let i = 0; i < days; i++) {
    advance(s, 1);
    revenue += s.companies[0].revenue;
    expenses += s.companies[0].expenses;
  }
  const end = totals(s);
  s.revision++;
  return { days, fromDay, toDay: s.day, revenue, expenses,
    cashChange: end.cash - start.cash, debtChange: end.debt - start.debt,
    stockChange: end.stock - start.stock, staffChange: end.staff - start.staff };
}

// All calls to run() are serialized by the provider. The last serialized
// save doubles as a rollback point when a command or atomic write fails.
export class LocalSession {
  constructor(storage = new SaveStore(), now = Date.now) {
    this.storage = storage;
    this.now = now;
  }
  view(report = null, recovered = false) {
    const { state, speed, offline, savedAt } = this.active;
    return { state, speed, offline, savedAt, slot: this.head.slot, actor: 0, report, recovered };
  }
  async commit(slot, head, save, keepPrevious = false) {
    save.savedAt = this.now();
    const text = encode(save);
    const next = await this.storage.write(slot, head, text, save, keepPrevious);
    this.active = save;
    this.head = next;
    this.text = text;
  }
  async load(method, { slot, options = {}, text }) {
    checkSlot(slot);
    const { head, current, previous } = await this.storage.read(slot);
    if (method === 'create') {
      const clock = controls(options.speed, options.offline);
      const state = createWorld(options);
      await this.commit(slot, head, { state, ...clock, receipts: [] });
      return this.view();
    }
    if (method === 'importSave') {
      const save = decode(text, true);
      validateImport(save.state);
      try {
        // Exercise the next daily settlement before replacing a known-good slot.
        advance(JSON.parse(JSON.stringify(save.state)), 1);
      } catch {
        throw Error('This save contains invalid simulation data.');
      }
      await this.commit(slot, head, save);
      return this.view();
    }
    if (!head) throw Error('This save slot is empty.');
    if (options.backup && !previous) throw Error('This slot has no previous save yet.');
    let save, recovered = false;
    try {
      save = decode(options.backup ? previous : current);
    } catch (error) {
      if (options.backup || !previous) throw error;
      save = decode(previous);
      recovered = true;
    }
    const report = options.backup || recovered ? null : catchUp(save, this.now());
    if (report || options.backup || recovered) {
      await this.commit(slot, head, save, recovered);
    } else {
      this.head = head;
      this.active = save;
      this.text = current;
    }
    return this.view(report, recovered);
  }
  async run(method, args = {}) {
    if (method === 'list') return this.storage.list();
    if (['create', 'open', 'importSave'].includes(method)) return this.load(method, args);
    if (method === 'close') return this.storage.close();
    if (!this.active) throw Error('Open a company first.');
    if (method === 'exportSave') return this.text;
    const save = this.active, state = save.state;
    try {
      switch (method) {
        case 'save':
          await this.commit(this.head.slot, this.head, save, this.head.backup);
          return save.savedAt;
        case 'dispatch': {
          const { action, requestId } = args;
          if (typeof requestId !== 'string' || !requestId.length || requestId.length > 128) {
            throw Error('Invalid transaction reference.');
          }
          const command = JSON.stringify(action);
          if (!command || command.length > 8192) throw Error('Invalid command.');
          const prior = save.receipts.find(r => r[0] === requestId);
          if (prior) {
            if (prior[1] !== command) throw Error('Transaction reference already used.');
            return { unchanged: true };
          }
          act(state, 0, action);
          save.receipts.push([requestId, command]);
          if (save.receipts.length > 256) save.receipts.shift();
          break;
        }
        case 'advance':
          if (!Number.isInteger(args.days) || args.days < 1 || args.days > 30) {
            throw Error('Advance between 1 and 30 days.');
          }
          advance(state, args.days);
          break;
        case 'configure': {
          const next = controls(args.speed === undefined ? save.speed : args.speed,
            args.offline === undefined ? save.offline : args.offline);
          Object.assign(save, next);
          break;
        }
        default: throw Error('Unknown game operation.');
      }
      state.revision++;
      await this.commit(this.head.slot, this.head, save);
      return this.view();
    } catch (error) {
      this.active = decode(this.text);
      throw error;
    }
  }
}
