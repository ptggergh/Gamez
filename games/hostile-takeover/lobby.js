import { OnlineClient } from './online-client.js?v=2';
import { SupabaseProvider } from './provider.js';
import { boot } from './app.js';
import { esc } from './ui.js';

const client=new OnlineClient();
const root=document.querySelector('#title');
let timer, running=false, gameOpen=false, rooms=[], hostingEnabled=false;
const route='./?mode=online';
const q=s=>root.querySelector(s);
const error=e=>{const target=q('#online-status');if(target){target.textContent=e?.message||String(e);target.dataset.error='true';}};
function message(text){const el=q('#online-status');if(el){el.textContent=text;delete el.dataset.error;}}
function disable(v){root.querySelectorAll('button').forEach(b=>b.disabled=v||(!hostingEnabled&&b.closest('#create-room')!==null)||b.dataset.needsPlayers==='true');}
async function call(body){const data=await client.invoke('ht-world',body);if(data?.error)throw Error(data.error);return data;}
function renderLogin(){
  root.innerHTML=`<div class="titlebar"><a class="button" href="./">← Singleplayer</a><a class="button" href="../../">Gamez</a></div>
  <div class="online-shell"><div class="online-intro"><div class="eyebrow">Private multiplayer beta</div><h1>Compete with friends.</h1><p>Join an invite-only economy. Guest progress is tied to this browser; use the same browser and don't clear site data. Choose fictional company names, not personal details.</p><button id="guest" class="primary">Create guest session</button><p id="online-status" role="status"></p></div></div>`;
  q('#guest').onclick=async()=>{disable(true);try{message('Connecting…');await client.signIn();renderLobby();await refresh();}catch(e){error(e);disable(false);}};
}
function renderLobby(){
  root.innerHTML=`<div class="titlebar"><a class="button" href="./">← Singleplayer</a><a class="button" href="../../">Gamez</a></div>
  <div class="online-shell"><div class="online-intro"><div class="eyebrow">Private multiplayer beta</div><h1>Online headquarters</h1><p>2–8 friends per room. All participants can inspect the shared fictional economy, including finances and offers. No private chat. The server pauses worlds when empty.</p></div>
  <div class="online-grid"><form id="create-room" class="panel stack"><h2>Create a room</h2><label>World name<input name="world" maxlength="64" required placeholder="Port Sterling"></label><label>Your company<input name="company" maxlength="48" required placeholder="Northline Group"></label><label>Host access code<input name="hostCode" type="password" minlength="16" maxlength="128" required autocomplete="off" placeholder="Provided by the Gamez owner"></label><button class="primary" disabled>Create room</button><p class="small muted" id="hosting-note" role="status" hidden></p></form>
  <form id="join-room" class="panel stack"><h2>Join friends</h2><label>Invite code<input name="code" maxlength="12" required autocomplete="off" placeholder="12-character code"></label><label>Your company<input name="company" maxlength="48" required placeholder="Foundry"></label><button class="primary">Join room</button></form></div>
  <section class="panel stack"><div class="between"><h2>Your worlds</h2><button id="refresh-rooms">Refresh</button></div><div id="room-list">Loading your rooms…</div></section><p id="online-status" role="status"></p></div>`;
  const act=(id,fn)=>q(id).addEventListener('submit',e=>{e.preventDefault();const form=e.target;const values=Object.fromEntries(new FormData(form));operation(()=>fn(values)).then(ok=>{if(ok&&id==='#create-room')form.elements.hostCode.value='';});});
  act('#create-room',f=>call({op:'create-room',name:f.world,profile:{name:f.company},hostCode:f.hostCode}));
  act('#join-room',f=>call({op:'join-room',code:f.code,profile:{name:f.company}}));
  q('#refresh-rooms').onclick=()=>refresh();
  q('#room-list').addEventListener('click',e=>{
    const b=e.target.closest('button[data-room]');if(!b)return;
    const room=rooms.find(x=>x.id===b.dataset.room);if(!room)return;
    if(b.dataset.roomAction==='open')return open(room.world);
    if(b.dataset.roomAction==='start')return operation(()=>call({op:'start-room',room:room.id}));
    if(b.dataset.roomAction==='leave'&&confirm(room.host?'Cancel this waiting room for everyone?':'Leave this waiting room?'))return operation(()=>call({op:'leave-room',room:room.id}));
  });
  clearInterval(timer);timer=setInterval(()=>{if(!document.hidden&&!running&&!gameOpen)refresh();},15000);
}
function renderRooms(){
  const node=q('#room-list');if(!node)return;
  node.innerHTML=rooms.length?rooms.map(r=>`<div class="online-room"><div class="between"><h3>${esc(r.name)}</h3><span class="online-pill">${r.world?'Started':'Waiting'} · ${r.players?.length||0}/8</span></div>
  <p class="small">Invite: <b class="room-code">${esc(r.code)}</b></p><p class="small muted">${(r.players||[]).map(p=>esc(p.name)).join(' · ')}</p><div class="row">
  ${r.world?`<button data-room="${esc(r.id)}" data-room-action="open" class="primary">Enter world</button>`:`${r.host?`<button data-room="${esc(r.id)}" data-room-action="start" class="primary" ${r.players.length<2?'disabled data-needs-players="true"':''}>Start world</button>`:''}<button data-room="${esc(r.id)}" data-room-action="leave">${r.host?'Cancel room':'Leave room'}</button>`}</div></div>`).join(''):'<p class="muted">No rooms yet. Join a friend with an invite code.</p>';
}
async function refresh(){
  if(running||gameOpen)return;
  running=true;
  try {
    const x=await call({op:'rooms'});
    if(!Array.isArray(x?.rooms))throw Error('The room list could not be read. Try Refresh.');
    rooms=x.rooms;
    hostingEnabled=x.hostingEnabled!==false;
    const note=q('#hosting-note');
    note.hidden=hostingEnabled;
    note.textContent=hostingEnabled?'':'Hosting is temporarily unavailable. You can still join or resume a world.';
    renderRooms();
    message('Connected.');
  } catch(e) {
    if(!rooms.length)q('#room-list').textContent='Could not load your worlds. Try Refresh.';
    error(e);
  } finally {running=false;q('#create-room button').disabled=!hostingEnabled;}
}
async function operation(fn){
  if(running||gameOpen)return false;
  running=true;disable(true);message('Working…');let ok=false;
  try{await fn();ok=true;}catch(e){error(e);}finally{running=false;disable(false);}
  if(ok)await refresh();else renderRooms();
  return ok;
}
async function open(world){
  if(!world||running||gameOpen)return;
  gameOpen=true;clearInterval(timer);message('Opening shared economy…');disable(true);
  const provider=new SupabaseProvider({client,onError:e=>{
    const el=document.querySelector('#toast');el.textContent='Multiplayer connection interrupted: '+e.message;el.hidden=false;
  }});
  try{await boot(provider,world,()=>location.assign(route));}
  catch(e){await provider.close();gameOpen=false;renderLobby();await refresh();error(e);}
}
export async function showLobby(){
  if(!client.stored){renderLogin();return;}
  renderLobby();await refresh();
}
