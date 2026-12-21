// Each mode has an independent garage. Import the original save once and keep it intact.
const SAVE='gamez.torque.v2',startingCash=12500
const money=n=>'$'+n.toLocaleString('en-US')
const newGarage=()=>({index:0,lastOwned:0,builds:{},records:{},history:[],wins:0,runs:0,target:-1,level:1,slot:1,
 cash:startingCash,owned:{100:true},stock:{},earned:0,spent:0,awards:{},ledger:[]})
let account={mode:'career',career:newGarage(),free:newGarage()}
let storageOK=true
function restoreAccount(){
 try{
  const data=localStorage.getItem(SAVE)
  if(data){
   account=JSON.parse(data)
  }else{
   const old=JSON.parse(localStorage.getItem('gamez.torque.v1')||'null')
   if(old){
    for(const mode of ['career','free']){
     const book=account[mode]
     Object.assign(book,JSON.parse(JSON.stringify(old)))
     book.lastOwned=book.index
     book.owned[garage[book.index].id]=true
     for(const key of Object.keys(book.records))book.owned[key.split('-')[0]]=true
     for(const [id,t] of Object.entries(book.builds)){
      let keys=Object.keys(parts).filter(k=>t[k])
      if(keys.length||t.paint||t.failed||t.boost!==100||t.final!==100||t.launch!==58)book.owned[id]=true
      for(const k of keys)book.stock[id+'/'+k+'/'+t[k]]=true
     }
     for(const [key,record] of Object.entries(book.records)){
      for(const k of Object.keys(parts))if(record.tune?.[k])book.stock[key.split('-')[0]+'/'+k+'/'+record.tune[k]]=true
     }
    }
   }
  }
 }catch{storageOK=false}
 for(let m of ['career','free']){
  let book=account[m]
  if(!levels[book.level])book.level=1
  if(![0,1,2].includes(book.slot))book.slot=1
  if(!garage[book.target])book.target=-1
  if(!courses.includes(book.distance))book.distance=402.336
  for(const [id,t] of Object.entries(book.builds))book.builds[id]={...baseTune(),...t}
  migrateParts(book)
 }
}
const free=()=>account.mode==='free'
const ownsCar=(c=current())=>free()||!!profile.owned[c.id]
const slotRef=(key,i)=>partRef(current(),key,i,setup().swap)
const ownsPart=(key,i)=>free()||i===0||!!profile.stock[slotRef(key,i)]
const prices={
 turbo:[1450,3350,6200,10800],inter:[650,1400,3000],intake:[300,760],throttle:[450,910],plenum:[625,1525],header:[625,1650],exhaust:[450,1200,2200],
 block:[2400,4800,9300],pistons:[850,1700,2950],rods:[900,1700,3250],crank:[1150,2850,5200],gasket:[390,775],head:[1400,3250],cams:[400,1150,2100],springs:[400,880],
 rad:[550,1150,2400],oil:[480,1250],pump:[450,900,1650],inject:[525,1050,1825],meth:[750,1600,2900],nitro:[980,2150,3900],ecu:[580,1600,2900],
 tyre:[480,1050,1750],clutch:[580,1175,2300],gearbox:[950,3150,6800],diff:[850,1500],susp:[680,1700],rim:[1350,2800],diet:[900,1750,3650],
 swap:[7800,9900,12750,15600,18000,25900,34500,51500],spoiler:[100,370,970,1690],aero:[480,1050,2200],stripe:[240,420,580,780],finish:[510,970,1620],
 tin:[190,290,390],glow:[800],lights:[195,290,440,650],wheelsize:[350,590,900],brakeKit:[480,920],hoodkit:[350,690,1050]
}
restoreAccount()
function cost(key,i){return kitCost(key,i,setup().swap)}
function priceOf(c){
 const collectible=[21,22,23,24,30,75].includes(c.id)?11500:0
 return Math.round((4500+c.hp**1.62*.77+(c.body==='e'?18300:0)+collectible)/250)*250
}
function recordCash(amount,label){
 if(!Number.isInteger(amount)||profile.cash+amount<0||free())return false
 profile.cash+=amount
 if(amount>0)profile.earned+=amount
 else profile.spent-=amount
 profile.ledger.unshift({amount,label});profile.ledger.length=Math.min(16,profile.ledger.length)
 return true
}
const goals=[
 ['first','Finish a pass',1500,(_,r)=>!!r.finish],
 ['victory','Win your first race',2500,(_,r,win)=>win],
 ['quick','Run the quarter under 12 s',5000,({d},r)=>d===402.336&&r.finish<12],
 ['fast','Reach 160 mph at the line',6500,(_,r)=>r.trap>=160],
 ['shifter','Hit three perfect manual shifts in one pass',2800,u=>u.perfect>=3],
 ['sprint','Finish an eighth mile under 8 s',3200,({d},r)=>d===201.168&&r.finish<8],
 ['long','Complete a half mile with zero damage',4200,({d},r)=>d===804.672&&!r.damage],
 ['ten','Run a nine-second quarter or faster',10000,({d},r)=>d===402.336&&r.finish<10],
 ['champ','Reach 10 career wins',12000,()=>profile.wins>=10],
 ['speed','Reach 220 mph at the line',15000,(_,r)=>r.trap>=220],
 ['mile','Complete a full mile',6000,({d})=>d===1609.344],
 ['expert','Beat an Expert rival',8000,(u,r,win)=>win&&u.label==='Expert']
]
function reward(u,win,pb){
 if(free()||!u.r.finish||u.paid)return {total:0,items:[]}
 u.paid=true
 const r=u.r,pay=racePay(u.d,u.driver)
 let items=[['Finish',pay.base]]
 if(win)items.push([(u.label||'Normal')+' win',pay.win])
 if(pb)items.push(['Personal best',600])
 if(r.damage<.001)items.push(['Clean pass',350])
 if(u.perfect)items.push([u.perfect+' perfect shift'+(u.perfect>1?'s':''),u.perfect*175])
 if(r.trap>115)items.push(['Speed',Math.min(3000,Math.floor((r.trap-110)/10)*250)])
 for(const [id,name,payout,hit] of goals){
  if(!profile.awards[id]&&hit(u,r,win)){
   profile.awards[id]=true
   items.push([name,payout])
  }
 }
 const total=items.reduce((s,a)=>s+a[1],0)
 recordCash(total,current().model+' · '+distName(u.d)+' '+(win?'win':'finish'))
 return {total,items}
}
function wallet(){
 if(free()){
  panelUI('wallet','Free Play',`<p>Every car and upgrade is available. Your Career cash, purchases, builds and records stay in a separate save.</p>${btn('modes','Return to Career','hot')}`)
  return
 }
 const log=profile.ledger.map(x=>`<div class="ledger"><span>${x.label}</span><b class="${x.amount>0?'mint':''}">${x.amount>0?'+':'−'}${money(Math.abs(x.amount))}</b></div>`).join('')
 const challenges=goals.map(([id,title,pay])=>`<div class="ledger ${profile.awards[id]?'earned':''}"><span>${title}</span><b>${profile.awards[id]?'✓ Paid':money(pay)}</b></div>`).join('')
 panelUI('wallet','Career',`<small>Available cash</small><h2 class="balance">${money(profile.cash)}</h2>
 <div class="splits"><div><small>Earned</small><b>${money(profile.earned)}</b></div><div><small>Spent</small><b>${money(profile.spent)}</b></div><div><small>Cars</small><b>${Object.keys(profile.owned).length} / 90</b></div></div>
 <p>Finish a quarter mile for $1,400 or a full mile for $3,500. Harder rivals pay bigger win bonuses. Custom races pay Normal rates. Clean runs, personal bests, speed and perfect shifts pay extra. An unfinished run pays nothing.</p>
 <details open><summary>Challenges · ${Object.keys(profile.awards).length}/${goals.length}</summary>${challenges}</details>
 ${btn('inventory','Inventory · Sell parts and cars '+icon('right',15),'textbtn')}
 <details><summary>Recent transactions</summary>${log||'<p>No transactions yet.</p>'}</details>
 <p>Want to try everything? Free Play has its own save with all cars and upgrades unlocked.</p>
 <div class="row">${btn('modes','Free Play','linebtn')+btn('close','Done','hot')}</div>`)
}
function switchMode(){
 const prefs={volume:profile.volume,low:profile.low,auto:profile.auto,distance:profile.distance,level:profile.level}
 save()
 account.mode=free()?'career':'free'
 profile=Object.assign(account[account.mode],prefs)
 preview=null;choose(profile.lastOwned);menu()
 notify(free()?'Free Play · all cars and parts unlocked':'Career · '+money(profile.cash))
}
let preview=null,carFilter='all'
const shownTune=()=>preview?withPart(setup(),preview.key,preview.i):setup()
function carPrompt(){
 let c=current(),price=priceOf(c)
 if(ownsCar())return
 panelUI('offer','Buy this car?',`<small>${c.year} ${c.make}</small><h2>${c.model}</h2>
 <div class="summary">${c.hp} HP · ${c.drive} · ${c.code}</div><p>Balance ${money(profile.cash)} · ${price>profile.cash?money(price-profile.cash)+' more needed.':money(profile.cash-price)+' left after purchase.'}</p>
 <div class="row">${btn('close','Back','linebtn')}${price<=profile.cash?btn('buycar','Buy '+money(price),'hot'):btn('backcar','My garage','hot')}</div>`)
}
function buyCar(){
 const c=current()
 if(modal!=='offer'||ownsCar()||!recordCash(-priceOf(c),c.make+' '+c.model))return
 profile.owned[c.id]=true;profile.lastOwned=profile.index
 closeModal();save();garageUI();notify(c.model+' added to your garage')
}
function installPart(key,i){
 profile.builds[current().id]=withPart(setup(),key,i)
 preview=null;inspect=key;save();refreshVehicle();workshopUI()
}
function previewPart(i){
 if(mode!=='workshop'||!ownsCar()||!parts[partId]?.opts[i])return
 const changesEngine=partId==='swap'&&i!==setup().swap
 if(ownsPart(partId,i)&&(!changesEngine||free())){
  installPart(partId,i);notify(partName(partId,i)+' fitted');return
 }
 preview={key:partId,i,source:setup().swap,car:current().id}
 inspect=partId;refreshVehicle();workshopUI()
}
function buyPart(){
 if(!preview||!ownsCar()||mode!=='workshop')return
 const {key,i,source,car}=preview
 if(key!==partId||source!==setup().swap||car!==current().id)return
 const amount=ownsPart(key,i)?0:cost(key,i)
 if(amount){
  if(!recordCash(-amount,current().model+' · '+partName(key,i)))return notify('You need '+money(amount-profile.cash)+' more')
  profile.stock[slotRef(key,i)]=amount
 }
 const removed=key==='swap'?spareCount(setup()):0
 installPart(key,i);wake();chirp(0,.1,.17)
 notify(partName(key,i)+' fitted'+(removed?' · '+removed+' moved to spares':amount?' · '+money(amount):''))
}
function partButtons(p,c,t,s){
 const actual=setup()
 return p.opts.map((_,i)=>{
  const own=ownsPart(partId,i),selected=i===actual[partId],looking=preview?.i===i,pr=cost(partId,i)
  const comparison=spec(c,withPart(actual,partId,i)),delta=comparison.hp-spec(c,actual).hp
  const difference=!selected&&delta?`<em class="${delta<0?'downhp':''}">${delta>0?'+':''}${delta} HP</em>`:''
  const rank=looking?'Preview':selected?'Fitted':own?'Fit':money(pr)
  return btn('fit '+i,`<span>${partName(partId,i)} ${difference}${optionInfo(partId,i,actual.swap)}</span><small>${rank} ${looking||selected?icon('check',14):icon('right',13)}</small>`,looking?'viewing':selected?'fitted':own?'':'sale')
 }).join('')
}
function shopFooter(t){
 if(preview){
  const amount=ownsPart(preview.key,preview.i)?0:cost(preview.key,preview.i),enough=amount<=profile.cash
  return `<div class="previewbar"><div><small>Preview · ${parts[preview.key].name}</small><b>${partName(preview.key,preview.i)}</b></div><div>${amount===0?'Already owned':enough?'After purchase':'Short by'}<strong>${money(Math.abs(profile.cash-amount))}</strong></div></div>
  <div class="workactions">${btn('cancelpart','Cancel','linebtn')}${enough?btn('buypart',amount?'Buy & fit '+money(amount):'Fit engine','hot'):`<button disabled class="linebtn">${money(amount)}</button>`}</div>`
 }
 return `<div class="workactions">${btn('garage','Done','linebtn')+btn(t.failed?'repair':'start',t.failed?'Repair free':'Race '+icon('next'),'hot')}</div>`
}
function receipt(paid){
 if(free())return '<p>Free Play · switch to Career in the garage to earn cash.</p>'
 return `<div class="receipt"><div><small>Run earnings</small><b>+${money(paid.total)}</b></div><div><small>Balance</small><b>${money(profile.cash)}</b></div></div>
 ${paid.items.length?`<details><summary>Payout breakdown</summary>${paid.items.map(([s,n])=>`<div class="ledger"><span>${s}</span><b>+${money(n)}</b></div>`).join('')}</details>`:''}`
}

