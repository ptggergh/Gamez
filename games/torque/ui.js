const $=id=>document.getElementById(id),ui=$('ui'),overlay=$('overlay')
let profile=account[account.mode]
for(const [k,v] of Object.entries({low:/CrOS/.test(navigator.userAgent)||navigator.hardwareConcurrency<=4,volume:true,auto:false,distance:402.336}))profile[k]??=v
let lastNotice,modal='',cat='Airflow',partId='turbo',run=null,held={},filter='',lastKey='',lookupRival=false
const best=(c=current(),d=profile.distance)=>profile.records[c.id+'-'+d]
const fmt=(n,d=3)=>n?n.toFixed(d):'—'
const layout=c=>c.layout.replace('F','Flat-').replace('I','Inline-')
const cp=(v,n=2)=>String(v).padStart(n,'0')
const mods=t=>Object.keys(parts).filter(k=>t[k]!==0).length
const palette=['#1252ed','#262932','#e5e9ea','#da1e23','#f7651f','#ffc832','#28a791','#7631ec','#e64996']
function save(){try{localStorage.setItem(SAVE,JSON.stringify(account))}catch{notify('Browser storage unavailable. Progress lasts this session.')}}
function notify(s){
 $('toast').textContent=s;$('toast').className='show'
 clearTimeout(lastNotice);lastNotice=setTimeout(()=>$('toast').className='',2350)
}
const drawings={
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',next:'M4 5l7 7-7 7m9-14 7 7-7 7',close:'M5 5l14 14M19 5L5 19',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 4q7 8 0 16',mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
 settings:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z',
 engine:'M3 9h4V6h10v3h2v7h-2v2H8l-3-3H3zM10 3h5M12 3v3M1 10v5m0-3h2m16 0h3m0-3v7',
 weight:'M4 20l2-12h12l2 12H4zM9 5a3 3 0 1 1 6 0 3 3 0 1 1-6 0',
 time:'M12 5a8 8 0 1 0 .01 0M10 2h4m-2 0v3m0 8 4-4M18 7l2-2',
 wrench:'M14 4a5 5 0 0 0-2 6L3 19l2 2 9-9a5 5 0 0 0 6-6l-4 4-3-3 4-4z',
 check:'M4 12l5 5L20 6',flag:'M4 22V3m0 1q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
 rotate:'M9 8l4-4-4-3m3 3C-1 4-2 16 9 17m6-4-4 4 4 4m-3-4c13 0 14-12 3-13',
 car:'M3 17V9l3-5h12l3 5v8H3zM3 9h18M6 13h2m8 0h2M5 17v3m14-3v3',
 track:'M4 20l5-16m6 0 5 16M12 4v3m0 3v4m0 3v4',cam:'M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 pause:'M8 5v14M16 5v14',expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',paint:'M12 2Q9 7 6 10a7 7 0 1 0 12 0zM8 14q0 4 4 4'
}
const icon=(n,size=20)=>`<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="${drawings[n]}"/></svg>`
const btn=(a,s,c='',title='')=>`<button data-a="${a}" class="${c}" ${title?'aria-label="'+title+'" title="'+title+'"':''}>${s}</button>`
const ib=(a,i,title,cls='ib')=>btn(a,icon(i),cls,title)
function header(){
 return `<header><button class="logo" data-a="garage" aria-label="Torque garage"><i></i>TORQUE</button>
 <nav>${[['garage','Garage'],['cars','Cars'],['workshop','Workshop'],...(free()?[]:[['inventory','Inventory']]),['times','Time slips']].map(([k,n])=>btn(k,n,(modal||mode)===k?'active':'')).join('')}</nav>
 <div class="tools">${btn('wallet',free()?'Free Play':money(profile.cash),'cash','Career cash and Free Play')+ib('sound',profile.volume?'sound':'mute','Toggle sound')+ib('settings','settings','Settings')}</div></header>`
}
function stat(id,n,v,u=''){
 return `<div class="stat">${icon(id,22)}<div><small>${n}</small><b>${v}</b> <em>${u}</em></div></div>`
}
function garageUI(){
 const c=current(),t=setup(),s=spec(c,t),l=c.model.length
 const bestTime=best()?.time, motor=s.c
 ui.innerHTML=header()+`<section class="identity">
 <div class="make"><i></i>${c.make}<span>${c.year}</span></div>
 <h1 class="${l>16?'tiny':l>10?'long':l>6?'mid':''}">${c.model}</h1>
 <div class="motorline">${motor.litres}L ${layout(motor)} <span>/</span> ${t.turbo?partName('turbo',t.turbo):feedName[motor.feed]} <span>/</span> ${c.drive}</div>
 ${!ownsCar()?'<div class="showcase">Dealership preview</div>':t.swap?'<div class="showcase">'+motor.code+' SWAP</div>':''}
 </section>
 <section class="stats">${stat('engine','Power',s.hp.toLocaleString('en-US'),'HP')+stat('weight','Weight',s.kg.toLocaleString('en-US'),'KG')+stat('time',distName(profile.distance)+' best',fmt(bestTime),bestTime?'S':'')}</section>
 <div class="views">${ownsCar()?repairButton(t):''}${['car','bay','engine'].map((v,i)=>btn('view '+v,icon(['car','engine','wrench'][i],18)+['Exterior','Under hood','Engine'][i],v===carView?'selected':'')).join('')}</div>
 <div class="rotate">${icon('rotate',16)} Drag to rotate</div>
 <div class="garagebottom"><div class="picker">${ib('prev','left','Previous car')+btn('cars',`<span>Car <b>${cp(profile.index+1)}</b> / ${garage.length}</span>`,'carcount','Choose car')+ib('next','right','Next car')}</div>
 <div class="actions">${garageActions(t)}</div></div>
 ${t.failed?`<div class="fault">${t.failed} · Repair required</div>`:''}`
}
function choose(i){
 preview=null
 profile.index=(i+garage.length)%garage.length
 if(ownsCar())profile.lastOwned=profile.index
 selectView('car');inspect='';refreshVehicle();save()
}
function menu(which='garage'){
 preview=null
 if(which==='workshop'&&!ownsCar()){carPrompt();return}
 closeModal();held={};mode=which;document.body.dataset.mode=mode
 if(rivalCar)leave3D()
 run=null;quiet()
 if(mode==='workshop'){
  cat='Airflow';partId='turbo';inspect='';selectView('engine');refreshVehicle();workshopUI()
 }else{
  if(carView!=='car'||inspect||displayCar.c.id!==current().id){selectView('car');inspect='';refreshVehicle()}
  garageUI()
 }
 dirty=true
}
const allCats=[...new Set(Object.values(parts).map(p=>p.group)),'Tune','Paint']
function partName(id,i){
 if(i===0&&id==='turbo')return feedName[powertrain(current(),setup()).feed]
 if(i===0&&id==='swap')return 'Stock · '+current().code
 if(i===0&&['stripe','glow','hoodkit','aero'].includes(id))return 'None'
 if(i===0&&['meth','nitro'].includes(id))return 'Off'
 if(i===0&&id==='tyre')return 'Street'
 return itemName(id,i,setup().swap)
}
function workshopUI(){
 const c=current(),t=shownTune(),s=spec(c,t),p=parts[partId],group=Object.keys(parts).filter(k=>parts[k].group===cat)
 const chips=allCats.map(n=>btn('cat '+allCats.indexOf(n),n,cat===n?'on':'')).join('')
 let section=''
 if(cat==='Tune')section=tuningPanel(c,t)
 else if(cat==='Paint')section=paintPanel(c,t)
 else{
  section=`<div class="tabs slots">${group.map(k=>btn('part '+k,parts[k].name+(setup()[k]?'<i></i>':''),k===partId?'on':'')).join('')}</div>
  <h3>${p.name}</h3><p>${partId==='turbo'&&motorKits[t.swap]?'Matched induction kits change boost, response and heat. Check cooling and engine strength before racing.':partId==='swap'&&free()?'The replacement motor starts stock. Your body, wheels and driveline stay fitted.':p.desc}</p>
  ${engineNote(t)}
  <div class="options">${partButtons(p,c,t,s)}</div>`
 }
 const y=document.querySelector('.build')?.scrollTop||0
 ui.innerHTML=header()+`<div class="bench"><div class="workname"><small>${c.year} ${c.make} / ${c.model}</small><h2>${s.c.code} &nbsp; ${layout(s.c)}</h2></div>
 <div class="switch">${['car','bay','engine','exploded','drive'].map((v,i)=>btn('view '+v,['Car','Hood','Engine','Exploded','Drive'][i],v===carView?'on':'')).join('')}</div></div>
 <aside><div class="build"><div class="readout"><b>${s.hp} <em>HP</em></b><b>${s.psi.toFixed(1)} <em>PSI</em></b><b>${s.kg} <em>KG</em></b><b>${mods(t)} <em>MODS</em></b></div><div class="tabs cats">${chips}</div>
 ${section}
 ${s.risk.length?`<div class="warn">${s.risk.join('<br>')}</div>`:''}
 ${free()?'':btn('inventory','Inventory · Sell parts '+icon('right',13),'textbtn')}
 <div class="row">${repairButton(setup())}<button data-a="restore">Return to stock</button><button data-a="testbuild">Test build ${icon('next',14)}</button></div>
 </div>${shopFooter(t)}</aside>`
 document.querySelector('.build').scrollTop=y
}
function setPart(k,fromCat=false){
 preview=null;partId=k;let p=parts[k]
 const view=['Paint','Body','Tune'].includes(cat)||k==='diet'?'car':['tyre','susp','rim','diff','brakeKit','wheelsize'].includes(k)?'drive':['Long block','Fuel'].includes(p?.group)?'exploded':'engine'
 inspect=k||''
 if(fromCat||carView!==view)selectView(view)
 if(cat==='Body'){
  camAngle=k==='spoiler'?2.36:k==='stripe'?.84:.72
  camPitch=['stripe','hoodkit'].includes(k)?.41:.19
 }
 refreshVehicle();workshopUI()
}
function closeModal(){
 if(modal==='deal'||modal==='motorChange'){inventory(inventoryTab,true);return}
 if(modal==='cars'&&lookupRival&&fromSetup){
  fromSetup=false
  raceMenu(true)
  return
 }
 overlay.hidden=true;overlay.innerHTML='';modal=''
 if(mode!=='race')document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.a===mode))
}
function panelUI(name,title,body,wide=false,canClose=true){
 modal=name;overlay.hidden=false
 overlay.innerHTML=`<div class="dialog ${name==='done'?'raceResult':''} ${wide?'wide':''}" role="dialog" aria-label="${title}"><div class="title"><h2>${title}</h2>${canClose?ib('close','close','Close'):''}</div>${body}</div>`
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.a===modal))
}
function carList(rival=false){
 lookupRival=rival;filter='';carFilter='all'
 panelUI('cars',rival?'Choose rival':free()?'Car collection':'Dealership',`${rival||free()?'':`<div class="scope tabs"><button data-a="scope all" class="on">All 90</button><button data-a="scope owned">Owned · ${Object.keys(profile.owned).length}</button><button data-a="scope affordable">Affordable</button><button data-a="inventory cars" class="stockLink">Sell cars</button><b>${money(profile.cash)}</b></div>`}<div class="search"><input id="query" placeholder="Search 90 cars by name, engine or drive" aria-label="Search cars"><select id="sort" aria-label="Sort cars"><option value="original">Default order</option><option value="power">Power</option>${rival||free()?"":'<option value="price">Price</option>'}<option value="make">Make</option><option value="best">Best time</option></select></div><div class="grid" id="carlist"></div>`,true)
 fillCars()
}
function fillCars(){
 let q=$('query').value.toLowerCase().split(/\s+/)
 const builds=new Map()
 if(!lookupRival)for(const c of garage){
  const t=profile.builds[c.id]
  if(t)builds.set(c,spec(c,t))
 }
 let cs=garage.filter(c=>{
  const motor=builds.get(c)?.c||c
  const description=[c.make,c.model,motor.code,c.drive,c.year,motor.layout,layout(motor)].join(' ').toLowerCase()
  return q.every(x=>description.includes(x))
 })
 if(carFilter==='owned')cs=cs.filter(c=>ownsCar(c))
 if(carFilter==='affordable')cs=cs.filter(c=>!ownsCar(c)&&priceOf(c)<=profile.cash)
 if($('sort').value==='price')cs.sort((a,b)=>priceOf(a)-priceOf(b))
 if($('sort').value==='make')cs.sort((a,b)=>a.make.localeCompare(b.make))
 if($('sort').value==='power')cs.sort((a,b)=>(builds.get(b)||b).hp-(builds.get(a)||a).hp)
 if($('sort').value==='best')cs.sort((a,b)=>(best(a)?.time||99)-(best(b)?.time||99))
 $('carlist').innerHTML=cs.map(c=>{
  const i=garage.indexOf(c),build=builds.get(c)
  return btn('choose '+i,`<i style="background:${build?.t.paint||c.color}"></i><div><small>${c.year} &nbsp; ${c.make}</small><h4>${c.model}</h4><span>${build?.c.code||c.code} · ${c.drive} · ${build?.hp||c.hp} HP</span>${lookupRival||free()?'':`<div class="sticker ${ownsCar(c)?'mint':''}">${ownsCar(c)?'Owned':money(priceOf(c))}</div>`}</div>${icon(i===(lookupRival?profile.target:profile.index)?'check':'right',17)}`,i===(lookupRival?profile.target:profile.index)?'here':'')
 }).join('')||'<p>No matching cars. Try another model or engine code.</p>'
}
function recordUI(){
 let rows=profile.history.map(h=>`<div class="sliprow"><div><small>${h.result} · ${distName(h.d)}${h.level?' · '+h.level:''}</small>${h.name}${h.rival?'<small>vs '+h.rival+'</small>':''}${h.income?'<small class="mint">+'+money(h.income)+'</small>':''}</div><div>${h.fault||fmt(h.time)+' s'}<small>${h.time?h.trap.toFixed(1)+' MPH':'DNF'}</small></div></div>`).join('')
 panelUI('times','Time slips',`<div class="summary">${profile.runs} passes &nbsp; / &nbsp; ${profile.wins} wins</div><div class="log">${rows||'<p>Your last 30 runs will appear here. Finish a pass to set your first personal best.</p>'}</div>${btn('close','Back','linebtn')}`)
}
function settings(){
 panelUI('settings','Settings',`<div class="config">
 <label>Gear shifts<select data-select="auto"><option value="0">Manual</option><option value="1">Automatic</option></select></label>
 <label>Race distance<select data-select="distance">${courses.map(d=>`<option value="${d}">${distName(d)}</option>`).join('')}</select></label>
 <label>Graphics<select data-select="low"><option value="0">High</option><option value="1">Chromebook</option></select></label>
 <label>Sound<select data-select="volume"><option value="0">Off</option><option value="1">On</option></select></label>
 <label>Difficulty<select data-select="level">${levels.map((l,i)=>`<option value="${i}">${l.name}</option>`).join('')}${profile.target>=0?'<option disabled value="-1">Custom</option>':''}</select></label>
 <label>Rival${btn('rival',profile.target<0?'Choose a car':garage[profile.target].model,'lightbtn')}</label>
 ${profile.target>=0?btn('reset-rival','Use auto match','textbtn'):''}
 <p>Hold W or ↑ through the lights. Shift with Space at the green band. N uses nitrous if fitted. C changes the camera. Esc pauses.</p>
 <p>Use the balance in the garage to see Career goals or switch to Free Play. Builds and results save in this browser. Models, specifications and damage are game approximations.</p>
 <div class="row"><a href="../../">Gamez home</a>${btn('close','Done','hot')}</div></div>`)
 for(let n of overlay.querySelectorAll('select'))n.value=n.dataset.select==='level'&&profile.target>=0?-1:+profile[n.dataset.select]
}
function forecast(){
 let r=predict(spec(current(),shownTune()),profile.distance),ref=predict(spec(current(),baseTune()),profile.distance)
 panelUI('test','Build test',`<small>Simulated ${distName(profile.distance)} • auto shifts</small><h2 class="result">${r.fault||fmt(r.finish)+' s'}</h2><p>${r.fault?'Failure at '+Math.floor(r.x)+' m. '+tip(r.fault):'Trap speed '+r.trap.toFixed(1)+' mph · 0–60 in '+fmt(r.time60,2)+' s'}</p><p>Coolant ${r.temp.toFixed()} °C · Charge air ${r.iat.toFixed()} °C · Damage ${Math.min(100,Math.round(r.damage*100))}%</p><div class="splits"><div><small>Stock ET</small><b>${fmt(ref.finish)} s</b></div><div><small>Difference</small><b>${r.finish?((r.finish>ref.finish?'+':'')+(r.finish-ref.finish).toFixed(3)+' s'):'DNF'}</b></div><div><small>60 ft</small><b>${fmt(r.sixty)} s</b></div></div><p>This simulation includes your preview and any fitted nitrous. Tests leave the engine intact and pay no cash.</p>${btn('close','Back to workshop','linebtn')}`)
}
function repairButton(t){
 const wear=t.failed?100:Math.ceil((t.wear||0)*100)
 return btn('repair','Repair'+(wear?' · '+wear+'%':''),'','Repair car for free · '+wear+'% damage')
}
function repair(){
 if(!ownsCar())return
 const t=setup(),fault=t.failed
 if(!fault&&!t.wear)return notify('Car is healthy · 0% damage')
 t.failed='';t.wear=0;save()
 notify('Repaired free · '+(fault?tip(fault):'All damage cleared.'))
 if(mode==='race')menu('workshop');else mode==='garage'?garageUI():workshopUI()
}
function tip(s){
 if(/Coolant|Charge/.test(s))return 'Fit a larger radiator and intercooler or reduce boost.'
 if(/Block/.test(s))return 'Strengthen the block or back off boost and the injection map.'
 if(/Valve/.test(s))return 'Upgrade valve springs or lower the ECU tier.'
 if(/Limiter/.test(s))return 'Shift earlier or turn on automatic shifts.'
 if(/Timed/.test(s))return 'Hold the throttle through the finish.'
 return 'Upgrade the affected internals or reduce engine load.'
}
// Sound follows engine speed, load, induction and wheel slip.
let audio,master,revBank=[],whistle,air,noise,lowpass
function wake(){
 if(!profile.volume)return
 try{
  if(audio){audio.resume();return}
  audio=new AudioContext();master=audio.createGain();master.gain.value=.35;master.connect(audio.destination)
  const osc=(type,dest=master)=>{
   let v=audio.createOscillator(),g=audio.createGain();g.gain.value=0;g.connect(dest);v.type=type;v.connect(g);v.start();return {v,g}
  }
  lowpass=audio.createBiquadFilter();lowpass.type='lowpass';lowpass.connect(master)
  revBank=['sawtooth','triangle','sawtooth','sine'].map(x=>osc(x,lowpass));whistle=osc('sine')
  noise=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate)
  let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
  let wind=audio.createBufferSource();wind.buffer=noise;wind.loop=true
  let filter=audio.createBiquadFilter();filter.type='bandpass';filter.frequency.value=1400;filter.Q.value=.49
  air=audio.createGain();air.gain.value=0;wind.connect(filter);filter.connect(air);air.connect(master);wind.start()
 }catch{audio=null}
}
function chirp(hz=.0,d=.078,v=.095){
 if(!audio||!profile.volume)return
 let o=hz?audio.createOscillator():audio.createBufferSource(),g=audio.createGain(),now=audio.currentTime
 if(hz)o.frequency.value=hz;else o.buffer=noise
 o.connect(g);g.connect(master);g.gain.setValueAtTime(v,now);g.gain.exponentialRampToValueAtTime(.0001,now+d)
 o.start();o.stop(now+d)
}
function quiet(){if(!audio)return;for(let o of [...revBank,whistle])o.g.gain.setTargetAtTime(0,audio.currentTime,.03);air.gain.setTargetAtTime(0,audio.currentTime,.03)}
function driveSound(r){
 if(!audio||!profile.volume||r.done){quiet();return}
 const a=audio.currentTime,base=r.rpm/120*Math.min(10,r.s.c.cyl),vol=r.cut?.028:held.gas?.128:.041
 const set=(p,v)=>p.setTargetAtTime(v,a,.035)
 set(lowpass.frequency,240+base*2.4)
 revBank.forEach(({v,g},i)=>{
  set(v.frequency,base*[.5,1,1.006,2][i]+(i===0?.61:0));set(g.gain,vol*[.62,1,.53,.4][i])
 })
 set(whistle.v.frequency,750+Math.sqrt(r.boost)*395);set(whistle.g.gain,Math.min(.032,r.boost*.0018))
 set(air.gain,.00068*r.v+.109*r.spin+(r.cut?.074:0))
}
function startRace(reuse=false){
 if(!ownsCar())return carPrompt()
 if(preview)return notify('Buy the preview or cancel it first.')
 if(setup().failed){notify('Rebuild the engine first.');return}
 closeModal();wake();held={}
 const event=reuse&&run?run.event:getEvent()
 const {d,opponent,driver,label,delay}=event,other=opponent.car
 run={perfect:0,paid:false,r:racer(spec(current(),setup())),ai:racer(spec(other,opponent.tune)),state:'stage',clock:-1.8,after:0,other,d,pause:false,auto:profile.auto,event,driver,label,delay,beep:-1}
 mode='race';document.body.dataset.mode=mode;begin3D(other,d,opponent.tune)
 ui.innerHTML=`<div class="racehead"><div class="event"><small>${distName(d)} · ${label}</small><b>${other.make} ${other.model}</b></div><div class="progress"><div><span>YOU</span><span id="elapsed">0.000 s</span></div><div class="line"><i id="mine"></i><i id="them"></i></div><small id="meters">0 / ${d.toFixed()} M</small></div>
 <div class="tools">${ib('cam','cam','Change camera (C)')+ib('pause','pause','Pause race (Esc)')}</div></div>
 <div id="cue"></div><div id="warning"></div>
 <div class="dash"><div class="tele"><div><small>Boost</small><b id="psi">0 PSI</b></div><div><small>Coolant</small><b id="temp">83 °C</b></div><div><small>Damage</small><b id="stress">0%</b></div></div>
 <div class="speed"><div><b id="mph">0</b> MPH <strong id="gear">1</strong> <span id="rpm">920 RPM</span></div><div class="band"><i id="bar"></i></div></div>
 <div class="pedals">${setup().nitro?btn('nos','N₂O <kbd>N</kbd>','pad'):''}${btn('shift','Shift <kbd>Space</kbd>','pad')+btn('gas','Gas <kbd>W</kbd>','pad hot')}</div></div>
 ${btn('auto',run.auto?'Auto shifts':'Manual shifts','auto')}`
 updateHUD();renderRace(run);lastTime=performance.now();accum=0
}
function hold(key,value){
 if(mode!=='race'||!run||run.pause||run.state==='done')return
 if(key==='gas'&&value&&run.state==='stage'){run.state='lights';wake()}
 if(key==='gas'&&!value&&held.gas&&run.r.boost>4)chirp(0,.34,.108)
 held[key]=value;document.querySelector('[data-a="'+(key==='nitro'?'nos':key)+'"]')?.classList.toggle('pressed',!!value)
}
function shift(){
 if(run?.state!=='go'||run.pause||run.auto)return
 let g=run.r.gear;change(run.r);if(g!==run.r.gear){chirp(0,.18,.18);if(run.r.quality==='Perfect')run.perfect++}
}
function pause(){
 if(!run||run.r.done)return
 run.pause=true;holdAllOff();quiet()
 panelUI('pause','Paused',`<p>Hold W or ↑ to accelerate. Space shifts up. Press N for nitrous, C for camera and A to toggle automatic shifts.</p><div class="pbuttons">${btn('resume','Resume','hot')+btn('retry','Restart','linebtn')+btn('garage','Garage','linebtn')}</div>`,false,false)
}
function holdAllOff(){held={};document.querySelectorAll('.pressed').forEach(b=>b.classList.remove('pressed'))}
function advance(dt){
 const {r,ai,d}=run
 if(run.state==='stage')return
 if(run.state==='coast'){
  run.after+=dt
  if(!r.fault)r.x+=r.v*dt
  if(!ai.done)stepCar(ai,dt,true,false,true,d);else ai.x+=ai.v*dt
  if(run.after>.64)results()
  return
 }
 run.clock+=dt
 if(run.clock<0){
  let n=Math.floor((run.clock+1.8)/.6)
  if(n!==run.beep){run.beep=n;chirp(490,.12,.17)}
  stage(r,dt,held.gas);stage(ai,dt,true);return
 }
 if(run.state==='lights'){run.state='go';chirp(960,.24,.19)}
 let g=r.gear
 stepCar(r,dt,held.gas,held.nitro,run.auto,d)
 if(r.gear!==g)chirp(0,.205,.13)
 if(run.clock>run.delay){
  if(!ai.done)stepCar(ai,dt,true,false,true,d)
  else ai.x+=ai.v*dt
 }
 if(r.done){
  run.state='coast';quiet()
  if(r.damage>0){setup().wear=Math.min(1,r.damage);save()}
  if(r.fault&&r.fault!=='Timed out'){setup().failed=r.fault;save();chirp(0,.57,.51)}
 }
}
function updateHUD(){
 const {r,ai,d,clock,state,auto}=run
 const n=r.rpm/r.s.rpm,light=state==='lights'
 $('elapsed').textContent=fmt(r.finish||r.sec||0.000001)+' s'
 $('mine').style.left=clamp(r.x/d)*100+'%';$('them').style.left=clamp(ai.x/d)*100+'%'
 $('meters').textContent=Math.min(Math.round(r.x),Math.round(d))+' / '+Math.round(d)+' M'
 $('mph').textContent=Math.round(r.v*2.23694);$('rpm').textContent=Math.round(r.rpm)+' RPM';$('gear').textContent=r.gear
 $('bar').style.width=clamp(n)*100+'%'
 $('bar').style.background=n>=.997?'#ff4229':n>.912?'#66ffc2':'#f2f4f6'
 $('psi').textContent=r.boost.toFixed(1)+' PSI';$('temp').textContent=Math.round(r.temp)+' °C';$('stress').textContent=Math.min(100,Math.round(r.damage*100))+'%'
 $('temp').className=r.temp>111?'bad':'';$('stress').className=r.damage>.25?'bad':''
 $('cue').innerHTML=state==='stage'?'Hold W or Gas<small>Keep holding through green · '+(auto?'Auto shifts':'Space to shift')+'</small>':light?Math.ceil(-clock/.6):r.done?r.fault||'Finish':clock<.49?'GO!':n>=.91&&!auto&&r.gear<r.s.c.gears?'Shift ↑':r.flash>0?r.quality:!held.gas?'Hold W or Gas':''
 $('cue').className=(clock>=0&&clock<.5||n>.91)&&!r.fault?'go':''
 $('warning').textContent=r.temp>111||r.iat>112?'OVERHEATING':r.damage>.48?'ENGINE STRESS':r.spin>.135?'WHEELSPIN':r.clutch>.048?'CLUTCH SLIP':r.spray?'NITROUS':''
 const nb=document.querySelector('[data-a="nos"]')
 if(nb){nb.style.setProperty('--fill',(r.bottle/3.3*100)+'%');nb.disabled=r.bottle<=0}
}
function results(){
 if(run.state==='done')return
 run.state='done';quiet();holdAllOff()
 const {r,ai,d}=run,old=best()
 const win=!!r.finish&&(!ai.finish||r.finish<ai.finish+run.delay)
 const result=r.fault?'DNF':win?'Win':'Loss',pb=r.finish&&(!old||r.finish<old.time)
 if(pb)profile.records[current().id+'-'+d]={time:r.finish,tune:{...setup()}}
 profile.runs++;if(win)profile.wins++
 const paid=reward(run,win,pb)
 profile.history.unshift({income:paid.total,d,level:run.label,rival:run.other.make+' '+run.other.model,quarter:r.quarter,half:r.half,time:r.finish,trap:r.trap,result,name:current().make+' '+current().model,fault:r.fault})
 profile.history.length=Math.min(30,profile.history.length);save()
 let split=(label,value)=>`<div><small>${label}</small><b>${value}</b></div>`
 panelUI('done',r.fault?'Run ended':win?'Victory':'Defeat',`<small>${distName(d)} · ${run.label} · ${current().model} · ${run.auto?'Automatic':'Manual'}</small>
 <h2 class="result">${r.fault||fmt(r.finish)+' s'}${pb?'<em class="mint">New best</em>':''}</h2>
 ${r.fault?`<p>At ${Math.floor(r.x)} m · ${tip(r.fault)}</p>`:`<div class="summary">Rival · ${run.other.model} · ${ai.finish?fmt(ai.finish+run.delay)+' s':'Behind you'}</div>`}
 <div class="splits">${split('60 ft',fmt(r.sixty)+' s')+split('0–60 mph',fmt(r.time60)+' s')+split('Trap speed',fmt(r.trap,1)+' mph')+split('1/8 mile',fmt(r.eighth)+' s')+split('Coolant',r.temp.toFixed()+' °C')+split('Damage',Math.min(100,Math.round(r.damage*100))+'%')+(d>804.672?split('1/4 mile',fmt(r.quarter)+' s')+split('1/2 mile',fmt(r.half)+' s')+split('1 mile',fmt(r.finish)+' s'):'')}</div>
 ${receipt(paid)}
 ${setup().failed?'':btn('changeRace','Change distance or opponent '+icon('right',15),'textbtn changeRace')}
 <div class="pbuttons">${(setup().failed||setup().wear)?btn('repair','Repair free','hot')+(!setup().failed?btn('retry','Rematch','linebtn'):''):btn('retry','Rematch','hot')+btn('workshop','Workshop','linebtn')}${btn('garage','Garage','linebtn')}</div>`,false,false)
}
function toggleAuto(){
 profile.auto=run.auto=!run.auto;save()
 const v=run.auto?'Auto shifts':'Manual shifts';document.querySelector('[data-a="auto"]').textContent=v;dirty=true;notify(v)
}
function act(a){
 const [v,k]=a.split(' '),t=setup()
 if(inventoryActions(v,k)||handleEvent(v,k)||storeActions(v,k))return
 if(v==='sound'){
  profile.volume=!profile.volume;save();if(profile.volume){wake();chirp(675)}else quiet()
  document.querySelector('[data-a="sound"]').innerHTML=icon(profile.volume?'sound':'mute');return
 }
 if(v==='garage'||v==='workshop'){
  if(v==='garage'&&!ownsCar())choose(profile.lastOwned)
  menu(v);return
 }
 if(v==='view'){
  inspect=mode==='workshop'&&partId?partId:''
  selectView(k);refreshVehicle();mode==='garage'?garageUI():workshopUI();return
 }
 if(v==='cars')carList()
 if(v==='rival'){fromSetup=false;carList(true)}
 if(v==='reset-rival'){profile.target=-1;save();settings();if(mode==='garage')garageUI()}
 if(v==='choose'){
  if(lookupRival){
   if(fromSetup){fromSetup=false;updateEvent('target',+k)}
   else{profile.target=+k;save();settings();if(mode==='garage')garageUI()}
  }
  else{choose(+k);menu()}
 }
 if(v==='prev'||v==='next'){choose(profile.index+(v==='next'?1:-1));garageUI()}
 if(v==='settings')settings()
 if(v==='times')recordUI()
 if(v==='close')closeModal()
 if(v==='repair')repair()
 if(v==='cat'){
  cat=allCats[+k];setPart(Object.keys(parts).find(id=>parts[id].group===cat),true)
  document.querySelector('.build').scrollTop=0
 }
 if(v==='part')setPart(k)
 if(v==='fit')return previewPart(+k)
 if(v==='color'){t.paint=k;save();refreshVehicle();workshopUI()}
 if(v==='restore')panelUI('restore','Return to stock?',`<p>This restores the factory build and paint for this car. Owned parts stay in your inventory and are free to refit.</p><div class="row">${btn('close','Cancel','linebtn')+btn('factory','Restore','hot')}</div>`)
 if(v==='factory'){preview=null;profile.builds[current().id]=baseTune();save();closeModal();refreshVehicle();workshopUI()}
 if(v==='testbuild')forecast()
 if(v==='retry')startRace(true)
 if(v==='cam'){cameraKind=(cameraKind+1)%4;renderRace(run)}
 if(v==='pause')pause()
 if(v==='resume'){dirty=true;run.pause=false;closeModal();lastTime=performance.now()}
 if(v==='auto')toggleAuto()
 if(v==='shift')shift()
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-a]');if(b&&!b.disabled)act(b.dataset.a)
 if(e.target===overlay&&!['pause','done'].includes(modal))closeModal()
})
document.addEventListener('input',e=>{
 let n=e.target,k=n.dataset.range
 if(n.id==='query')fillCars()
 if(n.id==='stockSearch'){inventoryFilter=n.value;inventoryRows()}
 if(k){
  setup()[k]=+n.value;save()
  $('t'+k).textContent=tuneLabel(k,setup(),n.dataset.unit)
 }
})
document.addEventListener('change',e=>{
 let n=e.target,k=n.dataset.select
 if(k){
  profile[k]=['distance','level'].includes(k)?+n.value:!!+n.value
  if(k==='level'){profile.target=-1;profile.slot=1;settings()}
  save()
  if(k==='low'){setSize();refreshVehicle()}
  if(k==='volume'){if(profile.volume){wake();chirp(680)}else quiet()}
  if(mode==='garage')garageUI();else workshopUI()
 }
 if(n.id==='sort')fillCars()
 if(n.dataset.paint){setup()[n.dataset.paint]=n.value;save();refreshVehicle();workshopUI()}
 if(n.id==='plate'){setup().plate=plateText(n.value);n.value=setup().plate;camAngle=PI-.22;camPitch=.116;camZoom=.83;save();refreshVehicle()}
 if(n.dataset.range){if(['track','ride'].includes(n.dataset.range))refreshVehicle();workshopUI()}
})
const touches=new Map()
document.addEventListener('pointerdown',e=>{
 let b=e.target.closest('[data-a="gas"],[data-a="nos"]')
 if(!b)return
 e.preventDefault();if(b.hasPointerCapture(e.pointerId)||e.isTrusted)b.setPointerCapture(e.pointerId);const k=b.dataset.a==='gas'?'gas':'nitro'
 touches.set(e.pointerId,k);hold(k,true)
})
for(let name of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(name,e=>{
 if(touches.has(e.pointerId)){let k=touches.get(e.pointerId);touches.delete(e.pointerId);hold(k,false)}
})
window.addEventListener('keydown',e=>{
 let k=e.key.toLowerCase()
 if(k==='escape'){
  if(!modal&&preview){act('cancelpart');return}
  if(modal==='pause')act('resume');else if(modal==='done')menu();else if(modal)closeModal();else if(mode==='race')pause();else menu()
  return
 }
 if(modal==='raceMenu'&&k==='enter'&&!e.repeat&&e.target.tagName!=='BUTTON'){act('launch');return}
 if(modal||e.target.matches('input,select'))return
 if(mode==='race'&&['w','arrowup',' ','a','n','c','arrowright','shift'].includes(k))e.preventDefault()
 if(e.repeat)return
 if(mode==='garage'){
  if(k==='arrowleft'||k==='arrowright')act(k==='arrowleft'?'prev':'next')
  if(k==='enter'&&e.target.tagName!=='BUTTON')act(setup().failed?'repair':'start')
 }
 if(mode!=='race')return
 if(k==='w'||k==='arrowup')hold('gas',true)
 if(k==='n')hold('nitro',true)
 if([' ','arrowright','shift'].includes(k))shift()
 if(k==='a')toggleAuto()
 if(k==='c')act('cam')
})
window.addEventListener('keyup',e=>{
 const k=e.key.toLowerCase()
 if(k==='w'||k==='arrowup')hold('gas',false)
 if(k==='n')hold('nitro',false)
})
window.addEventListener('blur',()=>{holdAllOff();if(mode==='race'&&run&&!run.r.done&&!run.pause)pause()})
let lastTime=0,accum=0
function frame(now){
 const dt=clamp((now-lastTime)/1000,0,.32);lastTime=now
 if(mode==='race'){
  if(run.state==='stage'&&!dirty){return requestAnimationFrame(frame)}
  if(!run.pause&&run.state!=='done'){
   accum+=dt
   while(accum>=1/120&&run.state!=='done'){advance(1/120);accum-=1/120}
   updateHUD();driveSound(run.r);renderRace(run);dirty=false
  }else if(dirty){renderRace(run);dirty=false}
 }else if(dirty)renderGarage()
 requestAnimationFrame(frame)
}
if(!ownsCar())profile.index=profile.lastOwned
 setSize();refreshVehicle();menu();save();renderGarage();$('loading').hidden=true;requestAnimationFrame(frame)
