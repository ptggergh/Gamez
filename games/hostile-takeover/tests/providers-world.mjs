// End-to-end local simulation of two people using a Supabase-shaped client.
// The SQL runs in a temporary PostgreSQL instance. No external connections.
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { provisionWorld } from '../multiplayer/provision.js';
import { industries } from '../catalog.js';
import { procurement } from '../surplus.js';
import { SupabaseProvider } from '../provider.js';
import { advanceWorld } from '../multiplayer/authority.js';
import { endpoint, supabaseStore } from '../multiplayer/server.js';

const { PGlite } = createRequire(new URL('./package.json', import.meta.url))('@electric-sql/pglite');
const db = new PGlite();
const a = '00000000-0000-0000-0000-000000000001', b = '00000000-0000-0000-0000-000000000002';
const unknown = '00000000-0000-0000-0000-000000000003';
const sql = await readFile(new URL('../multiplayer/schema.sql',import.meta.url), 'utf8');
const config = {name:'Trade',size:8,seed:12345,capital:120000,ai:2,
  members:[{userId:a,name:'A',privateField:'test-only-marker'},{userId:b,name:'B'}]};
const service = {
  auth:{ getUser: async token => ({data:{user:{id:({test1:a,test2:b})[token]}}}) },
  async rpc(name,args) {
    const params = Object.values(args);
    const text = 'select public.' + name + '(' + params.map((_,i) => '$' + (i + 1)).join(',') + ') as data';
    return (await db.query(text,params.map(p => p && typeof p === 'object' ? JSON.stringify(p) : p))).rows[0];
  }
};
const origin = 'https://gamez.example';
const processRequest = endpoint(service,origin);
const client = token => ({functions:{invoke: async (route,{body}) => {
  assert.equal(route,'ht-world');
  const response = await processRequest(new Request('https://test.example/ht-world',{
    method:'POST',headers:{origin,authorization:'Bearer ' + token},body:JSON.stringify(body)
  }));
  return {data:await response.json()};
}}});
const left = new SupabaseProvider({client:client('test1')});
const right = new SupabaseProvider({client:client('test2')});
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
    insert into auth.users values ('${a}'), ('${b}');
  `);
  await db.exec(sql);
  await db.exec('set role service_role');
  await assert.rejects(provisionWorld(service,{...config,members:[{userId:a}]}), /2–20/);
  await assert.rejects(provisionWorld(service,{...config,members:[{userId:a},{userId:a}]}), /distinct/);
  await assert.rejects(provisionWorld(service,{...config,members:[{userId:a},{userId:unknown}]}), /foreign key/);
  for (const table of ['ht_worlds','ht_members','ht_revisions']) {
    assert.equal((await db.query('select * from public.'+table)).rows.length,0);
  }
  const world = await provisionWorld(service,config);
  const created = (await db.query('select state,visibility,pause_when_empty from public.ht_worlds where id=$1',[world])).rows[0];
  assert.equal(created.visibility,'private');
  assert.equal(created.pause_when_empty,true);
  const start = created.state;
  assert.equal(start.companies.length,4);
  assert(!JSON.stringify(start).includes(a) && !JSON.stringify(start).includes('test-only-marker'));
  assert.equal(Number((await db.query('select revision from public.ht_revisions where world_id=$1',[world])).rows[0].revision),0);
  await assert.rejects(service.rpc('ht_provision',{p_name:'Test',p_users:[a,b],p_state:{...start,day:5},p_pause_when_empty:false}), /fresh/);
  await assert.rejects(service.rpc('ht_provision',{p_name:'Test',p_users:[a,b,unknown],p_state:start,p_pause_when_empty:false}), /human/);
  console.log('Fresh private world provisioning, account isolation, initial notices and full rollback passed.');
  const badClient = new SupabaseProvider({client:client('invalid')});
  await assert.rejects(badClient.open(world), /Sign in/);
  await badClient.close();
  assert.equal((await left.list())[0].slot,world);
  await Promise.all([left.open(world),right.open(world)]);
  assert.equal(left.actor,0);
  assert.equal(right.actor,1);
  await assert.rejects(left.advance(),/server/);
  await assert.rejects(left.importSave(world,'{}'),/server/);
  await assert.rejects(left.dispatch({type:'DEBUG'}),/Invalid/);
  await assert.rejects(left.dispatch({type:'BORROW',amount:100,cash:1000}),/Invalid/);
  await assert.rejects(left.dispatch({type:'BORROW',amount:-1}),/loan/);
  await assert.rejects(left.dispatch({type:'BUY_LOT',lot:8,price:-1}),/Invalid/);
  left.snapshot().companies[0].cash = 9000000;
  const lot = start.lots.find(l => l.owner === null && !l.business);
  const buy = {type:'BUY_LOT',lot:lot.id};
  const result = await Promise.allSettled([left.dispatch(buy,'purchase'),right.dispatch(buy,'purchase')]);
  assert.equal(result.filter(x => x.status === 'fulfilled').length,1);
  const winner = result[0].status === 'fulfilled' ? left : right;
  const other = winner === left ? right : left;
  assert.equal(winner.snapshot().lots[lot.id].owner,winner.actor);
  assert.equal(winner.snapshot().companies[winner.actor].cash,120000 - lot.price);
  await winner.dispatch(buy,'purchase');
  assert.equal(winner.snapshot().revision,1);
  await assert.rejects(winner.dispatch({type:'SELL_LOT',lot:lot.id},'purchase'),/Invalid/);
  await other.open(world);
  await assert.rejects(other.dispatch(buy),/purchased/);
  await assert.rejects(other.dispatch({type:'SELL_LOT',lot:lot.id}),/own/);
  await other.dispatch({type:'OFFER_MERGER',target:winner.actor,amount:lot.price},'offer');
  const offer = other.snapshot().exchange.deals[0];
  const accept = {type:'ACCEPT_MERGER',id:offer.id,amount:offer.amount};
  await assert.rejects(other.dispatch(accept),/confirm/);
  await winner.open(world);
  await winner.dispatch(accept,'accept');
  assert.equal(winner.snapshot().lots[lot.id].owner,other.actor);
  assert.equal(winner.snapshot().companies[winner.actor].cash,120000);
  const site = winner.snapshot().lots.find(l => l.owner === null && l.built && l.business === null);
  const coffee = industries.find(i => i.name === 'Coffee shop');
  await winner.dispatch({type:'OPEN',lot:site.id,industry:coffee.id},'shop');
  const branch = winner.snapshot().businesses.find(br => br.owner === winner.actor);
  const goods = procurement(winner.snapshot(),branch);
  for (const item of goods.filter(x => ['equipment','stock'].includes(x.part))) {
    const buyItem = {type:'BUY_SURPLUS',business:branch.id,offer:item.id,amount:item.amount,quantity:item.quantity,product:item.product};
    await assert.rejects(winner.dispatch({...buyItem, amount:-1}),/quote/);
    await winner.dispatch(buyItem);
    await assert.rejects(winner.dispatch(buyItem),/sold/);
  }
  assert.equal(winner.snapshot().taken.length, 2);
  await winner.dispatch({type:'PROPOSE_CONTRACT',business:branch.id,seller:other.actor,kind:'freight',rate:25,quantity:1,days:7});
  const contract = winner.snapshot().exchange.contracts.find(order => order.buyer === winner.actor);
  assert.equal(contract.status,'pending');
  await other.open(world);
  await other.dispatch({type:'COUNTER_CONTRACT',id:contract.id,rate:32});
  await winner.open(world);
  await winner.dispatch({type:'ACCEPT_CONTRACT',id:contract.id,rate:32});
  assert.equal(winner.snapshot().exchange.contracts.find(order => order.id === contract.id).status,'active');
  await other.open(world);
  const auction = winner.snapshot().exchange.lots.find(l => l.auction);
  const bid = {type:'BID',id:auction.id,amount:auction.ask};
  const bids = await Promise.allSettled([winner.dispatch(bid),other.dispatch(bid)]);
  assert.equal(bids.filter(x => x.status === 'fulfilled').length,1);
  const store = supabaseStore(service);
  await db.query('update public.ht_worlds set clock_ms=(extract(epoch from now())*1000)::bigint-16200 where id=$1',[world]);
  const settled = await Promise.all([advanceWorld(store,world),advanceWorld(store,world)]);
  assert.equal(settled[0] + settled[1],2);
  await left.open(world);
  assert.equal(left.snapshot().day,3);
  await db.query('update public.ht_worlds set pause_when_empty=true,clock_ms=clock_ms-16000');
  await db.query('update public.ht_members set seen_at = null');
  assert.equal(await advanceWorld(store,world),0);
  await right.open(world);
  assert.equal(right.snapshot().day,3);
  console.log('Two authenticated test users, forced race, retry protection, seller consent and scheduler passed.');
} finally {
  await Promise.all([left.close(),right.close()]);
  await db.close();
}
