// Run with playwright-core and a Chromium executable, both test-only.
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const { createServer } = require('node:http');
const { readFile } = require('node:fs/promises');
const { join } = require('node:path');
const { once } = require('node:events');
const server = createServer(async (req, res) => {
  if (req.url === '/') {
    res.setHeader('Content-Type', 'text/html');
    return res.end('<!doctype html><title>Provider tests</title>');
  }
  try {
    if (!/^\/[a-z-]+\.js$/.test(req.url)) throw Error();
    const bytes = await readFile(join(__dirname,'..',req.url));
    res.setHeader('Content-Type','application/javascript');
    res.end(bytes);
  } catch {
    res.writeHead(404).end();
  }
});
(async () => {
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, headless: true });
  try {
    const page = await browser.newPage();
    page.on('pageerror', e => { console.error(e); process.exitCode = 1; });
    await page.goto('http://127.0.0.1:' + server.address().port);
    const results = await page.evaluate(async () => {
      const { LocalProvider, DAY_MS, OFFLINE_CAP } = await import('./provider.js');
      const { advance } = await import('./engine.js');
      const { industries } = await import('./catalog.js');
      const expect = (ok, msg) => { if (!ok) throw Error(msg); };
      const rejects = async (operation, text) => {
        try { await operation; } catch(e) {
          if (!text || e.message.includes(text)) return;
          throw e;
        }
        throw Error('Expected rejection: ' + text);
      };
      const p = new LocalProvider();
      let events = 0;
      const unsubscribe = p.subscribe(s => { events++; expect(s === p.snapshot(),'stale subscription'); });
      expect((await p.list()).length === 0, 'New database');
      let s = await p.create(1,{name:'Mariner', speed:2});
      expect(p.worker instanceof Worker && s.day === 1 && p.speed === 2 && events === 1,'Worker bootstrap');
      const lot = s.lots.find(l => l.built && l.owner === null && l.business === null && l.rent < 35);
      const industry = [...industries].sort((a,b) => a.cost - b.cost)[0];
      const command = {type:'OPEN',lot:lot.id,industry:industry.id,name:'Rose',staff:1};
      s.companies[0].cash = 900000;
      s = await p.dispatch(command, 'opening');
      expect(s.companies[0].cash < 10000 && s.lots[lot.id].business != null,'Snapshot isolation');
      await p.dispatch(command,'opening');
      await rejects(p.dispatch({...command,name:'Other'},'opening'),'already used');
      await rejects(p.dispatch({type:'BORROW', amount:-1}),'loan');
      expect(events === 2,'No mutation on invalid or repeated command');
      await Promise.all([p.advance(1),p.advance(2),p.dispatch({type:'BORROW',amount:250})]);
      expect(p.snapshot().day === 4 && p.snapshot().companies[0].debt === 250 && events === 5,'Queue ordering');
      const firstSave = await p.exportSave();
      expect((await p.save()) === p.savedAt && events === 5,'Manual save');
      await p.configure({speed:0});
      await p.configure({offline:false});
      await p.importSave(2,firstSave);
      await p.open(1);
      expect(p.speed === 0 && !p.offline && p.slot === 1,'Clock restoration');
      const forged = JSON.parse(firstSave);
      forged.state.lots[2].owner = 11111;
      await rejects(p.importSave(1,JSON.stringify(forged)));
      await rejects(p.importSave(1,'bad'));
      expect(p.speed === 0 && p.slot === 1,'Invalid import rollback');
      const legacy = JSON.parse(firstSave);
      legacy.version = 1; legacy.world = legacy.state; delete legacy.state;
      await p.importSave(3,JSON.stringify(legacy));
      expect(p.speed === 2 && (await p.list()).length === 3, 'Legacy migration and multi-slot coexistence');
      const stale = new LocalProvider();
      await stale.open(3);
      await p.advance();
      await rejects(stale.advance(),'Another tab');
      expect(stale.snapshot().day === 4,'Conflict rollback');
      await stale.close();
      await p.open(3,{backup:true});
      expect(p.snapshot().day === 4,'Restore previous');
      const mutate = async (slot,fn) => {
        const db = await new Promise((resolve,reject) => {
          const r = indexedDB.open('gamez.hostile-takeover.singleplayer');
          r.onsuccess = () => resolve(r.result);
          r.onerror = () => reject(r.error);
        });
        await new Promise((resolve,reject) => {
          const tx = db.transaction(['slots','banks'],'readwrite');
          const get = tx.objectStore('slots').get(slot);
          get.onsuccess = () => {
            const key = [slot,get.result.bank];
            const bank = tx.objectStore('banks'), read = bank.get(key);
            read.onsuccess = () => bank.put(fn(read.result),key);
          };
          tx.oncomplete = resolve; tx.onabort = () => reject(tx.error);
        });
        db.close();
      };
      await mutate(3, () => 'damaged');
      await p.open(3);
      expect(p.recovered && p.snapshot().day === 5, 'Recover from unreadable current bank');
      const age = text => JSON.stringify({...JSON.parse(text),savedAt: Date.now() - DAY_MS * 2000});
      await mutate(1,age);
      await p.open(1);
      expect(!p.report && p.snapshot().day === 4,'Paused and offline-disabled games stay idle');
      await mutate(2,age);
      await p.open(2);
      const expected = JSON.parse(firstSave).state;
      advance(expected, OFFLINE_CAP);
      expect(p.report.days === OFFLINE_CAP && p.report.toDay === expected.day &&
        p.snapshot().companies[0].cash === expected.companies[0].cash &&
        p.snapshot().companies[0].debt === expected.companies[0].debt, 'Offline matches active settlement');
      await p.open(2);
      expect(!p.report && p.snapshot().day === expected.day,'One-time catch-up');
      unsubscribe();
      await p.close();
      globalThis.Worker = undefined;
      const q = new LocalProvider();
      await q.open(2);
      expect(q.session && q.snapshot().day === expected.day,'Worker fallback and restart');
      await q.advance(1);
      const stats = {events, slots:(await q.list()).length,day:q.snapshot().day,initialBytes:firstSave.length};
      await q.close();
      return stats;
    });
    console.log('IndexedDB, worker, fallback, retries, clock, slots, exports, recovery and conflict checks passed',results);
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exitCode = 1;}).finally(() => server.close());
