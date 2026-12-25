import { projectURL, publishableKey } from './online-config.js';
const key='gamez.ht.online.guest.v1';

// The small client uses Supabase Auth and Edge Functions over HTTPS without
// a CDN dependency. Tokens live on this browser; never log or export them.
export class OnlineClient {
  constructor({url=projectURL,apikey=publishableKey,storage=localStorage,transport=(...args)=>fetch(...args)}={}) {
    this.url=url.replace(/\/$/,'');this.apikey=apikey;this.storage=storage;this.transport=transport;
    this.functions={invoke:async (fn,{body})=>{
      try { return {data:await this.invoke(fn,body),error:null}; }
      catch(e){ return {data:null,error:{message:e.message}}; }
    }};
  }
  get stored() {
    try {const s=JSON.parse(this.storage.getItem(key)||'null');return s?.access_token&&s?.refresh_token?s:null;}
    catch {return null;}
  }
  async request(path,body,token) {
    const res=await this.transport(this.url+path,{
      method:'POST',headers:{apikey:this.apikey,'Content-Type':'application/json',...(token&&{Authorization:'Bearer '+token})},
      body:JSON.stringify(body),cache:'no-store'
    });
    let data;
    try { data=await res.json(); }catch{data={};}
    if(!res.ok){const e=Error(data.message||data.msg||data.error_description||(typeof data.error==='string'&&data.error)||'Connection failed ('+res.status+').');e.status=res.status;throw e;}
    return data;
  }
  persist(data){
    if(!data?.access_token||!data?.refresh_token)throw Error('Guest session missing.');
    const s={access_token:data.access_token,refresh_token:data.refresh_token,expires_at:Number(data.expires_at)||Math.floor(Date.now()/1000)+Number(data.expires_in||3600)};
    this.storage.setItem(key,JSON.stringify(s));return s;
  }
  lock(task) {
    if(navigator.locks?.request)return navigator.locks.request('gamez-ht-auth',task);
    return task();
  }
  async signIn(){
    return this.lock(async()=>{
      const saved=this.stored;
      if(saved)return saved;
      return this.persist(await this.request('/auth/v1/signup',{data:{}}));
    });
  }
  async session(force=false) {
    return this.lock(async()=>{
      const s=this.stored;
      if(!s)throw Error('Create a guest session first.');
      if(!force&&s.expires_at>Date.now()/1000+45)return s;
      return this.persist(await this.request('/auth/v1/token?grant_type=refresh_token',{refresh_token:s.refresh_token}));
    });
  }
  async invoke(fn,body){
    let session=await this.session();
    try{return await this.request('/functions/v1/'+fn,body,session.access_token);}
    catch(e){if(e.status!==401)throw e;session=await this.session(true);return this.request('/functions/v1/'+fn,body,session.access_token);}
  }
}
