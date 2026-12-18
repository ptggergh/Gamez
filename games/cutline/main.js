const $=s=>document.getElementById(s), all=s=>[...document.querySelectorAll(s)]
const icons={
 play:'<path fill="currentColor" d="M6 3.5 21 12 6 20.5z"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 sun:'<circle cx="12" cy="12" r="4.6"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.3 4.3l2 2m11.4 11.4 2 2M4.3 19.7l2-2M17.7 6.3l2-2"/>',
 rain:'<path d="M5 15a4.7 4.7 0 0 1 .9-9.3A6.3 6.3 0 0 1 18 8a3.6 3.6 0 0 1 1 7M8 14l-1 3m6-3-2 7m6-7-1 3"/>',
 moon:'<path d="M20.8 14.1A9.2 9.2 0 0 1 9.9 3.2 9.2 9.2 0 1 0 20.8 14Z"/><path d="M17 2v4m-2-2h4m2 4v1m-1-.5h2"/>',
 night:'<path d="M5 17a3.6 3.6 0 0 1 0-7.2 5.2 5.2 0 0 1 10 1 3 3 0 0 1 1 6M9 6a6 6 0 0 1 6-4 6.3 6.3 0 0 0 7 7 7 7 0 0 1-4 4M9 16l-1 3m5-2-1 5"/>',
 traffic:'<path d="M9 7l1.5-4h8L21 7m-9 0h10v6h-2M2 14l2-5h10l2 5v5H2Zm0 0h14M3 19v2m12-2v2M5 16.5h1m6 0h1"/>',
 car:'<path d="M2 12l3-7h14l3 7v7H2Zm0 0h20M3 19v2m18-2v2M5 15h2m10 0h2"/>',
 laptop:'<path d="M4 17V5h16v12m-18 0h20v2H2z"/>',
 key:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.1M8.5 9h.1m3.4 0h.1m3.4 0h.1M19 9h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15h8"/>',
 trophy:'<path d="M6 3h12v5c0 10-12 10-12 0Zm0 2H2c0 5 2 7 5 7m11-7h4c0 5-2 7-5 7m-5 4v5m-5 0h10"/>',
 coin:'<path fill="currentColor" stroke="none" d="m12 0 11 6v12l-11 6-11-6V6z"/><path stroke="#151c07" stroke-width="2.5" d="M15.5 8a5 5 0 1 0 0 8"/>',
 volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 off:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',
 settings:'<path d="M10 2h4l.7 2.6 2.2 1.2 2.4-.7 2.1 3.6-1.9 1.9v2.8l1.9 1.9-2.1 3.6-2.4-.7-2.2 1.2L14 22h-4l-.7-2.6-2.2-1.2-2.4.7-2.1-3.6 1.9-1.9v-2.8L2.6 8.7l2.1-3.6 2.4.7 2.2-1.2Z"/><circle cx="12" cy="12" r="3.3"/>',
 camera:'<path d="M2 7h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13" r="4"/>',
 pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',left:'<path d="M15 4l-8 8 8 8"/>',right:'<path d="M9 4l8 8-8 8"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>'
}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>'
all('[data-icon]').forEach(b=>b.innerHTML=icon(b.dataset.icon))
const fmt=n=>Math.floor(n).toLocaleString('en-US'), cr=n=>fmt(n)+' CR'
const weatherNames=['Sunny','Rain','Night','Night rain'],cameras=['Chase','Hood','Bumper']
const screen=$('modal'), upgrades=[['Engine','More power and a higher speed limit'],['Tires','More cornering grip, especially in rain'],['Brakes','Stronger braking under load'],['Weight reduction','Less mass for faster acceleration']]
let current=pref.chosen,drag=null,angle=.33,noted=0,toastID,lastHud=0,modalType='',elapsed=0
function notify(t){$('toast').innerText=t;$('toast').classList.add('show');clearTimeout(toastID);toastID=setTimeout(()=>$('toast').classList.remove('show'),2000)}
function notice(t,col){$('event').textContent=t;$('event').style.color=col;noted=sim+1.36}
function speed(v){return Math.round(v*(pref.metric?3.6:MPH))}
function units(){return pref.metric?'KM/H':'MPH'}
function distance(z){return (z/(pref.metric?1000:1609.344)).toFixed(2)+(pref.metric?' km':' mi')}
function common(){
 $('pb').innerHTML=icon('trophy')+fmt(pref.best);all('.funds').forEach(b=>b.innerHTML=icon('coin')+cr(pref.money))
 all('.sound').forEach(b=>{b.innerHTML=icon(pref.volume?'volume':'off');b.title=pref.volume?'Mute sound':'Enable sound';b.setAttribute('aria-pressed',pref.volume)})
 all('.eco').forEach(b=>{b.classList.toggle('on',!!pref.eco);b.setAttribute('aria-pressed',!!pref.eco)})
 $('density').selectedIndex=pref.density
 const c=cars[pref.chosen]
 $('year').textContent='Selected car  /  '+c.year;$('currentName').textContent=c.make+' '+c.model;$('class').textContent=c.tier
 $('weather').innerHTML=weatherNames.map((n,i)=>'<button data-weather="'+i+'" class="'+(i==pref.weather?'on':'')+'" aria-pressed="'+(i==pref.weather)+'">'+icon(['sun','rain','moon','night'][i])+n+'</button>').join('')
}
function change(next){
 screen.close();mode=next
 $('home').hidden=mode==='race';$('dash').hidden=mode!=='race'
 if(mode==='race'){
  $('unit').textContent=units();noted=0;lastHud=-1;$('event').style.opacity=0;updateHUD()
 }else{
  const shop=mode!='drive';$('home').classList.toggle('shop',shop);$('bay').hidden=!shop;$('drive').hidden=shop
  all('nav button').forEach(b=>b.classList.toggle('active',b.dataset.tab==mode));common()
  if(shop){current=pref.chosen;$('search').value='';$('filter').selectedIndex=0;$('list').scrollTop=0;angle=.45;refreshShop();$('list').querySelector('.selected')?.scrollIntoView({block:'nearest'})}
 }
 audioTick()
}
function refreshShop(){
 const garage=mode==='garage',list=$('list'),c=cars[current],levels=pref.owned[current],s=stats(c)
 $('bayTitle').innerText=garage?'Garage':'Upgrades';$('filters').hidden=!garage
 if(garage){
 const fil=$('filter').value
 const result=cars.filter(x=>(x.make+' '+x.model+' '+x.year).toLowerCase().includes($('search').value.toLowerCase().trim())&&(fil=='All cars'||fil=='Owned'&&pref.owned[x.id]||fil=='Affordable'&&!pref.owned[x.id]&&x.price<=pref.money||fil=='Class '+x.tier))
 list.innerHTML=result.map(x=>'<button class="row '+(current==x.id?'selected':'')+'" data-id="'+x.id+'"><span class="tier">'+x.tier+'</span><div><small>'+x.year+' '+x.make+'</small><strong>'+x.model+'</strong></div><span class="cost '+(pref.owned[x.id]?'owned':'')+'">'+(pref.chosen==x.id?'Selected':pref.owned[x.id]?'Owned':cr(x.price))+'</span></button>').join('')||'<p class="desc">No matching cars. Try another search or filter.</p>'
 }else{
  list.innerHTML='<p class="desc">Upgrades apply to your selected car.</p>'+upgrades.map(([name,desc],i)=>{
    let n=levels[i],amount=cost(i)
    return '<button class="row" data-up="'+i+'" '+(n>=5||amount>pref.money?'disabled':'')+'><div><strong>'+name+'</strong><small>'+desc+'</small>'+Array.from({length:5},(_,j)=>'<i class="pip '+(j<n?'live':'')+'"></i>').join('')+'</div><span class="cost lime">'+(n==5?'MAX':cr(amount))+'</span></button>'
  }).join('')+'<button data-tab="garage" class="secondary">Change car</button>'
 }
 $('make').innerText=c.year+'  /  '+c.make+'  /  '+c.drive;$('model').textContent=c.model
 $('spec').innerHTML=[[fmt(s.hp),'Power · hp'],[fmt(s.kg),'Mass · kg'],[speed(s.top/MPH),'Max · '+units()],[s.mu.toFixed(2)+' g','Dry grip']].map(([x,n])=>'<div>'+x+'<small>'+n+'</small></div>').join('')
 const act=!garage?'drive':levels?(current==pref.chosen?'drive':'choose'):'buy'
 $('purchase').innerHTML='<button class="primary" data-act="'+act+'" '+(act=='buy'&&pref.money<c.price?'disabled':'')+'>'+({buy:pref.money>=c.price?'Buy & select · '+cr(c.price):cr(c.price-pref.money)+' short',choose:'Select car',drive:'Back to drive'})[act]+'</button>'
}
function cost(i){return [1250,900,750,1100][i]*(1+pref.owned[current][i])}
function showroom(t){
 let q=$('turn').getContext('2d'),c=cars[current]
 q.clearRect(0,0,1000,480)
 const heading=angle+(!drag?.active?Math.sin(t*.00038)*.075:0)
 const cs=Math.cos(heading),sn=Math.sin(heading),elevation=c.h+1.01
 const f=Math.min(2680,3890/c.h,8730/(c.w+Math.abs(sn)*c.l))
 const y=228-(elevation-c.h*.52)*f/12
 // Project the shadow onto the same ground plane as all four wheels.
 q.save()
 for(let j=0;j<9;j++){
  const x=c.w*.49+j*.024,z=c.l*.45+j*.034
  q.beginPath()
  for(const [u,v] of [[-.87,-1],[.87,-1],[1,-.86],[1,.86],[.87,1],[-.87,1],[-1,.86],[-1,-.86]]){
   const k=f/(12+z*v*cs-x*u*sn)
   q.lineTo(500+(x*u*cs+z*v*sn)*k,y+elevation*k)
  }
  q.closePath();q.fillStyle='rgba(0,2,8,'+(.245-.025*j)+')';q.fill()
 }
 q.restore()
 carMesh(q,c,c.color,{x:500,y,dist:12,scale:f,elevation,heading,dark:false,light:.7})
}
const flex=(a,b)=>'<div class="flex"><span>'+a+'</span><b>'+b+'</b></div>'
function modal(type,heading,contents,button='',label=''){
 modalType=type;screen.innerHTML='<h2>'+heading+'</h2>'+(type!='over'?'<button class="square" data-act="close" aria-label="Close">'+icon('close')+'</button>':'')+contents+(button?'<button class="primary" data-act="'+button+'">'+label+'</button>':'')
 if(!screen.open)screen.showModal()
}
function controls(){
 modal('controls','Controls','<p class="desc">Overtake within 1.15 m for a close call. Chain passes within six seconds to build a 16× multiplier. Contact resets your streak. Your impact meter recovers during clean driving. If it hits zero, you lose the run but keep your credits. Only traffic can be wrecked. Rain adds 20% to pass scores.</p>'+[['Accelerate','W / ↑'],['Brake','S / ↓ / Space'],['Steer','A D / ← →'],['Change camera','C'],['Pause / Resume','Esc / P'],['Sound','M']].map(([a,b])=>flex(a,'<kbd>'+b+'</kbd>')).join('')+'<p class="desc">Tap to adjust your line. Hold to move across lanes, then release to straighten. Change steering sensitivity in Settings. Touchscreens have steering buttons and pedals.</p>','close','Got it')
}
function settings(){
 const field=(label,k,names,v)=>flex(label,'<select aria-label="'+label+'" data-pref="'+k+'">'+names.map((n,i)=>'<option '+(i===+v?'selected':'')+'>'+n+'</option>').join('')+'</select>')
 modal('settings','Settings',field('Graphics','eco',['High','Chromebook'],pref.eco)+field('Steering','steering',['Smooth','Balanced','Quick'],pref.steering)+field('Speed','metric',['MPH','KM/H'],pref.metric)+field('Camera','cam',cameras,pref.cam)+field('Impact camera','impactCam',['Off','On'],pref.impactCam)+field('Impact shake','shake',['Off','On'],pref.shake)+field('Audio','volume',['Off','On'],pref.volume)+'<p class="desc">Chromebook mode limits resolution and targets 30 FPS. Progress saves in this browser. Vehicle models and performance are approximations.</p>','close','Done')
}
function pause(){
 if(mode!=='race'||p.hpLeft===0)return
 release();mode='pause';audioTick()
 modal('pause','Paused',flex('Run score',fmt(p.score))+flex('Earned',cr(p.earned))+'<button class="primary" data-act="resume">Resume</button><button class="secondary" data-act="settings">Settings</button><button class="secondary" data-act="controls">Controls</button><button class="secondary" data-act="finish">End run & bank credits</button>')
}
function finish(){
 if(!['race','pause'].includes(mode))return
 release();mode='over';audioTick()
 const record=Math.floor(p.score)>pref.best
 pref.best=Math.max(pref.best,Math.floor(p.score));pref.money+=Math.floor(p.earned);save()
 const lost=p.hpLeft===0
 const reason=lost?'<p class="desc">Impact meter depleted. Your car is ready to race again.</p>':''
 modal('over',lost?'Game over':'Run complete',reason+flex(record?'New personal best':'Score',fmt(p.score))+flex('Distance',distance(p.z))+flex('Top speed',speed(p.high)+' '+units())+flex('Close calls / passes',p.near+' / '+p.passes)+flex('Best multiplier',p.max+'×')+flex('Traffic wrecks',collisions.stats.crashed)+flex('Largest pileup',collisions.stats.chain?collisions.stats.chain+' cars':'—')+flex('Credits banked','<span class="lime">'+cr(p.earned)+'</span>')+'<button class="primary" data-act="start">Run again</button><button class="secondary" data-act="drive">Main menu</button>')
}
function closeModal(){
 if(modalType=='over')return change('drive')
 if(mode=='pause'){
   if(modalType!='pause'){mode='race';pause();return}
   mode='race';clock=performance.now();release()
 }
 screen.close();lastFrame=performance.now();audioTick()
}
function sound(){pref.volume=!pref.volume;if(pref.volume)audioStart();common();audioTick();save()}
function view(){pref.cam=(pref.cam+1)%3;save();notice(cameras[pref.cam]+' camera','#fff')}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled||b.dataset.key)return
 const d=b.dataset
 if(b.classList.contains('sound'))sound()
 else if(d.tab)change(d.tab)
 else if(d.weather!=null){pref.weather=+d.weather;common();save()}
 else if(d.id!=null){current=+d.id;angle=.43;refreshShop()}
 else if(d.up!=null){
  const lv=pref.owned[current],i=+d.up,amount=cost(i)
  if(lv[i]<5&&pref.money>=amount){pref.money-=amount;lv[i]++;save();common();refreshShop();notify(upgrades[i][0]+' · Level '+lv[i]);beep('ok')}
 }else switch(d.act){
 case 'buy':
  if(!pref.owned[current]&&cars[current].price<=pref.money){
   pref.owned[current]=[0,0,0,0];pref.money-=cars[current].price
  }else break
 case 'choose':
  if(pref.owned[current]){pref.chosen=current;save();common();refreshShop();notify(cars[current].model+' selected');beep('ok')}
  break
 case 'drive':change('drive');break
 case 'start':start();break
 case 'settings':settings();break
 case 'controls':controls();break
 case 'eco':pref.eco=!pref.eco;size();common();save();break
 case 'close':case 'resume':closeModal();break
 case 'pause':pause();break
 case 'camera':view();break
 case 'finish':finish();break
 }
})
$('search').oninput=refreshShop;$('filter').onchange=refreshShop
$('density').onchange=e=>{pref.density=e.target.selectedIndex;save();e.target.blur()}
screen.onchange=e=>{
 const k=e.target.dataset.pref;if(!k)return
 pref[k]=k=='cam'||k=='steering'?e.target.selectedIndex:!!e.target.selectedIndex
 if(k=='volume'&&pref.volume)audioStart()
 if(k=='eco')size()
 $('unit').textContent=units();save();common();if(mode=='garage'||mode=='upgrades')refreshShop()
}
screen.oncancel=e=>{e.preventDefault();closeModal()}
$('turn').onpointerdown=e=>{drag={x:e.clientX,angle,active:true};e.target.setPointerCapture(e.pointerId)}
$('turn').onpointermove=e=>{if(drag?.active)angle=drag.angle+(e.clientX-drag.x)*.011}
$('turn').onlostpointercapture=()=>{drag=null}
const drivingKeys={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d',Space:' '}
const keyName=e=>drivingKeys[e.code]||drivingKeys[e.key]||e.key.toLowerCase()
const controlSource=e=>'key:'+(e.code||e.key.toLowerCase())
// Step up to the device event before changing controls. Otherwise a short press
// between paints can disappear, or be applied to a whole slow frame.
function controlEvent(e,id,action,down){
 if(mode!=='race'||down===heldControls.has(id))return
 simulate(e.timeStamp)
 if(mode==='race')setControl(id,action,down)
}
addEventListener('keydown',e=>{
 if(e.target.matches('input,select')&&mode!='race')return
 const k=keyName(e)
 if(screen.open){
  if(k=='p'&&modalType=='pause'&&!e.repeat)closeModal()
  return
 }
 if(k=='m'&&!e.repeat)sound()
 if(mode=='race'){
   const drive=['a','d','w','s',' '].includes(k)
   if(drive||['c','p','escape'].includes(k))e.preventDefault()
   if(!e.repeat&&['escape','p'].includes(k))pause()
   else if(!e.repeat&&k=='c')view()
   else if(drive&&!e.repeat)controlEvent(e,controlSource(e),k,true)
 }else if(k=='escape')change('drive')
 else if(k=='enter'&&mode=='drive'&&!e.target.closest('button')&&!e.repeat)start()
})
addEventListener('keyup',e=>controlEvent(e,controlSource(e),keyName(e),false))
addEventListener('blur',()=>{release();pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden){release();pause()}})
const buttons=all('[data-key]')
function touchState(){for(const b of buttons)b.classList.toggle('down',!!key[b.dataset.key])}
buttons.forEach(b=>{
 b.onpointerdown=e=>{
  e.preventDefault();b.setPointerCapture(e.pointerId)
  controlEvent(e,'touch:'+e.pointerId,b.dataset.key,true);touchState()
 }
 b.onpointermove=e=>{
  const id='touch:'+e.pointerId,previous=heldControls.get(id)
  if(previous!=='a'&&previous!=='d')return
  const next=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-key]')?.dataset.key
  if(next===previous||next!=='a'&&next!=='d')return
  controlEvent(e,id,previous,false);controlEvent(e,id,next,true);touchState()
 }
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>{
  controlEvent(e,'touch:'+e.pointerId,b.dataset.key,false);touchState()
 }
 b.oncontextmenu=e=>e.preventDefault()
})
$('rpm').innerHTML='<i></i>'.repeat(18)
const rpm=all('#rpm i')
function updateHUD(){
 $('score').textContent=fmt(p.score);$('combo').textContent=p.combo+'×';$('timer').style.transform='scaleX('+p.time/6+')'
 $('speed').textContent=speed(p.v);$('gear').textContent=car.electric?'D':p.g
 $('distance').textContent=distance(p.z)
 $('bank').innerHTML=icon('coin')+cr(p.earned)
 $('life').style.transform='scaleX('+p.hpLeft/100+')';$('life').style.background=p.hpLeft<35?'#ff5946':''
 $('event').style.top=pref.impactCam&&collisions.camera?'27%':''
 if(p.hpLeft===0){
  $('event').textContent='Impact meter empty'
  $('event').style.color='#ff826a'
  $('event').style.opacity=1
 }else $('event').style.opacity=clamp((noted-sim)*3)
 $('hint').textContent='W Accelerate    ·    A D Steer    ·    S Brake    ·    C Camera'
 $('hint').style.opacity=(pref.impactCam&&collisions.camera?0:clamp((4-sim)*1.4))
 rpm.forEach((el,i)=>el.classList.toggle('lit',i<p.rev*18))
}
let lastFrame=0,accum=0
function frame(t){
 requestAnimationFrame(frame)
 if(mode==='race'){
   if(pref.eco&&t-lastFrame<31.5)return
   simulate()
   paintWorld()
   if(t-lastHud>45){updateHUD();lastHud=t}
 }else if(['garage','upgrades'].includes(mode)&&!screen.open&&t-lastFrame>30){showroom(t)}
 else if(mode==='garage'||mode==='upgrades')return
 else accum=0
 lastFrame=t
}
addEventListener('resize',size);size();change('drive');requestAnimationFrame(frame)
let clock=performance.now()
function simulate(at){
 const time=performance.now()
 const now=at==null?time:clamp(at,clock,time),delta=Math.min(.8,(now-clock)/1000)
 clock=now
 if(mode!='race'){accum=0;return}
 accum+=delta
 while(accum>=.01-1e-9&&mode=='race'){step(.01);accum-=.01}
 audioTick()
}
setInterval(()=>{if(mode=='race')simulate()},12)