function tuningPanel(c,t){
 const sliders=[
  ['boost','Boost target',55,125,'%',100],['launch','Launch RPM',25,96,'',58],['shiftAt','Auto shift point',81,99,'% RPM',96],['final','Final drive',75,130,'%',100],
  ['pressure','Tyre pressure trim',-8,8,' psi',0],['track','Wheel offset',-10,35,' mm',0],['ride','Ride height',-20,25,' mm',0]
 ]
 for(let i=0;i<c.gears;i++)sliders.push(['ratio'+i,'Gear '+(i+1),90,110,'%',100])
 return `<p>Shorter gears accelerate harder. A higher ratio lowers the speed at redline. Tyre pressure changes launch grip and rolling resistance.</p>`+
 sliders.map(([k,name,min,max,unit,fallback],i)=>`${i===7?'<h3>Gear ratios</h3>':''}<label class="tune">${name}<b id="t${k}">${tuneLabel(k,t,unit)}</b><input aria-label="${name}" type="range" data-unit="${unit}" data-range="${k}" value="${t[k]??fallback}" min="${min}" max="${max}" ${k==='boost'&&!spec(c,t).psi?'disabled':''}></label>`).join('')+btn('reset-tune','Reset tuning','textbtn')
}
function tuneLabel(key,t,unit){
 if(key==='launch')return Math.round(t.launch*spec(current(),t).rpm/100)+' RPM'
 let v=t[key]??100
 if(key.startsWith('ratio'))return v+'% · '+Math.round(spec(current(),t).velocities[+key.slice(5)]*2.23694)+' mph'
 return v+unit
}
function paintPanel(c,t){
 const choice=(k,n,f)=>`<label class="custom">${n}<input type="color" data-paint="${k}" value="${t[k]||f}"></label>`
 return `<h3>Body paint</h3><div class="palette">${[c.color,...palette].map(col=>btn('color '+col,`<i style="background:${col}"></i>`,(t.paint||c.color)===col?'on':'','Paint '+col)).join('')}</div>
 ${choice('paint','Custom paint',c.color)}
 ${choice('rimColor','Wheel finish',c.make==='Subaru'?'#d29743':'#e6edf0')}
 ${choice('caliper','Brake calipers','#ed3820')}
 ${choice('accent','Livery & trim','#f7f9ff')}
 ${choice('neon','Underglow','#00eaff')}
 <p>Fit stripes, a body kit or RGB lighting in Body to show your accent colors.</p>
 <label class="custom">License plate<input type="text" id="plate" aria-label="License plate" maxlength="8" value="${plateText(t.plate)}"></label>
 <div class="row">${btn('showplate','See rear','textbtn')+btn('reset-paint','Reset colors','textbtn')}</div>`
}
function plateText(x){return String(x||'TORQUE').toUpperCase().replace(/[^A-Z0-9 -]/g,'').slice(0,8).trim()||'TORQUE'}
function garageActions(t){
 if(!ownsCar())return btn('backcar','My garage','linebtn')+btn('offer','Buy '+money(priceOf(current())),'hot')
 return btn('workshop',icon('wrench')+'Workshop','linebtn')+(t.failed?btn('repair','Repair free','hot'):btn('start',`<span>Race<small>${distName(profile.distance)} · ${className()}</small></span>`+icon('next',24),'hot raceAction'))
}
function storeActions(v,k){
 if(v==='wallet')wallet()
 else if(v==='modes')switchMode()
 else if(v==='offer')carPrompt()
 else if(v==='buycar')buyCar()
 else if(v==='backcar'){choose(profile.lastOwned);menu()}
 else if(v==='buypart')buyPart()
 else if(v==='cancelpart'){preview=null;refreshVehicle();workshopUI()}
 else if(v==='scope'){
  carFilter=k;document.querySelectorAll('.scope button').forEach(n=>n.classList.toggle('on',n.dataset.a==='scope '+k));fillCars()
 }
 else if(v==='showplate'){camAngle=PI-.22;camPitch=.116;camZoom=.83;dirty=true}
 else if(v==='reset-tune'||v==='reset-paint'){
  let t=setup(),defaults=baseTune()
  for(let key of v==='reset-tune'?['launch','boost','shiftAt','pressure','ride','track','final']:['paint','rimColor','neon','accent','caliper','plate'])t[key]=defaults[key]
  if(v==='reset-tune')for(let i=0;i<9;i++)delete t['ratio'+i]
  save();refreshVehicle();workshopUI()
 }else return false
 return true
}
