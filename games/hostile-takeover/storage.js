// This database is reserved for Hostile Takeover. A slot has two alternating
// banks and a small directory entry, committed together in one IDB transaction.
const DB_NAME = 'gamez.hostile-takeover.singleplayer';
const FORMAT = 'gamez.hostile-takeover';
const SCHEMA = 2;
const SPEEDS = [0, 1, 2, 5, 10];
export const DAY_MS = 8000;
export const OFFLINE_CAP = 30;

export function checkSlot(slot) {
  if (![1, 2, 3].includes(slot)) throw Error('Choose save slot 1, 2 or 3.');
}

export function controls(speed = 1, offline = true) {
  if (!SPEEDS.includes(speed) || typeof offline !== 'boolean') throw Error('Invalid clock settings.');
  return { speed, offline };
}

export function encode(save) {
  return JSON.stringify({ game: FORMAT, version: SCHEMA, ...save });
}

function requireValid(condition) {
  if (!condition) throw Error('This save is incomplete or damaged.');
}

const id = n => Number.isSafeInteger(n) && n >= 0;
const finite = Number.isFinite;
const array = Array.isArray;

// Imported saves never cross the online boundary. Still check references
// before replacing the current local game or showing anything from an import.
function checkWorld(s) {
  requireValid(s?.version === 1 && id(s.day) && id(s.revision) && finite(s.seed) && s.options);
  for (const k of ['cities', 'companies', 'districts', 'lots', 'businesses', 'news', 'events', 'candidates']) {
    requireValid(array(s[k]));
  }
  requireValid(s.markets && finite(s.confidence) && finite(s.inflation));
  requireValid(s.companies.length > 0 && s.companies.length <= 20 && !s.companies[0].ai);
  requireValid(s.districts.length > 0 && s.lots.length > 0);
  s.companies.forEach((c, i) => {
    requireValid(c?.id === i && typeof c.name === 'string' && finite(c.cash) && finite(c.debt));
    requireValid(array(c.history) && array(c.research) && /^#[0-9a-f]{6}$/i.test(c.color));
  });
  s.districts.forEach((d, i) => {
    requireValid(d?.id === i && id(d.city) && d.city < s.cities.length && array(d.households));
  });
  const businesses = new Set();
  s.businesses.forEach(b => {
    requireValid(id(b?.id) && !businesses.has(b.id) && id(b.owner) && !!s.companies[b.owner]);
    requireValid(id(b.lot) && s.lots[b.lot]?.business === b.id && id(b.industry) && id(b.product));
    requireValid(array(b.staff) && array(b.history) && finite(b.stock) && finite(b.capacity));
    businesses.add(b.id);
  });
  s.lots.forEach((lot, i) => {
    requireValid(lot?.id === i && id(lot.district) && !!s.districts[lot.district]);
    requireValid(lot.owner === null || (id(lot.owner) && !!s.companies[lot.owner]));
    requireValid(lot.business === null || businesses.has(lot.business));
    requireValid(finite(lot.price) && lot.price > 0 && finite(lot.rent) && lot.rent >= 0);
  });
}

export function decode(text, checkImport = false) {
  if (typeof text !== 'string' || !text || text.length > 64 * 1024 * 1024) {
    throw Error('Select a Hostile Takeover JSON save under 64 MB.');
  }
  let data;
  try {
    data = JSON.parse(text, checkImport ? (key, value) => {
      requireValid(!['__proto__', 'prototype', 'constructor'].includes(key));
      requireValid(typeof value !== 'number' || finite(value));
      return value;
    } : undefined);
  } catch {
    throw Error('This file is not a valid Hostile Takeover save.');
  }
  if (data?.game !== FORMAT) throw Error('Choose a Hostile Takeover save file.');
  if (data.version === 1) {
    // v1 put clock options on the world and had no replay ledger.
    const state = data.world;
    data = { version: 2, state, savedAt: data.savedAt, receipts: [],
      ...controls(state?.options?.speed, state?.options?.offline) };
  }
  if (data.version !== SCHEMA) throw Error('This save format is not supported by this release.');
  const { state, speed, offline, savedAt, receipts } = data;
  checkWorld(state);
  requireValid(id(savedAt) && array(receipts) && receipts.length <= 256);
  requireValid(receipts.every(r => array(r) && r.length === 2 && r.every(v => typeof v === 'string')));
  return { state, ...controls(speed, offline), savedAt, receipts };
}

function connect() {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) {
      reject(Error('This browser needs IndexedDB enabled to store your games.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore('slots', { keyPath: 'slot' });
      request.result.createObjectStore('banks');
    };
    request.onblocked = () => reject(Error('Close other Hostile Takeover tabs and try again.'));
    request.onerror = () => reject(Error('Browser storage is unavailable. Allow site data and retry.'));
    request.onsuccess = () => {
      request.result.onversionchange = () => request.result.close();
      resolve(request.result);
    };
  });
}

export class SaveStore {
  async transaction(mode, start) {
    const db = await (this.connection ??= connect());
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['slots', 'banks'], mode);
      let result;
      tx.oncomplete = () => resolve(result);
      tx.onabort = () => reject(tx.error?.name === 'QuotaExceededError'
        ? Error('Storage is full. Free up browser storage and try again.')
        : Error('The save was interrupted. Your previous save is still available.'));
      start(tx.objectStore('slots'), tx.objectStore('banks'), value => { result = value; }, error => {
        reject(error);
        tx.abort();
      });
    });
  }
  list() {
    return this.transaction('readonly', (slots, banks, done) => {
      const read = slots.getAll();
      read.onsuccess = () => done(read.result.map(({ serial, bank, ...info }) => info));
    });
  }
  read(slot) {
    checkSlot(slot);
    return this.transaction('readonly', (slots, banks, done) => {
      const entry = slots.get(slot);
      const first = banks.get([slot, 0]);
      const second = banks.get([slot, 1]);
      second.onsuccess = () => {
        const head = entry.result;
        const pair = [first.result, second.result];
        done({ head, current: pair[head?.bank ?? 0], previous: pair[head?.bank === 1 ? 0 : 1] });
      };
    });
  }
  write(slot, head, text, save, keepPrevious = false) {
    checkSlot(slot);
    const { name, cash } = save.state.companies[0];
    const next = {
      slot, name, cash, day: save.state.day, savedAt: save.savedAt,
      serial: (head?.serial ?? 0) + 1,
      bank: head ? (keepPrevious ? head.bank : 1 - head.bank) : 0,
      backup: keepPrevious ? !!head?.backup : !!head
    };
    return this.transaction('readwrite', (slots, banks, done, fail) => {
      const read = slots.get(slot);
      read.onsuccess = () => {
        if (read.result?.serial !== head?.serial) {
          fail(Error('Another tab updated this slot. Reopen the slot to continue.'));
          return;
        }
        banks.put(text, [slot, next.bank]);
        slots.put(next);
        done(next);
      };
    });
  }
  async close() {
    (await this.connection)?.close();
  }
}
