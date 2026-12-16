'use strict';
const shapes={
 c:'M5 2h14v20H5z M9 17h6M9 6h1 M14 6h1 M9 10h6',
 b:'M3 3h18v18H3z M7 7h6v6H7z M17 7v7M7 17h10',
 u:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 h:'M12 10C5-1 22 0 15 10M14 13c13-3 6 13-1 2M10 13C6 25-4 11 9 10M14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 r:'M2 6h20v11H2z M5 10v3m5-3v3m4-3v3m5-3v3M5 17v2m3-2v2m3-2v2m5-2v2m3-2v2',
 g:'M2 4v15M2 7h20v10H2M11 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0m8 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0M6 17v2h8v-2',
 d:'M3 14l3-9h12l3 9v5H3zM3 14h18m-4 2.5h.5m-4 0h.5',
 p:'M3 4h18v16H3z M13 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0 M17 9v1m0 3v2',
 t:'M12 2Q5 10 5 15a7 7 0 0 0 14 0Q19 10 12 2',
 bench:'M3 13h18v4H3zM5 17v4m14-4v4M7 13V5h10v8M10 9h4',
 walk:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17',
 parts:'M3 10v11h18V10M2 10l2-7h16l2 7q-2 4-5 0-2 4-5 0-2 4-5 0-3 4-5 0M10 21v-6h4v6',
 pcs:'M2 4h20v13H2z M12 17v4m-5 0h10',
 stands:'M5 3h14v6H5zM3 13h18v3H3zM5 16v5m14-5v5M9 6h1',
 up:'M4 19v-5m6 5v-9m6 9V7m-5 0 5-5 5 5',wallet:'M3 7h18v13H3zM3 7V5l14-3v5M21 11h-6v5h6',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7z',
 rebirth:'M3 11a9 9 0 1 1 3 8M3 4v7h7 M14 8l-4 4h4l-3 4',
 audio:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 3q-1 .4-1 2M12 17h.01',
 check:'M4 12l5 5L20 6',plus:'M12 5v14M5 12h14',minus:'M5 12h14',x:'M6 6l12 12M18 6 6 18',arrow:'M4 12h16m-6-6 6 6-6 6',
 edit:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4',fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 orbit:'M22 12a10 5 0 1 1-20 0 10 5 0 1 1 20 0M12 2a5 10 0 1 1 0 20 5 10 0 1 1 0-20',
 plug:'M8 7V2m8 5V2M5 7h14v3a7 7 0 0 1-14 0zM12 17v5',play:'M12 2v10M6 5a9 9 0 1 0 12 0',
 bag:'M4 7h16l1 14H3zM9 10V6a3 3 0 1 1 6 0v4',palette:'M21 10c0-9-17-11-19 1-1 7 9 13 12 9 2-2-4-6 3-6q4 0 4-4 M7 11h.4m2-4h.4m4 0h.4m2 3h.4'
};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[k=='f'?'h':k]+'"/></svg>';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const btn=(txt,cmd,css='',title='',disabled=false)=>'<button class="'+css+'" data-do="'+cmd+'" '+(title?'title="'+esc(title)+'" aria-label="'+esc(title)+'" ':'')+(disabled?'disabled':'')+'>'+txt+'</button>';
const ico=k=>'<div class="ico">'+icon(k)+'</div>';
let mode='bench',dialog='',lead=0,plugged=false,bends=[],sleeve=5,route='rear',store=0,tab='g',source='shelf',filter='',compatible=false,limit=28,pcTab='garage',timer,ctx,benchSig='';
let paletteOpen=false;
const activeLead=()=>leads(S.m)[lead];
function sound(n=530,duration=.065){
 if(!S.audio)return;
 try{ctx??=new AudioContext();let o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=n;o.connect(g).connect(ctx.destination);g.gain.value=.055;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+duration);o.start();o.stop(ctx.currentTime+duration)}catch{}
}
function notify(msg,ms=2900){let el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('show'),ms)}
function popup(title,content,key='',narrow=false){
 dialog=key||'modal';clearKeys();$('#shade').hidden=false;
 const modal=$('#modal');modal.className=narrow?'narrow':'';
 modal.innerHTML='<div class="between"><h2>'+title+'</h2>'+btn(icon('x'),'close','plain','Close')+'</div>'+content;
 modal.scrollTop=0
}
function close(){dialog='';$('#shade').hidden=true;$('#modal').innerHTML='';dirty=true;clearKeys();nav()}
function statsBar(){
 $('#stats').innerHTML=[['wallet','Balance',money(S.cash)],['bolt','Income',rate(income())],['rebirth','Rebirths',S.rebirth]].map(([i,a,b])=>'<div class="row">'+icon(i)+'<div><div class="tiny">'+a+'</div><div class="amount">'+b+'</div></div></div>').join('');
 $('#audio').innerHTML=icon(S.audio?'audio':'mute');$('#help').innerHTML=icon('help')
}
function nav(){
 $('nav').innerHTML=[['bench','Workbench'],['walk','Walk'],['parts','Parts'],['pcs','My PCs'],['stands','Stands'],['up','Upgrades']].map(([i,a])=>btn(icon(i)+a+(i=='pcs'&&S.listings.some(l=>l.offer)?'<i class="dot"></i>':''),i,(dialog||mode)==i||(!dialog&&mode=='wire'&&i=='bench')?'on':'')).join('')
}
const tutorial=(step,txt)=>S.guided?'':'<div class="guide"><div class="between"><b class="tiny hi">Tutorial · '+step+' / 3</b>'+btn('Skip','skip','plain')+'</div>'+txt+'</div>';
function slot(k,s,t,on,cmd,active=false){
 return btn(ico(k)+'<div class="grow"><small>'+esc(s)+'</small><strong>'+esc(t)+'</strong></div>'+icon(on?'check':'plus'),cmd,'slot'+(active?' active':''),s+' — '+t)
}
function draw(){
 statsBar();nav();save();$('#app').className=mode;
 let m=S.m,ls=leads(m),num=ls.filter(l=>m.wires[l.id]).length;
 if(mode=='walk'){showWorld();resize();return}
 let sig=JSON.stringify(m)+wireView();
 if(benchSig!=sig){buildModel();benchSig=sig}
 let has=count(m),complete=has==8,wired=canBoot(m),panel=$('#panel'),stage=$('#stage');
 if(!wireView()){
 let missing=keys.find(k=>!m.parts[k]),next=m.fault?'diagnose':!complete?'slot '+missing:wired?'boot':'wire';
 let action=m.fault?'Diagnose PC':!complete?'Install '+names[missing].toLowerCase():wired?'Boot & test':'Wire cables';
 panel.innerHTML='<div class="between"><h1>Workbench</h1><span class="tag">'+has+' / 8 fitted</span></div>'+
 '<div class="list">'+keys.map(k=>slot(k,names[k],m.parts[k]?label(m.parts[k]):'Choose a part',!!m.parts[k],'slot '+k)).join('')+'</div>'+
 (m.fault?'<div class="guide danger">Fault detected · Run diagnostics to recover this PC.</div>':!complete?tutorial(1,'Select an empty slot to fit a part. You can also order one in Parts.'):wired?tutorial(2,'All cables connected. Boot the PC to see its performance and resale value.'):tutorial(1,'Your first PC has all eight parts. Select <b>Wire cables</b> to connect them.'))+
 (needsParts()?btn('Collect donated parts','donation','primary full'):btn(icon(wired?'play':'plug')+action+icon('arrow'),next,'primary full'));
 stage.innerHTML='<div class="rigtitle"><div class="tiny">Current build</div><div class="row"><h2>'+esc(m.name)+'</h2>'+btn(icon('edit'),'rename','plain','Rename PC')+'</div></div>'+
 '<div class="stageTools">'+[['plus','in','Zoom in'],['minus','out','Zoom out'],['fit','reset','Reset view'],['palette','color','RGB lighting'],['bag','extra','Extras & teardown']].map(([i,cmd,t])=>btn(icon(i),cmd,'plain',t)).join('')+'</div>'+
 (paletteOpen?swatches(m.rgb,'rgb','float'):'')+
 '<div class="row hint">'+icon('orbit')+' Drag to rotate <span class="separator"></span> Scroll to zoom</div>'
 }else{
 let l=ls[lead];
 panel.innerHTML='<div class="between"><div class="row">'+btn('‹','bench','plain','Back to bench')+'<h1>Wiring</h1></div><span class="tag">'+num+' / '+ls.length+'</span></div>'+
 '<div class="list">'+ls.map((v,i)=>slot('plug',v.a+' → '+v.b,v.name,!!m.wires[v.id],'lead '+i,lead==i)).join('')+'</div>'+
 (wired?'<div class="guide">Cable management score <b>'+stats(m).clean+'%</b> · Ready to power on</div>':tutorial(2,'Tap the glowing source, then its destination. The next cable loads automatically. Use Custom to place bends yourself.'))+
 '<div class="between"><span class="tiny">Sleeve</span>'+swatches(sleeve,'sleeve')+'</div><div class="tabs">'+btn('Behind tray','route rear',route=='rear'?'on':'')+btn('Custom','route front',route=='front'?'on':'')+'</div>'+
 (m.wires[l.id]?'<div class="row">'+btn('Unplug','unplug','grow')+(wired?btn(icon('play')+'Boot & test','boot','primary grow'):btn('Next','wire','primary grow'))+'</div>':btn(plugged?'Undo last point':'Back to bench',plugged?'undo':'bench','wide'));
 stage.innerHTML='<svg id="leadline"></svg><div id="pins"></div><div id="wireHint"></div>';
 panel.querySelector('.active')?.scrollIntoView({block:'nearest'})
 }
 resize()
}
function swatches(selected,cmd,extra=''){
 return '<div class="swatches '+extra+'">'+palette.map((v,i)=>'<button title="'+['Violet','Ice','Rose','Amber','Mint','Pearl'][i]+'" class="swatch '+(selected==i?'on':'')+'" data-do="'+cmd+' '+i+'" style="--swatch:'+v+'"></button>').join('')+'</div>'
}
function pickLead(i){lead=i;plugged=false;bends=[];draw()}
function wire(){
 mode='wire';let i=leads(S.m).findIndex(l=>!S.m.wires[l.id]);pickLead(Math.max(0,i))
}
function placePins(){
 const l=activeLead(),done=S.m.wires[l.id];
 if(!$('#pins'))return;
 let coords=[project(l.start),project(l.end)];
 if(Math.abs(coords[0][1]-coords[1][1])<37&&Math.abs(coords[0][0]-coords[1][0])<150){
 coords[0][1]-=19;coords[1][1]+=19
 }
 $('#pins').innerHTML=done?'':coords.map(([x,y],i)=>{
 x=clamp(x,53,pane().clientWidth-53);y=clamp(y,18,pane().clientHeight-34);return '<button class="pin '+(i==+plugged?'lit':'')+'" data-do="pin '+i+'" style="left:'+x+'px;top:'+y+'px">'+(i?'2 · '+l.b:'1 · '+l.a)+'</button>'
 }).join('');
 $('#wireHint').textContent=done?l.name+' connected':!plugged?'1  ·  Select '+l.a:route=='front'?'Place up to 6 bends, then select '+l.b:'2  ·  Connect to '+l.b;
 previewLead()
}
function mouseLocal(e){let r=pane().getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function addBend(e){
 if(!plugged||route!='front'||bends.length>=6)return;
 let [x,y]=mouseLocal(e),a=project([0,0]),b=project([1,1]);
 let u=(x-a[0])/(b[0]-a[0]),v=(y-a[1])/(b[1]-a[1]);
 if(Math.abs(u)>1.84||Math.abs(v)>1.82)return;
 if(bends.length&&Math.hypot(u-bends.at(-1)[0],v-bends.at(-1)[1])<.05)return;
 bends.push([u,v]);sound(340);previewLead()
}
function previewLead(e){
 let z=$('#leadline');if(!z)return;z.innerHTML='';
 if(!plugged)return;
 let l=activeLead(),points=[l.start,...bends].map(project);
 if(e)points.push(mouseLocal(e));else points.push(project(l.end));
 z.innerHTML='<polyline points="'+points.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+palette[sleeve]+'" stroke-width="4" stroke-dasharray="7 5" stroke-linejoin="round"/>'+points.slice(1,-1).map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="white"/>').join('')
}
function connect(end){
 if(!end){plugged=true;draw();return}
 if(!plugged)return notify('Select the glowing source first.');
 S.m.wires[activeLead().id]={mode:route,color:sleeve,points:bends};sound(900,.13);
 if(canBoot(S.m)){pickLead(lead);notify('Wiring complete. Ready for a test boot.')}else wire()
}
function main(){mode='bench';paletteOpen=false;close();draw()}
function credits(){
 popup('Workshop guide','<div class="stack"><p><b class="hi">Build</b> · Tap a component to change it. Use the bag by the PC to add fans, paste or take the PC apart. Install all eight core parts before wiring.</p>'+
 '<p><b class="hi">Connect</b> · Tap source then destination for each cable. Behind tray hides the run. Custom lets you tap bends inside the case. Two or more bends earn a routing bonus. Replacing core parts requires rewiring.</p>'+
 '<p><b class="hi">Trade</b> · Boot your PC. Place it on a stand or list it and check My PCs for buyers. Buy used machines, repair faults, or recover their working components. Upgrade advertising for more visitors.</p>'+
 '<p><b class="hi">Explore</b> · Walk with WASD or the touch pad. Drag or use arrows to look. Press E near a shelf. Parts also opens the store directly. Stock refreshes every five minutes. Special orders cost extra. Rebirth unlocks Vertex.</p>'+
 '<p><b class="hi">Simulation</b> · Prices, performance, connectors and some dimensions, power and fit limits are game estimates. Adapters and mounting kits are assumed. Models represent families of cases. Check manufacturer specs for real builds.</p>'+
 '<p>Autosaves in this browser. Stands pay for up to 24 hours away. '+Object.keys(byID).length.toLocaleString()+' entries including variants. <a href="licenses.txt" target="_blank">Catalog & credits ↗</a></p></div>'+
 '<div class="tabs">'+['Low','Balanced','High'].map((q,i)=>btn(q,'quality '+i,S.quality==i?'on':'')).join('')+btn(icon(S.audio?'audio':'mute'),'sound','plain','Sound')+'</div>'+btn('Replay tutorial','replay','primary wide'),'help',true)
}

function slotMenu(k){
 tab=k;let current=S.m.parts[k],part=byID[current];
 let owned=Object.keys(S.bag).filter(i=>i[0]==k);
 popup(names[k],(current?'<div class="card stack"><b>'+esc(label(current))+'</b><p>'+esc(details(part))+'</p>'+btn('Remove to inventory','remove '+k)+'</div>':'')+
 '<div class="between"><b>Your inventory</b>'+btn('Shop parts '+icon('arrow'),'shop '+k,'primary')+'</div><div class="scroll">'+(owned.length?owned.map(id=>partRow(id,'bag')).join(''):'<p>No spares. Order a part to install it here.</p>')+'</div>'+
 '<p>Removing or replacing a core part disconnects the cables. Working parts return to inventory.</p>','slot',true)
}
function extra(){
 popup('Customize & recover','<div class="stack">'+['f','t'].map(k=>slot(k,names[k],S.m.parts[k]?label(S.m.parts[k]):k=='f'?'Optional · +5% score':'Optional · +2.5% score',!!S.m.parts[k],'slot '+k)).join('')+'</div>'+
 btn('View inventory','bag')+btn('Recover all working parts','strip','danger','',!Object.keys(S.m.parts).length),'extras',true)
}
function swap(id,k=id[0]){
 if(id&&(!S.bag[id]||fit(id)))return notify(fit(id)||'No stock');
 let m=S.m,old=m.parts[k];
 if(m.fault===k){delete m.fault;delete m.scanned}
 else if(old)add(old);
 if(id){m.parts[k]=id;add(id,-1)}else delete m.parts[k];
 if(keys.includes(k))m.wires={};
 main();notify(id?names[k]+' installed':'Slot cleared')
}
function blank(){return {name:'Custom '+String(++S.serial).padStart(2,'0'),rgb:0,wires:{},parts:{}}}
function partRow(id,where,entry){
 const x=byID[id],k=id[0],err=fit(id),lock=!store&&x[3]>3;
 const price=entry?.price??Math.ceil(x[2]*1.33);
 const badge='<span class="tiny" style="color:'+colors[x[3]]+'">'+tiers[x[3]]+'</span>';
 const action=where=='bag'?
 btn('Fit','fit '+id,'primary',err,!!err||!!S.m.fault)+btn('Sell '+money(round(x[2]*.64)),'sellpart '+id):
 lock?btn('Rebirth 1','up'):btn((entry?.qty===0?'Sold out':money(price)),'buy '+id,'primary','Buy for inventory',entry?.qty===0);
 return '<div class="item">'+ico(k)+'<div class="grow">'+badge+' <small>'+(where=='bag'?' · Owned ×'+S.bag[id]:entry?' · '+entry.qty+' left':' · Special order')+'</small><br><b>'+esc(label(id))+'</b><p>'+esc(details(x))+'</p>'+(err?'<p class="danger">'+esc(err)+'</p>':'')+'</div><div class="btns">'+action+'</div></div>'
}
function shop(k=tab,src='shelf'){
 tab=k;source=src;limit=28;filter='';
 if(!S.rebirth)store=0;
 let bag=source=='bag';
 popup(bag?'Parts inventory':(store?'Vertex · Pro Supply':'Byte Supply'),
 '<div class="between flex"><div class="tabs">'+[['shelf','In stock'],['catalog','Catalog'],['bag','Inventory']].map(([id,t])=>btn(t,'src '+id,id==source?'on':'')).join('')+'</div>'+
 (bag?'':btn(store?'Visit Byte Supply':S.rebirth?'Visit Vertex':'Vertex · Rebirth 1','store'))+'</div>'+
 '<div class="tabs">'+(bag?btn('All','cat all',tab=='all'?'on':''):'')+all.map(a=>btn(names[a],'cat '+a,a==tab?'on':'')).join('')+'</div>'+
 '<div class="row"><input id="search" class="grow" type="search" placeholder="Search models or specs…" aria-label="Search parts">'+btn('Fits PC','compatible',compatible?'primary':'')+'</div>'+
 '<div class="between"><small id="matches"></small><span class="tag" id="shopclock"></span></div>'+
 '<div id="rows" class="scroll"></div>'+
 '<div class="between"><p>'+(bag?'Sell spares or install parts at the bench.':source=='catalog'?'Special orders cost 33% extra. Legendary & Mythic require Vertex.':'Stock changes every 5 min. Luck improves the rotating deals.')+'</p>'+btn('My PCs','pcs')+'</div>','parts');
 $('#search').oninput=e=>{filter=e.target.value.trim().toLowerCase();limit=28;renderStock()};
 renderStock();clock()
}
function renderStock(){
 let bag=source=='bag',shelf=source=='shelf',entries=bag?Object.keys(S.bag).filter(id=>tab=='all'||tab==id[0]).map(id=>({id})):shelf?S.stock[store][tab]:catalog[tab].map(x=>({id:x[0]}));
 if(filter){
 let words=filter.split(/\s+/);
 entries=entries.filter(({id})=>{const line=(label(id)+' '+details(byID[id])+' '+tiers[byID[id][3]]).toLowerCase();return words.every(w=>line.includes(w))})
 }
 if(compatible)entries=entries.filter(e=>!fit(e.id));
 $('#matches').textContent=entries.length.toLocaleString()+' results · '+money(S.cash);
 $('#rows').innerHTML=entries.slice(0,limit).map(e=>partRow(e.id,source,shelf?e:null)).join('')+(entries.length>limit?btn('Show more','more','wide'):'')+(!entries.length?'<p>No matching parts. Try the catalog or change filters.</p>':'');
 $('#rows').scrollTop=0
}
function buy(id){
 const x=byID[id],shelf=source=='shelf',entry=shelf?S.stock[store][tab].find(e=>e.id==id):null;
 if(shelf&&!entry?.qty||x[3]>3&&(!store||!S.rebirth))return;
 if(!charge(entry?.price??Math.ceil(x[2]*1.33)))return;
 if(entry)entry.qty--;add(id);
 statsBar();save();sound(730,.15);
 let err=fit(id);
 popup('Added to inventory','<div class="card"><h3>'+esc(label(id))+'</h3><p>'+esc(details(x))+'</p></div>'+
 (err?'<p class="danger">'+esc(err)+'</p>':'')+
 btn('Install now','fit '+id,'primary','',!!err||!!S.m.fault)+btn('Continue shopping','continue'),'bought',true)
}
function listPC(m){
 if(!canBoot(m))return;
 S.listings.push({pc:m,next:waitOffer()});S.m=blank();S.guided=true;main();pcTab='sales';garage()
}
function boot(){
 if(!canBoot(S.m))return notify('Complete the build and wiring first');
 const m=S.m,s=stats(m);
 popup('Power-on self-test','<div class="test stack"><p id="post">Checking memory…</p><div class="bar"><div></div></div></div>','boot',true);
 sound(395,.35);
 setTimeout(()=>{if($('#post'))$('#post').textContent='Testing graphics and cooling…'},830);
 setTimeout(()=>{
 if(dialog!='boot'||m!==S.m)return;
 sound(880,.35);
 popup(esc(m.name)+' · Test passed','<div class="grid"><div class="card"><span class="tiny">Performance</span><div class="num">'+s.score.toLocaleString()+'</div><p>'+need(m)+' W budget</p></div><div class="card"><span class="tiny">Resale value</span><div class="num hi">'+money(s.value)+'</div><p>'+s.clean+'% routing bonus score</p></div></div>'+
 tutorial(3,'List this PC and accept a buyer in <b>My PCs</b>, or put it on a stand for ongoing income. Use Walk to find the parts store for your next build.')+
 btn('Place on a stand · '+rate(s.base),'placeboot','primary', '',!S.levels.some((l,i)=>l&&!S.stands[i]))+btn('List for sale','list')+btn('Store in My PCs','keep'),'result',true)
 },1950)
}
const shortPC=m=>'<b>'+esc(m.name)+'</b><p>'+esc([byID[m.parts.u]?.[1],byID[m.parts.g]?.[4],m.parts.r?byID[m.parts.r][5]*byID[m.parts.r][6]+' GB':null].filter(Boolean).join(' · ')||'Parts only')+'</p>';
function garage(){
 const choices=[['garage','Stored ('+S.pcs.length+')'],['used','Recovery'],['new','Prebuilt PCs'],['sales','Listings ('+S.listings.length+')']];
 let body='';
 if(pcTab=='garage'){
 body='<div class="card between"><div class="grow">'+shortPC(S.m)+'<small>On workbench · '+count(S.m)+'/8 parts</small></div>'+btn('Open','bench')+'</div>';
 body+=S.pcs.map((m,i)=>'<div class="item"><div class="grow">'+shortPC(m)+'<p>'+(m.fault?'Faulty · Diagnose at bench':canBoot(m)?rate(stats(m).base)+' on a stand':'Build in progress')+'</p></div><div class="btns">'+btn(m.fault?'Recover':'Load','load '+i,'primary')+(canBoot(m)?btn('Place','choose '+i):'')+'</div></div>').join('')||'<p style="margin-top:16px">No stored PCs yet. Buy a prebuilt or restore a damaged PC. Loading another PC stores your current build.</p>';
 }else if(pcTab=='sales'){
 body='<p>Advertising brings buyers faster. Offers wait for your decision.</p>'+S.listings.map((l,i)=>'<div class="item"><div class="grow">'+shortPC(l.pc)+'<p>Estimate '+money(stats(l.pc).value)+'</p>'+(l.offer?'<b class="hi">'+l.buyer+' offers '+money(l.offer)+'</b>':'<small data-next="'+l.next+'"></small>')+'</div><div class="btns">'+(l.offer?btn('Accept','accept '+i,'primary')+btn('Pass','pass '+i):'')+btn('Unlist','unlist '+i)+'</div></div>').join('')+(!S.listings.length?'<div class="card">Boot a completed PC to list it.</div>':'')
 }else{
 const used=pcTab=='used';
 body='<p>'+(used?'Take in a damaged PC and diagnose it at your bench. Fresh arrivals every five minutes.':'Prewired and ready to earn on a stand. Load at your bench to customize.')+'</p>';
 body+=(used?S.used:kits.map((a,i)=>({i,price:round(total(kit(i))*1.2)}))).map(({i,price,sold})=>{
 let m=kit(i,true),locked=i>=3&&!S.rebirth;
 return '<div class="item">'+ico('c')+'<div class="grow">'+shortPC(m)+'<p>'+(used?'Fault unknown':'Base income '+rate(stats(m).base))+'</p></div>'+btn(locked?'Rebirth 1':sold?'Sold':money(price),locked?'up':'buypc '+i,locked?'':'primary','',sold)+'</div>'
 }).join('')
 }
 popup('My PCs','<div class="tabs">'+choices.map(([a,b])=>btn(b,'pctab '+a,pcTab==a?'on':'')).join('')+'</div><div class="scroll">'+body+'</div><div class="between"><span class="hi">'+money(S.cash)+'</span>'+btn('Stands '+icon('arrow'),'stands')+'</div>','pcs');clock()
}
function loadPC(i){
 const m=S.pcs.splice(i,1)[0];if(Object.keys(S.m.parts).length)S.pcs.push(S.m);
 S.m=m;main();if(m.fault)diagnose()
}
function diagnose(){
 const m=S.m;if(!m.fault)return;
 let k=m.fault,fee=round(byID[m.parts[k]][2]*.29+18);
 const info={h:'Cooler failure · Restore thermal contact',p:'Power fault · Replace supply module',r:'Memory error · Reseat and restore DIMMs',g:'Graphics fault · Refurbish graphics card',d:'Drive error · Restore storage'};
 popup('Recovery bench','<div class="card stack">'+shortPC(m)+'<b class="danger">'+(m.scanned?info[k]:'No POST · Fault unknown')+'</b></div>'+
 (m.scanned?btn('Repair & replenish · '+money(fee),'repair','primary')+btn('Discard faulty part','remove '+k):btn('Run diagnostics','scan','primary'))+btn('Salvage working parts','strip'),'recovery',true)
}
function stands(which=''){
 const picking=which!=='',m=which==='bench'?S.m:S.pcs[+which];
 let body=S.stands.map((pc,i)=>{
 let l=S.levels[i],price=cost('stand',i);
 return '<div class="card stack"><div class="between"><b>Stand 0'+(i+1)+'</b><span class="tag">'+(l?'Level '+l:'Locked')+'</span></div>'+
 (pc?'<div>'+shortPC(pc)+'</div><b class="hi">'+rate(earning(i))+'</b>':'<p>'+(l?'Available · ×'+(1+(l-1)*.4).toFixed(1)+' income':'Expand your showroom')+'</p>')+
 '<div class="flex">'+(pc?btn('Remove','pull '+i):l?btn(picking?'Place '+esc(m.name):'Add PC','put '+i+' '+which,'primary'):'')+
 (l<8?btn((l?'Upgrade':'Unlock')+' '+money(price),'level '+i+' '+which):'')+'</div></div>'
 }).join('');
 popup(picking?'Choose a stand':'Display stands','<div class="between"><p>Each upgrade adds 40% of base income. Earn for up to 24 hours offline.</p><b class="hi">'+rate(income())+'</b></div><div class="scroll"><div class="grid">'+body+'</div></div>','stands')
}
function choosePC(i){
 const options=[...S.pcs.map((m,j)=>[m,j]),[S.m,'bench']].filter(([m])=>canBoot(m));
 popup('Stand 0'+(i+1),'<div class="scroll">'+options.map(([m,j])=>'<div class="item"><div class="grow">'+shortPC(m)+'</div>'+btn(rate(stats(m).base)+' · Place','put '+i+' '+j,'primary')+'</div>').join('')+(!options.length?'<p>Wire a PC or buy a prebuilt first.</p>':'')+'</div>'+btn('Browse prebuilt PCs','pctab new'),'stands',true)
}
function upgrades(){
 popup('Shop upgrades','<div class="stack">'+[['luck','Luck','More high-rarity parts on the next restock.'],['ads','Advertising','More customers per minute and better offers.']].map(([k,title,txt])=>'<div class="card stack"><div class="between"><h3>'+title+'</h3><span class="tag">Level '+S[k]+' / 10</span></div><p>'+txt+'</p><div class="bar"><div style="width:'+S[k]*10+'%"></div></div>'+btn(S[k]==10?'Max level':'Upgrade · '+money(cost(k)),'level '+k,'','',S[k]==10)+'</div>').join('')+
 '<div class="card stack"><h3>Rebirth '+(S.rebirth+1)+'</h3><p>'+(S.rebirth?'':'Unlock Vertex, Legendary & Mythic parts and premium PCs. ')+'Gain a permanent +25% base income and $550 more starting cash per rebirth.</p>'+btn('Rebirth · '+money(prestigeCost()),'rebirth','primary','',S.cash<prestigeCost())+'</div></div>','up',true)
}

function act(cmd){
 const [op,a,b]=cmd.split(' '),i=Number(a),m=S.m;
 tick();sound();
 switch(op){
 case 'walk':mode='walk';close();draw();break;
 case 'bench':main();break;
 case 'close':close();break;
 case 'skip':S.guided=true;draw();if(dialog=='result')close();break;
 case 'replay':S.guided=false;main();break;
 case 'sound':S.audio=!S.audio;statsBar();credits();break;
 case 'quality':S.quality=i;resize();credits();break;
 case 'rename':popup('Name your PC','<input id="pcname" maxlength="22" value="'+esc(m.name)+'">'+btn('Save name','renamed','primary'),'name',true);$('#pcname').select();break;
 case 'renamed':m.name=$('#pcname').value.trim()||m.name;main();break;
 case 'in':case 'out':zoom=clamp(zoom+(op=='in'?.16:-.16),.68,1.85);dirty=true;break;
 case 'reset':yaw=.46;tilt=.255;zoom=1;dirty=true;break;
 case 'rgb':m.rgb=i;draw();break;
 case 'color':paletteOpen=!paletteOpen;draw();break;
 case 'donation':if(needsParts()){for(let id of kits[0][1].split(' '))add(id);main();notify('A local office donated enough spares for a PC.')}break;
 case 'slot':if(m.fault)diagnose();else slotMenu(a);break;
 case 'extra':extra();break;
 case 'remove':swap('',a);break;
 case 'fit':swap(a);break;
 case 'strip':popup('Strip this PC?','<p>Working parts go back to inventory. The current wiring and any damaged part will be lost.</p>'+btn('Recover parts','stripnow','primary')+btn('Cancel','close'),'confirm',true);break;
 case 'stripnow':for(let k in m.parts)if(k!=m.fault)add(m.parts[k]);S.m=blank();main();notify('Working parts recovered');break;
 case 'wire':wire();break;
 case 'lead':pickLead(i);break;
 case 'pin':connect(i);break;
 case 'route':route=a;bends=[];draw();break;
 case 'sleeve':sleeve=i;draw();break;
 case 'undo':if(bends.length)bends.pop();else plugged=false;draw();break;
 case 'unplug':delete m.wires[activeLead().id];pickLead(lead);break;
 case 'boot':boot();break;
 case 'parts':shop(tab=='all'?'g':tab);break;
 case 'bag':shop('all','bag');break;
 case 'shop':shop(a);break;
 case 'src':shop(tab=='all'&&a!='bag'?'g':tab,a);break;
 case 'cat':shop(a,source);break;
 case 'store':if(!S.rebirth)upgrades();else{store=1-store;shop(tab,source)}break;
 case 'continue':shop(tab,source);break;
 case 'compatible':compatible=!compatible;$('[data-do="compatible"]').classList.toggle('primary',compatible);renderStock();break;
 case 'buy':buy(a);break;
 case 'more':{let top=$('#rows').scrollTop;limit+=35;renderStock();$('#rows').scrollTop=top;break}
 case 'sellpart':if(S.bag[a]){S.cash+=round(byID[a][2]*.64);add(a,-1);statsBar();if(dialog=='slot')slotMenu(a[0]);else renderStock()}break;
 case 'pcs':pcTab=S.listings.some(l=>l.offer)?'sales':'garage';garage();break;
 case 'pctab':pcTab=a;garage();break;
 case 'keep':S.pcs.push(m);S.m=blank();S.guided=true;main();notify('PC saved in My PCs');break;
 case 'placeboot':stands('bench');break;
 case 'list':listPC(m);break;
 case 'load':loadPC(i);break;
 case 'buypc':{
 let used=pcTab=='used',row=S.used.find(x=>x.i==i),pc=kit(i,!used);
 if(i>=3&&!S.rebirth||used&&row.sold||!charge(used?row.price:round(total(pc)*1.2)))break;
 if(used){row.sold=true;pc.fault=row.fault}
 S.pcs.push(pc);pcTab='garage';statsBar();garage();notify(used?'Damaged PC received. Select Recover.':'PC ready. Select Place to earn income.');break
 }
 case 'diagnose':diagnose();break;
 case 'scan':m.scanned=true;diagnose();break;
 case 'repair':if(charge(round(byID[m.parts[m.fault]][2]*.29+18))){delete m.fault;delete m.scanned;main();notify('Repair complete. Reconnect cables.')}break;
 case 'accept':case 'pass':case 'unlist':{
 let l=S.listings[i];if(!l)break;
 if(op=='unlist'){S.pcs.push(l.pc);S.listings.splice(i,1)}
 else if(!l.offer)break;
 else if(op=='accept'){S.cash+=l.offer;S.sold++;S.listings.splice(i,1);notify('Sold '+l.pc.name+' for '+money(l.offer));sound(910,.28)}
 else{l.offer=0;l.next=waitOffer()}
 statsBar();garage();break
 }
 case 'stands':stands();break;
 case 'choose':stands(a);break;
 case 'put':{
 if(!b){choosePC(i);break}
 let pc=b=='bench'?m:S.pcs[+b];
 if(!pc||!canBoot(pc)||!S.levels[i]||S.stands[i])break;
 S.stands[i]=pc;
 if(b=='bench'){S.m=blank();S.guided=true;main()}else S.pcs.splice(+b,1);
 if(mode=='walk')showWorld();
 statsBar();stands();notify('Stand active · '+rate(earning(i)));break
 }
 case 'pull':if(S.stands[i]){S.pcs.push(S.stands[i]);S.stands[i]=null;if(mode=='walk')showWorld();statsBar();stands()}break;
 case 'level':{
 if(isNaN(i)){
 if(S[a]>=10||!charge(cost(a)))break;S[a]++;
 if(a=='ads')for(let l of S.listings)l.next=Date.now()+Math.max(0,l.next-Date.now())*.8;
 upgrades()
 }else{
 if(S.levels[i]>=8||!charge(cost('stand',i)))break;
 S.levels[i]++;if(mode=='walk')showWorld();stands(b||'')
 }
 statsBar();break
 }
 case 'up':upgrades();break;
 case 'rebirth':popup('Start a new shop?','<p>Rebirth resets your money, PCs, inventory, listings, stands and shop upgrades. You keep all permanent bonuses and access to Vertex.</p>'+btn('Confirm rebirth','confirmrebirth','primary')+btn('Cancel','up'),'confirm',true);break;
 case 'confirmrebirth':if(S.cash>=prestigeCost()){let old=S;S=fresh(S.rebirth+1);S.audio=old.audio;S.quality=old.quality;S.guided=true;store=1;rotate();player.x=0;player.z=8.65;player.yaw=0;player.pitch=0;main();notify('Rebirth '+S.rebirth+' · Vertex unlocked!')}break;
 case 'interact':interact();break;
 }
 nav();save()
}
function clock(){
 let clock=$('#shopclock'),left=300-Math.floor(Date.now()/1000)%300;
 if(clock)clock.textContent='Restock '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
 for(const el of document.querySelectorAll('[data-next]'))el.textContent='Next visitor in '+Math.max(0,Math.ceil((+el.dataset.next-Date.now())/1000))+'s'
}
document.addEventListener('click',e=>{
 let el=e.target.closest('[data-do]');
 if(el&&!el.disabled)act(el.dataset.do);
 if(e.target==$('#shade'))close()
});
$('#help').onclick=credits;$('#audio').onclick=()=>{S.audio=!S.audio;sound();statsBar();save()};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(dialog)close();else if(mode!='bench')main()}
 if(e.key=='Enter'&&dialog=='name')act('renamed')
});
window.addEventListener('pagehide',()=>{if(S){tick();save()}});
document.addEventListener('visibilitychange',()=>{if(S){let gain=tick();save();if(!document.hidden&&gain>1)notify('Stand income +'+money(gain))}});
setInterval(()=>{
 if(!S||document.hidden)return;
 let before=S.cycle,prev=S.listings.filter(l=>l.offer).length;
 tick();clock();statsBar();save();
 if(S.cycle!=before){
 if(mode=='walk')showWorld();
 if(dialog=='parts'&&source=='shelf')renderStock();
 if(dialog=='pcs'&&pcTab=='used')garage();
 notify('Parts and recovery PCs restocked')
 }
 if(S.listings.filter(l=>l.offer).length>prev){
 nav();if(dialog=='pcs'&&pcTab=='sales')garage();
 notify('New buyer · Check My PCs');sound(810,.14)
 }
},1000)

init().then(()=>$('#loading').hidden=true).catch(e=>{console.error(e);$('#loading p').textContent='Could not start the workshop. Enable WebGL and use an up-to-date browser. '+e.message})
