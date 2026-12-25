// Test-only dependency: npm install --no-save @electric-sql/pglite
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
const { PGlite } = createRequire(new URL('./package.json', import.meta.url))('@electric-sql/pglite');
const db = new PGlite();
const first = '00000000-0000-0000-0000-000000000001';
const second = '00000000-0000-0000-0000-000000000002';
const world = '00000000-0000-0000-0000-000000000003';
const sql = await readFile(new URL('../multiplayer/schema.sql',import.meta.url), 'utf8');
const row = async (query, args = []) => (await db.query(query, args)).rows[0];
try {
  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role bypassrls;
    create schema auth;
    create table auth.users(id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$
      select current_setting('request.jwt.claim.sub',true)::uuid
    $$;
    grant usage on schema auth to authenticated;
    insert into auth.users values ('${first}'), ('${second}');
  `);
  await db.exec(sql);
  await db.exec(`
    set role service_role;
    insert into public.ht_worlds(id,name,state,clock_ms) values ('${world}','Demo',
      '{"day":1,"revision":0,"companies":[{"cash":10000},{"cash":9000}]}',0);
    insert into public.ht_members(world_id,user_id,actor) values ('${world}','${first}',1);
    insert into public.ht_revisions values ('${world}',0);
    set role anon;
  `);
  await assert.rejects(row('select * from public.ht_revisions'), /permission denied/);
  await assert.rejects(row('select public.ht_provision(null,null,null,null)'), /permission denied/);
  await db.exec(`set role authenticated;set request.jwt.claim.sub = '${second}'`);
  assert.equal(await row('select * from public.ht_revisions'), undefined);
  await db.exec(`set request.jwt.claim.sub = '${first}'`);
  assert.equal((await row('select * from public.ht_revisions')).world_id, world);
  await assert.rejects(row('select * from public.ht_worlds'), /permission denied/);
  await assert.rejects(row('select * from public.ht_receipts'), /permission denied/);
  await assert.rejects(row('update public.ht_revisions set revision = 12'), /permission denied/);
  await assert.rejects(row('select public.ht_read($1,$2,null)', [world, first]), /permission denied/);
  await assert.rejects(row('select public.ht_commit(null,null,null,null,null,null,null,null,null)'), /permission denied/);
  await assert.rejects(row('select public.ht_provision(null,null,null,null)'), /permission denied/);
  await db.exec('set role service_role');
  assert.equal((await row('select public.ht_list($1) as worlds',[first])).worlds[0].cash, 9000);
  const read = user => row('select public.ht_read($1,$2,$3) as snapshot', [world, user, 'e1']).then(r => r.snapshot);
  await assert.rejects(read(second), /membership/);
  const saved = await read(first);
  assert.equal(saved.actor, 1);
  const commit = (actor, requestId, amount, revision = 0) => row(
    'select public.ht_commit($1,$2,$3,$4,$5,$6,$7,null,null) as receipt',
    [world,first,actor,requestId,JSON.stringify({type:'BORROW', amount}),revision,
      JSON.stringify({...saved.state,revision:revision+1})]
  ).then(r => r.receipt.status);
  await assert.rejects(commit(0,'e1',100), /membership/);
  assert.equal(await commit(1,'e1',100), 'committed');
  assert.equal(await commit(1,'e1',100), 'duplicate');
  await assert.rejects(commit(1,'e1',200), /Duplicate/);
  assert.equal(await commit(1,'e2',200), 'conflict');
  assert.equal((await read(first)).receipt.amount, 100);
  assert.equal(Number((await row('select revision from public.ht_revisions')).revision), 1);
  const tick = () => row('select public.ht_commit($1,null,null,null,null,1,$2,8000,0) as receipt',
    [world, JSON.stringify({...saved.state, day:2,revision:2})]).then(r => r.receipt.status);
  assert.equal(await tick(), 'committed');
  assert.equal(await tick(), 'conflict');
  assert.equal((await read(first)).state.day, 2);
  console.log('PostgreSQL migration, private rows, memberships, RPC grants, revisions and transaction receipts passed.');
} finally {
  await db.close();
}
