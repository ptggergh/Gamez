// Deploy only in a trusted Edge Function, with the service key in its environment.
import { createWorld } from '../engine.js';
import { identity } from '../validation.js';
import { handle, advanceWorld } from './authority.js';
import { supabaseStore } from './server.js';

const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const codeRE = /^[A-F0-9]{12}$/;
function id(v) {
  if (typeof v !== 'string' || !uuid.test(v)) throw Error('Invalid room.');
  return v;
}
function name(v, max = 64) {
  if (typeof v !== 'string' || !v.trim() || v.trim().length > max || /[<>\x00-\x1f]/.test(v)) throw Error('Choose a valid name.');
  return v.trim();
}
function profile(input) {
  return identity({name:name(input?.name,48), logo:'◆', color:'#62e6b0'});
}
function newCode() {
  return [...crypto.getRandomValues(new Uint8Array(6))].map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
}
export function onlineEndpoint(service, siteOrigin, hostCode) {
  if (!siteOrigin || siteOrigin==='*') throw Error('Missing allowed site origin');
  // Keep existing worlds available if the owner needs to reset the host code.
  const hostingEnabled = typeof hostCode === 'string' && hostCode.trim().length >= 16 && hostCode.length <= 128;
  if (!hostingEnabled) console.warn('Room creation disabled. Check GAMEZ_HOST_CODE (16–128 characters).');
  const store=supabaseStore(service);
  async function rpc(fn,args) {
    const {data,error}=await service.rpc(fn,args);
    if(error) {
      console.warn('RPC failed:',fn,error.code);
      throw Error(fn==='ht_room_join'?'Room unavailable. Check the code or ask the host.':fn==='ht_room_start'?'Room changed. Refresh and try again.':'World operation unavailable or room limit reached.');
    }
    return data;
  }
  const headers={'Access-Control-Allow-Origin':siteOrigin,'Access-Control-Allow-Headers':'authorization,apikey,content-type,x-client-info','Access-Control-Allow-Methods':'POST,OPTIONS','Cache-Control':'no-store','Content-Type':'application/json','Vary':'Origin'};
  const reply=(data,status=200)=>new Response(JSON.stringify(data),{headers,status});
  return async req=>{
    const origin=req.headers.get('origin');
    if(origin&&origin!==siteOrigin)return reply({error:'Origin unavailable.'},403);
    if(req.method==='OPTIONS')return reply({});
    if(req.method!=='POST')return reply({error:'POST required.'},405);
    const token=req.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1];
    if(!token)return reply({error:'Sign in to play.'},401);
    const auth=await service.auth.getUser(token);
    if(auth.error||!auth.data?.user?.id)return reply({error:'Sign in to play.'},401);
    const user=auth.data.user.id;
    let b;
    try {
      if(Number(req.headers.get('content-length'))>16384)throw Error();
      const raw=await req.text();
      if(raw.length>16384)throw Error();
      b=JSON.parse(raw);
      if(!b||typeof b!=='object'||Array.isArray(b))throw Error();
    } catch { return reply({error:'Invalid request.'},400); }
    try {
      const actor={p_user:user};
      switch(b.op){
        case 'rooms':return reply({rooms:await rpc('ht_rooms',actor),hostingEnabled});
        case 'create-room': {
          if(!hostingEnabled)throw Error('Room creation is unavailable. Ask the Gamez owner to update the host code.');
          if(typeof b.hostCode!=='string'||b.hostCode!==hostCode)throw Error('Host access code required.');
          return reply({room:await rpc('ht_room_create',{...actor,p_code:newCode(),p_name:name(b.name),p_profile:profile(b.profile)})});
        }
        case 'join-room': {
          const code=typeof b.code==='string'?b.code.trim().toUpperCase():'';
          if(!codeRE.test(code))throw Error('Enter the 12-character invite code.');
          return reply({room:await rpc('ht_room_join',{...actor,p_code:code,p_profile:profile(b.profile)})});
        }
        case 'leave-room':
          await rpc('ht_room_leave',{...actor,p_lobby:id(b.room)});
          return reply({ok:true});
        case 'start-room': {
          const room=id(b.room);
          const data=await rpc('ht_room_start_data',{...actor,p_lobby:room});
          if(data.world)return reply({world:data.world});
          if(!Array.isArray(data.members)||data.members.length<2||data.members.length>8)throw Error('Two to eight players must join before starting.');
          const state=createWorld({humans:data.members.map(m=>m.profile),seed:crypto.getRandomValues(new Uint32Array(1))[0],size:8,capital:10000,ai:8});
          return reply({world:await rpc('ht_room_start',{...actor,p_lobby:room,p_members:data.members,p_state:state})});
        }
        case 'open': case 'dispatch': {
          id(b.world);
          const due=await rpc('ht_touch',{...actor,p_world:b.world});
          if(due&&b.op==='open')await advanceWorld(store,b.world,60000);
          return reply(await handle(store,user,b));
        }
        case 'list':return reply(await handle(store,user,b));
        default:throw Error('Unknown world operation.');
      }
    } catch(e){return reply({error:e.message||'World operation failed.'});}
  };
}
