'use strict';
const keys=['c','b','u','h','r','g','d','p'], all=[...keys,'f','t'];
const names={c:'Case',b:'Motherboard',u:'Processor',h:'CPU cooler',r:'Memory',g:'Graphics card',d:'Storage',p:'Power supply',f:'Case fans',t:'Thermal paste'};
const tiers=['Common','Uncommon','Rare','Epic','Legendary','Mythic'], colors=['#aebed0','#5fe8b2','#6ab0ff','#be90ff','#ffc36a','#ff7ca7'];
const forms=['Mini ITX','Micro ATX','ATX','E-ATX'];
const palette=['#9b7aff','#41e5ff','#ff548b','#ffb454','#5bf8c7','#ebf7ff'];
const kits=[
 ['Relay','c4 b4 u6 h0 r2 g9 d1 p2'],
 ['Cirrus','c0 b7 u2 h4 r0 g0 d1 p0'],
 ['Aurora','c3 b1 u1 h25 r0 g3 d0 p1'],
 ['Vertex','c2 b2 u1 h25 r0 g726 d0 p3'],
 ['Solstice','c8 b3 u5 h54 r7 gfe d3 p47'],
 ['Deep Field','c15 b8 u5 h54 r7 gpro d3 p47']];
const stockBase={c:['c4','c3','c2','c15'],b:['b4','b1','b7','b14','b13'],u:['u6','u2','u1','u13'],h:['h0','h25','h4'],r:['r2','r0'],g:['g9','g0','g3'],d:['d1','d0'],p:['p2','p1','p3','p12','p47'],t:['t2'],f:['f1']};
const byID={},pools={};let catalog,S,storageOK=true;
const SAVE='gamez-rigworks-1', money=n=>'$'+Math.floor(n).toLocaleString('en-US'),rate=n=>'$'+n.toFixed(2)+'/s';
const round=Math.round,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),pick=a=>a[Math.floor(Math.random()*a.length)],sum=a=>a.reduce((x,y)=>x+y,0);
function details([id,n,p,r,a,b,c,d,e]){
 return ({c:()=>e+' · '+d+' · GPU ≤ '+b+' mm · Radiator ≤ '+c+' mm',b:()=>a+' · DDR'+b+' · '+forms[c]+' · '+d+' slots / '+e+' GB',u:()=>a+' · '+b+' cores · '+d+' GHz · '+c+' W',r:()=>'DDR'+a+'-'+d+' · '+b+' × '+c+' GB · '+e,g:()=>a+' · '+b+' GB · '+d+' mm · '+c+' W',h:()=>(a?a+' mm liquid':'Air')+' · '+b+' W cooling',p:()=>a+' W · '+b+' · '+c,d:()=>a+' GB · '+(b=='M.2'?c:b),f:()=>a+' mm · '+b,t:()=>a+' g'})[id[0]]()
}
function label(id){
 const x=byID[id];if(!x)return 'Empty';
 return id[0]=='g'?x[4]+' · '+x[1]:id[0]=='d'?x[1]+' '+(x[4]>=1000?x[4]/1000+' TB':x[4]+' GB'):id[0]=='p'?x[1]+' · '+x[4]+' W':x[1]
}
function kit(i,connected=false){
 let m={name:kits[i][0],parts:{},wires:{},rgb:i==2?0:i%palette.length};
 for(let id of kits[i][1].split(' '))m.parts[id[0]]=id;
 if(connected)for(let x of leads(m))m.wires[x.id]={mode:'rear',color:5,points:[]};
 return m
}
function fresh(rebirth=0){
 return {cash:2250+rebirth*550,rebirth,luck:0,ads:0,levels:[1,0,0,0,0,0],stands:Array(6).fill(null),pcs:[],m:kit(2),bag:{},listings:[],stock:[],sold:0,cycle:0,serial:1,last:Date.now(),audio:true,quality:1}
}
function unpack(m){
 let obj={};for(let k in m.parts)obj[k]=byID[m.parts[k]];return obj
}
function need(m){
 let {u,g}=unpack(m);return Math.ceil(((u?.[6]||0)+(g?.[6]||0)+70)*1.25/10)*10
}
function conflicts(m){
 const {c,b,u,r,g,p,h,f}=unpack(m),errors=[];
 if(b&&c&&b[6]>c[4])errors.push('Case fits up to '+forms[c[4]]+'. Choose a smaller board.');
 if(b&&u&&b[4]!=u[4])errors.push(u[4]+' CPU needs a matching socket. Board is '+b[4]+'.');
 if(r&&b){
  if(r[4]!=b[5])errors.push('Board requires DDR'+b[5]+' memory.');
  if(r[5]>b[7]||r[5]*r[6]>b[8])errors.push('Board limit is '+b[7]+' sticks and '+b[8]+' GB.');
 }
 if(c&&g&&g[7]>c[5])errors.push('GPU is '+(g[7]-c[5])+' mm too long.');
 if(c&&h&&h[4]>c[6])errors.push('Radiator exceeds the '+c[6]+' mm limit.');
 if(u&&h&&u[6]>h[5])errors.push('Choose cooling rated for '+u[6]+' W or more.');
 if(u&&h&&/TR4|TR5/i.test(h[1])&&!u[4].startsWith('sT'))errors.push('Threadripper mounting kit needs a Threadripper CPU.');
 if(c&&c[4]===0&&p&&p[5]!=='SFX')errors.push('Compact chassis needs SFX power.');
 if(c&&f&&f[4]>[120,140,140,200][c[4]])errors.push('Fan exceeds this case’s mount size.');
 if(p&&p[4]<need(m))errors.push('Allow '+need(m)+' W including power headroom.');
 return errors
}
const fit=(id,m=S.m)=>conflicts({parts:{...m.parts,[id[0]]:id}})[0];
function leads(m){
 const {d,g,h}=unpack(m);
 let list=[['atx','ATX · 24-pin','PSU','ATX_PWR',[.17,-1.53],[.51,.59]],['eps','CPU · EPS 8-pin','PSU','CPU_PWR',[-.27,-1.53],[-1.03,1.48]]];
 if(g&&g[6]>75){
 let modern=/RTX (40[789]|50[789]|PRO)/.test(g[4]),amount=modern?1:g[6]>330?3:g[6]>205?2:1;
 for(let j=0;j<amount;j++)list.push(['gpu'+j,modern?'GPU · 12V-2x6':'PCIe 8-pin '+(amount>1?j+1:''),'PSU','GPU',[.48+j*.15,-1.53],[gpuEnd(g)-.3-j*.18,-.46]]);
 }
 list.push(['fan','CPU fan · PWM',h?.[4]?'Radiator':'Cooler','CPU_FAN',h?.[4]?[.9,1.62]:[-.69,.74],[.06,1.48]]);
 if(h?.[4])list.push(['pump','Pump · 4-pin','Pump','AIO_PUMP',[-.58,.66],[-1.23,1.02]]);
 list.push(['power','Power switch','Front I/O','PWR_SW',[1.76,1.59],[.32,-1.07]],['usb','Front USB 3','Front I/O','USB 3.0',[1.76,1.40],[.51,.16]],['casefan','Case fan · PWM','Fan hub','SYS_FAN',[1.78,-1.03],[-.52,-1.05]]);
 if(d?.[5]=='SATA')list.push(['satap','SATA power','PSU','Drive',[-.68,-1.53],[1.21,-1.29]],['satad','SATA data','Drive','SATA',[1.4,-1.29],[.54,-.84]]);
 return list.map(([id,name,a,b,start,end])=>({id,name,a,b,start,end}))
}
const gpuEnd=g=>-1.78+clamp(g[7]/100,1.82,3.46);
const count=m=>keys.filter(k=>m.parts[k]).length;
const total=m=>sum(Object.values(m.parts).map(id=>byID[id][2]));
function stats(m){
 const {u,g,r,d,h,f,t}=unpack(m);
 const clean=sum(Object.values(m.wires).map(w=>w.mode=='rear'?1:w.points.length>=2?1.15:w.points.length?.75:.2))/leads(m).length;
 let cpu=(u?.[5]||0)*(u?.[7]||0)*37,graphic=(g?.[8]||0)*43,mem=r?Math.sqrt(r[5]*r[6])*r[7]/50:0;
 let score=round((cpu+graphic+mem+(d?.[5]=='M.2'?320:110))*(1+(f?.05:0)+(t?.025:0)+clean*.08));
 let value=round(total(m)*(1.1+clean*.16)+score*.047);
 return {score,value,clean:round(clean*100),base:Math.max(.05,(value*.00029+score*.000047)*(1+S.rebirth*.25))}
}
const earning=i=>S.stands[i]?stats(S.stands[i]).base*(1+(S.levels[i]-1)*.4):0;
const income=()=>sum(S.stands.map((_,i)=>earning(i)));
const prestigeCost=()=>12500*(S.rebirth+1);
const cost=(k,i)=>k=='stand'?round(S.levels[i]?360*Math.pow(2,S.levels[i]-1):450*Math.pow(1.8,i-1)):round((k=='luck'?300:225)*1.68**S[k]);
const canBoot=m=>count(m)==8&&!conflicts(m).length&&!m.fault&&leads(m).every(l=>m.wires[l.id]);
function needsParts(){
 return S.cash<400&&!S.pcs.length&&!S.listings.length&&!S.stands.some(Boolean)&&!Object.keys(S.bag).length&&!Object.keys(S.m.parts).length
}
function charge(n){
 if(n>S.cash){notify('Need '+money(Math.ceil(n-S.cash))+' more');return false}
 S.cash-=n;return true
}
function add(id,n=1){
 S.bag[id]=(S.bag[id]||0)+n;if(!S.bag[id])delete S.bag[id]
}
function rotate(){
 S.cycle=Math.floor(Date.now()/300000);
 S.stock=[0,1].map(shop=>{
 let stock={};
 for(let k of all){
 let base=stockBase[k].filter(id=>byID[id]&&(shop||byID[id][3]<=3));
 let set=new Set(base),max=shop?5:3;
 for(let j=0;j<10;j++){
 let weights=(shop?[22,24,23,18,10,3]:[46,32,17,5]).map((x,i)=>x*(1+S.luck*.055)**i);
 let roll=Math.random()*sum(weights),tier=0;
 while(tier<max&&(roll-=weights[tier])>0)tier++;
 let pool=pools[k][tier];
 for(let n=0;n<12;n++){
 let id=shop&&k=='g'&&tier==5&&Math.random()<.55?pick(['gpro','gfe']):pick(pool);
 if(id&&!set.has(id)){set.add(id);break}
 }
 }
 stock[k]=[...set].map((id,i)=>({id,qty:i<base.length?3:1,price:round(byID[id][2]*(i<base.length?1:.76+Math.random()*.2))}))
 }
 return stock
 });
 S.used=[0,1,2,...(S.rebirth?[3,4,5]:[])].map((i)=>({i,fault:pick(['g','h','p','r','d']),price:round(total(kit(i))*(.46+Math.random()*.17))}))
}
function tick(now=Date.now()){
 const delta=Math.max(0,(now-S.last)/1000),gain=income()*Math.min(86400,delta);
 S.cash+=gain;S.last=now;
 for(const l of S.listings){
  if(!l.offer&&now>=l.next){
   l.buyer=pick(['Alex','Harper','Sam','Mia','Kai','Jordan','Nova','Leo','Aria','Max']);
   l.offer=round(stats(l.pc).value*(.92+.16*Math.random()+S.ads*.012))
  }
 }
 if(S.cycle!==Math.floor(now/300000))rotate();
 return gain
}
function waitOffer(){return Date.now()+round((14000+Math.random()*13000)/(1+.35*S.ads))}
function save(){
 try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){storageOK=false}
}
async function init(){
 let bytes=Uint8Array.from(atob(compressedParts),x=>x.charCodeAt(0));
 catalog=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
 for(let k of all){
 pools[k]=tiers.map(()=>[]);
 for(let x of catalog[k]){byID[x[0]]=x;pools[k][x[3]].push(x[0])}
 }
 try{S=JSON.parse(localStorage.getItem(SAVE))}catch(e){}
 if(!S)S=fresh();
 let away=Date.now()-S.last,gain=tick();
 setup3D();draw();save();
 if(!storageOK)notify('Browser storage blocked. Progress won’t persist.');
 else if(away>30000&&gain>.01)notify('Welcome back! Your stands earned $'+gain.toFixed(2),5500)
}
