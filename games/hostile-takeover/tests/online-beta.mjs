import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onlineEndpoint } from '../multiplayer/online-server.js';
import { OnlineClient } from '../online-client.js';

const a='00000000-0000-0000-0000-000000000001', b='00000000-0000-0000-0000-000000000002';
const room='00000000-0000-0000-0000-000000000003', world='00000000-0000-0000-0000-000000000004';
const origin='https://ptggergh.github.io', secret='test-host-private-code';
let calls=[], createdState;
const service={auth:{getUser:async token=>({data:{user:token==='a'?{id:a}:token==='b'?{id:b}:null}})},
  rpc:async (fn,args)=>{
    calls.push([fn,args]);
    if(fn==='ht_room_create'||fn==='ht_room_join')return {data:room};
    if(fn==='ht_room_start_data')return {data:{name:'Test',members:[{user:a,profile:{name:'A'}},{user:b,profile:{name:'B'}}]}};
    if(fn==='ht_room_start'){createdState=args.p_state;return {data:world};}
    if(fn==='ht_rooms')return {data:[]};
    if(fn==='ht_touch')return {error:{code:'P0001'}};
    return {error:{code:'P0001'}};
  }};
const endpoint=onlineEndpoint(service,origin,secret);
const request=(token,body,from=origin)=>endpoint(new Request('https://example.com/ht-world',{method:'POST',headers:{origin:from,authorization:'Bearer '+token},body:JSON.stringify(body)}));
test('room admission and identity are trusted server-side',async()=>{
  assert.equal((await request('invalid',{op:'rooms'})).status,401);
  assert.equal((await request('a',{op:'rooms'},'https://not-gamez.test')).status,403);
  assert.equal(calls.length,0);
  assert.match((await (await request('a',{op:'create-room',profile:{name:'A'},name:'Room'})).json()).error,/Host access/);
  assert.equal(calls.length,0);
  assert.equal((await (await request('a',{op:'create-room',hostCode:secret,profile:{name:'A',user:b},name:'Room',user:b})).json()).room,room);
  const created=calls.at(-1)[1];assert.equal(created.p_user,a);assert.match(created.p_code,/^[A-F0-9]{12}$/);
  assert(!JSON.stringify(created).includes(secret));assert(!JSON.stringify(created.p_profile).includes(b));
  assert.equal((await (await request('b',{op:'join-room',code:created.p_code,profile:{name:'B'}})).json()).room,room);
  assert.equal(calls.at(-1)[1].p_user,b);
  assert.equal((await (await request('a',{op:'start-room',room})).json()).world,world);
  assert.equal(createdState.lots.length,1152);
  assert.equal(createdState.companies.filter(x=>!x.ai).length,2);
  assert.equal(createdState.companies[0].cash,10000);
  assert(!JSON.stringify(createdState).includes(a));assert(!JSON.stringify(createdState).includes(b));
  assert.match((await (await request('b',{op:'open',world})).json()).error,/unavailable/i);
});
test('guest access token refresh uses public key only',async()=>{
  const memory=new Map, requests=[];
  const storage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
  const transport=async (url,options)=>{
    requests.push({url,body:JSON.parse(options.body),headers:options.headers});
    if(url.endsWith('/signup'))return Response.json({access_token:'access1',refresh_token:'refresh1',expires_in:300});
    if(url.includes('/token?'))return Response.json({access_token:'access2',refresh_token:'refresh2',expires_in:300});
    if(options.headers.Authorization==='Bearer access1')return Response.json({message:'Expired'},{status:401});
    return Response.json({rooms:[]});
  };
  const c=new OnlineClient({url:'https://test.example',apikey:'public_test',storage,transport});
  await c.signIn();
  assert.deepEqual(await c.invoke('ht-world',{op:'rooms'}),{rooms:[]});
  assert.equal(requests.length,4);
  assert.equal(requests[2].body.refresh_token,'refresh1');
  assert.equal(requests[3].headers.Authorization,'Bearer access2');
  assert.equal(requests[3].headers.apikey,'public_test');
  await c.signIn();assert.equal(requests.length,4);
});

test('unavailable host code keeps reads online and blocks all room creation',async()=>{
  for(const code of [undefined, '', 'too-short', ' '.repeat(17), 'a'.repeat(129)]){
    const serve=onlineEndpoint(service,origin,code);
    const post=body=>serve(new Request('https://example.com/ht-world',{method:'POST',headers:{origin,authorization:'Bearer a'},body:JSON.stringify(body)}));
    assert.equal((await serve(new Request('https://example.com/ht-world',{method:'OPTIONS',headers:{origin}}))).status,200);
    assert.deepEqual(await (await post({op:'rooms'})).json(),{rooms:[],hostingEnabled:false});
    const n=calls.length;
    assert.match((await (await post({op:'create-room',name:'Test',profile:{name:'A'},hostCode:code})).json()).error,/unavailable/);
    assert.equal(calls.length,n);
  }
  assert.deepEqual(await (await request('a',{op:'rooms'})).json(),{rooms:[],hostingEnabled:true});
});
