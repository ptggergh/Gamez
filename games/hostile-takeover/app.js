import { DAY_MS, OFFLINE_CAP } from './provider.js'
import { icon,btn,nav,options,select,field,esc,num,money,pct,delta,chart,mark,meters,empty } from './ui.js?v=4'
import { industries,products } from './catalog.js'
import { worth } from './economy.js'
import { mapView,mount,unmount,resetMap,projectPlanner } from './map.js'
import { operations,opClick,resetOps,refreshGrid,inspectBusiness,changeBranch } from './operations.js'
import { trading,tradeClick } from './trading.js'
import { reports,reportClick } from './reports.js'

const $=q=>document.querySelector(q)
const sections=[
 ['Company',['home','Overview','home'],['map','City map','city'],['businesses','Businesses','shop'],['properties','Properties','building'],['market','Marketplace','box'],['garage','Automotive','car']],
 ['Operations',['employees','Employees','users'],['plant','Manufacturing','factory'],['logistics','Logistics','truck'],['research','Research','lab']],
 ['Markets',['finance','Finances','bank'],['stocks','Stock market','chart'],['competitors','Competitors','users'],['contracts','Contracts','contract'],['deals','Acquisitions','handshake']],
 ['Intelligence',['news','News','news'],['leaders','Leaderboards','trophy'],['settings','Settings','settings']]
]
const titles=Object.fromEntries(sections.flatMap(([, ...pages])=>pages.map(([k,t])=>[k,t])))
Object.assign(titles,{new:'Start a business',detail:'Business report'})
const pop=$('#pop'),note=$('#toast')
let provider,local,leaveWorld,dialogRevision
let page='home',s,me,actor,active=false,tour=false,slots=[],busy=false,timer,noticeTimer,loading=false,frozen=false,importSlot,hiddenAt=0,automatic=false
const prefs={scale:100,density:'Comfortable',lite:(navigator.hardwareConcurrency||8)<=4,color:false}
try{Object.assign(prefs,JSON.parse(localStorage.getItem('gamez.ht.display')||'{}'))}catch{}
function applyDisplay(){
 const root=document.documentElement
 root.classList.toggle('compact',prefs.density==='Compact')
 root.classList.toggle('lite',prefs.lite)
 root.classList.toggle('cb',prefs.color)
 root.style.fontSize=14*prefs.scale/100+'px'
}
applyDisplay()
function toast(message){
 clearTimeout(noticeTimer);(pop.open?pop:document.body).append(note);note.textContent=message;note.hidden=false
 noticeTimer=setTimeout(()=>note.hidden=true,3900)
}
function modal(title,html){
 dialogRevision=s?.revision
 document.body.append(note);note.hidden=true
 pop.innerHTML=`<div class="pophead between"><h2 id="popTitle">${esc(title)}</h2>${btn('dismiss',icon('close'),'','quiet','aria-label="Close dialog"')}</div><div id="popBody">${html}</div>`
 if(!pop.open)pop.showModal()
 pop.scrollTop=0
}
function close(){
 if(pop.open){document.body.append(note);note.hidden=true;pop.close()}
}
pop.oncancel=e=>{e.preventDefault();close()}
pop.onclick=e=>{if(e.target===pop){const r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}}
const context=()=>({state:s,me,actor,send,go,render,money,pct,esc,chart,toast,modal,close,icon,latest:()=>s,lite:prefs.lite})
async function send(command){
 if(busy)return false
 if(!local&&pop.open&&dialogRevision!==s.revision){
   close();toast('The market changed. Review the latest terms before confirming.');return false
 }
 busy=true
 try{await provider.dispatch(command);return true}catch(e){toast(e.message);return false}finally{busy=false}
}
const activeForm=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)
function startTimer(){
 clearInterval(timer)
 if(!local||!provider.speed||!active||frozen)return
 timer=setInterval(async()=>{
   if(!active||document.hidden||busy||pop.open||loading||activeForm()||me.bankrupt||frozen)return
   busy=true;automatic=true
   try{await provider.advance()}catch(e){frozen=true;clearInterval(timer);toast(e.message)}
   finally{busy=false;automatic=false}
 },DAY_MS/provider.speed)
}
function snapshot(state){
 s=state;actor=provider.actor;me=s.companies[actor]
 if(loading||!active)return
 if(automatic&&(pop.open||activeForm())){header();return}
 render()
}
const tickLabel=()=>new Date(provider.savedAt).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})
function header(){
 const speed=provider.speed
 $('#top').innerHTML=`${btn('menu',icon('menu'),'','quiet mobile','aria-label="Navigation"')}<div class="brand"><img src="mark.svg" alt="">HOSTILE TAKEOVER</div>
 <div class="company">${mark(me)}<b>${esc(me.name)}</b></div><span class="cash ${me.cash<0?'bad':'good'}" title="Cash on hand">${money(me.cash)}</span>
 <div class="day">Day ${num(s.day)}</div>${local?`<div class="clock">${[0,1,2,5,10].map(v=>btn('speed',v?v+'×':icon('pause'),v,v===speed?'active':'quiet',`aria-pressed="${speed===v}" title="${v?v+'× speed':'Pause (Space)'}" aria-label="${v?v+' times speed':'Pause'}"`)).join('')}${btn('step',icon('next'),'','quiet','title="Advance one day" aria-label="Advance one day"')}</div>${btn('save',icon('save'),'','quiet fastsave','title="Save game" aria-label="Save game"')}`:''}`
 const news=s.news[0]
 $('#wire').innerHTML=`<span class="label">Business wire</span>${nav('news',esc(news?.title||s.cities[0])+'　 ·　 '+esc(news?.text),'quiet')}<span class="save"><i class="light"></i>　${local?'Saved '+tickLabel():'Connected'}</span>`
}
function rail(){
 $('#rail').innerHTML=sections.map(([title,...links])=>`<div class="label">${title}</div>`+links.map(([p,t,i])=>nav(p,icon(i)+t,(page==='detail'||page==='new'?'businesses':page)===p?'active':'quiet')).join('')).join('')
}
function overview(){
 const firms=s.businesses.filter(b=>b.owner===actor),lots=s.lots.filter(l=>l.owner===actor)
 const city=s.cities[0],population=s.districts.reduce((n,d)=>n+d.population,0),rivals=s.companies.filter(c=>c.id!==actor&&!c.bankrupt&&c.mergedInto==null)
 const history=me.history,change=history.length>1?me.cash-history.at(-2).cash:null
 const started=firms.length||lots.length||s.exchange.cars.some(car=>car.owner===actor)
 const actions=[['new','Start a business','shop',industries.length+' industries'],['map','Find a location','pin',num(s.lots.length)+' properties'],['garage','Trade vehicles','car','Auctions & direct sales'],['market','Buy a business','box','Listed divisions']]
 return meters(['Cash on hand',money(me.cash),change!==null?delta(change)+' today':'Available to invest'],['Net worth',money(worth(s,actor)),lots.length+' properties'],['Daily profit',delta(me.profit),money(me.revenue)+' revenue'],['Team',num(firms.reduce((n,b)=>n+b.staff.length,0)),firms.length+' business locations'])+
 (!started?`<div class="panel hero-panel"><div class="eyebrow">${esc(city)} · ${num(population)} residents</div><h2>Where will you start?</h2><p>${rivals.length} rival companies share this market. Lease a storefront, renovate a property or restore a used car.</p><div class="row">${nav('new',icon('plus')+' Start business','primary')}${nav('map',icon('city')+' Explore city')}</div></div>`:'')+
 `<div class="split"><div class="stack">
 ${started?`<section class="panel stack"><div class="between"><h2>Net worth</h2>${nav('finance','Statements '+icon('arrow'),'quiet')}</div>${chart(history.map(h=>h.worth),138)}
 <div class="between muted small"><span>Day ${history.slice(-90)[0]?.day||1}</span><span>Day ${s.day}</span></div></section>`:''}
 <section class="panel stack"><div class="between"><h2>${firms.length?'Your businesses':'Investment options'}</h2>${firms.length?nav('businesses','View all '+icon('arrow'),'quiet'):''}</div><div>
 ${firms.length?firms.slice(0,5).map(b=>btn('detail',`<span class="row"><span class="bullet">${icon('shop')}</span><span>${esc(b.name)}<br><small class="muted">${b.stock?'Stock '+b.stock+' / '+b.capacity:'Out of stock'}</small></span></span><span>${delta(b.profit)}　›</span>`,b.id,'listrow')).join(''):actions.map(([p,t,i,desc])=>nav(p,`<span class="row"><span class="bullet">${icon(i)}</span><span>${t}<br><small class="muted">${desc}</small></span></span>${icon('arrow')}`,'listrow')).join('')}
 </div></section></div>
 <div class="stack"><section class="panel stack"><div class="between"><h2>Market conditions</h2>${nav('news','News '+icon('arrow'),'quiet')}</div>
 <div class="between small"><span class="muted">Consumer confidence</span><b>${pct(s.confidence)}</b></div>
 <div class="between small"><span class="muted">Price level</span><b>${pct(s.inflation)}</b></div>
 <div class="between small"><span class="muted">Freight costs</span><b>${pct(s.freight)}</b></div>
 ${s.news.slice(0,started?4:2).map(n=>`<article class="article"><div class="label">Day ${n.day}</div><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></article>`).join('')}</section></div></div>`
}
const check=(name,title,v)=>`<label class="row"><input name="${name}" type="checkbox" ${v?'checked':''}>${title}</label>`
const speeds=[[0,'Paused'],[1,'1× · 8 seconds per day'],[2,'2×'],[5,'5×'],[10,'10×']]
function identity(m={}){
 const choices=(name,label,items,selected)=>`<div class="stack"><span class="small muted">${label}</span><div class="row">${items.map((v,i)=>`<label class="swatch"><input type="radio" aria-label="${name} ${v}" name="${name}" value="${esc(v)}" ${selected===v||(!items.includes(selected)&&!i)?'checked':''}><span ${name==='color'?'style="background:'+v+'"':''}>${name==='logo'?esc(v):''}</span></label>`).join('')}</div></div>`
 return field('Company name','name',m.name||'Meridian Group','maxlength="48" required')+`<div class="grid2">${choices('logo','Company mark',['◆','▲','✦','⬢','◈','★'],m.logo)}${choices('color','Corporate color',['#62e6b0','#79bcff','#ffb654','#ee8098','#ad9aff','#e4edf4'],m.color)}</div>`
}
function settings(){
 return `<div class="split"><div class="stack">
 <form class="panel stack" data-act="identity"><h2>Company identity</h2>${identity(me)}<div><button>Save identity</button></div></form>
 <form class="panel stack" data-act="display"><h2>Interface</h2><div class="grid2">${select('Scale','scale',[85,95,100,110,120,130].map(n=>[n,n+'%']),prefs.scale)}${select('Density','density',['Comfortable','Compact'],prefs.density)}</div>${check('lite','Chromebook mode · lighter map and reduced motion',prefs.lite)}${check('color','Blue and orange financial indicators',prefs.color)}<div><button>Apply display settings</button></div></form>
 <div class="panel stack"><h2>World details</h2><p>${esc(s.options.difficulty)} · Seed ${s.seed} · ${esc(s.cities.join(', '))}<br>${num(s.lots.length)} properties · ${num(products.length)} products</p><div>${btn('tour','Start quick guide')}</div></div>
 </div><div class="stack">${local?`<form class="panel stack" data-act="time"><h2>Simulation clock</h2>${select('Speed','speed',speeds,provider.speed)}${check('offline','Run while away',provider.offline)}
 <p class="small">When enabled and running, the economy advances at 1× while away, up to ${OFFLINE_CAP} days. Pause before leaving to freeze time.</p><div><button>Save clock settings</button></div></form>
 <section class="panel stack"><h2>Local saves</h2><p>Slot ${provider.slot} · Saved ${tickLabel()}<br>Changes save in this browser. Export a copy before clearing site data.</p><div class="row">${btn('save','Save now','','primary')}${btn('export','Export save')}${btn('slots','Manage slots')}</div></section>`:''}
 <div class="panel stack"><h2>Session</h2><div class="row">${btn('return',local?'Main menu':'Return to lobby')}<a class="button" href="../../">Back to Gamez</a></div></div></div></div>`
}
function guide(){
 if(!tour||!local)return ''
 const owned=s.businesses.filter(b=>b.owner===actor),intro=owned.length===0,run=!intro&&owned[0].age===0
 const [n,body,action]=intro?[1,'Choose a small operation such as a coffee shop. Compare its forecast with rent and keep cash for inventory.',page==='new'?btn('setup','Plan a coffee shop',industries.find(i=>i.name==='Coffee shop').id):nav('new','Compare industries')]:run?[2,'Advance a day to sell your first goods. Auto-ordering uses cash to replenish stock.',btn('step','Advance one day')]:[3,'Open the report to see costs, stock and customer satisfaction. Use Manage business to try a new price.',btn('finish-tour','View report',owned[0].id)]
 return `<section class="panel row between onboard"><span class="grow"><b>Quick guide · ${n} / 3</b><p class="small">${body}</p></span>${action}${btn('skip-tour','Skip','','quiet')}</section>`
}
function render(){
 if(!active)return
 unmount()
 const main=$('main'),holding=$('#desk'),scroll=holding.scrollTop
 const oldFocus=document.activeElement,wasMap=oldFocus?.id==='map'
 const scrolls=[...main.querySelectorAll('.table-wrap')].map(x=>x.scrollLeft)
 header()
 $('#heading').innerHTML=`<div class="between"><h1>${titles[page]}</h1><div class="row">${page==='detail'||page==='new'?nav('businesses',icon('back')+' Portfolio'):['settings','properties','employees','logistics','contracts','deals'].includes(page)?'':nav('new',icon('plus')+' Start business','primary')}${btn('help',icon('help'),'','quiet','aria-label="Help"')}</div></div>`
 const c=context()
 const html=page==='home'?overview():page==='settings'?settings():page==='map'?mapView(c):
 ['garage','stocks','deals','contracts'].includes(page)?trading(page,c):
 ['finance','competitors','leaders','news'].includes(page)?reports(page,c):operations(page,c)
 main.innerHTML=(me.bankrupt?`<div class="notice between"><b>In receivership</b>${nav('finance','Review recovery options')}</div>`:me.cash<0?`<div class="notice between"><b class="bad">Cash shortfall · ${me.arrears} days in arrears</b>${nav('finance','Review finances')}</div>`:guide())+html
 if(page==='map'){mount(c);if(wasMap)$('#map').focus({preventScroll:true})}
 main.querySelectorAll('.table-wrap').forEach((el,i)=>el.scrollLeft=scrolls[i]||0)
 holding.scrollTop=scroll
}
function go(next,id){
 close();resetOps();page=next
 if(next==='detail')inspectBusiness(id)
 $('#rail').classList.remove('open');rail();$('#desk').scrollTop=0;render()
}


async function refreshSlots(){
 try{slots=(await provider.list()).sort((a,b)=>b.savedAt-a.savedAt)}catch(e){toast('Local saves unavailable. '+e.message)}
}
function modeChoices(){
 return `<nav class="start modes" aria-label="Choose a game mode">
 <a class="button mode solo" href="?mode=single" aria-label="Single Player" aria-describedby="solo-hint">
  ${icon('user')}<span>Single Player<small id="solo-hint">Local saves · Play at your pace</small></span>${icon('arrow')}
 </a>
 <a class="button mode multi" href="?mode=online" aria-label="Multiplayer" aria-describedby="online-hint">
  ${icon('users')}<span>Multiplayer<small id="online-hint">Online · 2–8 players</small></span>${icon('arrow')}
 </a></nav>`
}
function singleChoices(){
 const last=slots[0]
 return `<div class="start">
 ${last?btn('load','Continue · Day '+last.day+icon('arrow'),last.slot,'primary','title="'+esc(last.name)+'"'):''}
 ${btn('create','New company '+icon('plus'),'',last?'':'primary')}
 ${btn('slots','Load game '+icon('save'))}</div>`
}
async function title(){
 active=false;clearInterval(timer);unmount();close()
 $('#game').hidden=true;$('#title').hidden=false
 const single=new URLSearchParams(location.search).get('mode')==='single'
 if(single)await refreshSlots()
 $('#title').innerHTML=`<div class="titlebar"><a class="button" href="${single?'./':'../../'}">${icon('back')} ${single?'Main menu':'Gamez'}</a>${btn('help',icon('help')+' How to play')}</div>
 <div class="intro"><div class="eyebrow">${single?'Single Player':'Corporate strategy'}</div><h1 class="wordmark">Hostile<span>Takeover</span></h1>
 <p>Start with $10,000. Build your company, buy out your rivals and reshape the city.</p>
 ${single?singleChoices():modeChoices()}
 </div><div class="titlefoot"><span><i></i> ${single?'Single Player · Local saves':'Gamez · Strategy'}</span><span>HT 1.0</span></div>`
}
const slotText=n=>{const x=slots.find(o=>o.slot===n);return 'Slot '+n+' · '+(x?x.name+' · Day '+x.day:'Empty')}
async function newGame(){
 await refreshSlots()
 const order=[1,2,3],preferred=order.find(n=>!slots.some(o=>o.slot===n))||1
 modal('Found your company',`<form id="found" data-act="found" class="stack">
 ${identity()}<hr>
 <div class="grid2">${select('Difficulty','difficulty',['Relaxed','Standard','Competitive','Expert','Custom'],'Standard')}${select('Local save','slot',order.map(n=>[n,slotText(n)]),preferred)}</div>
 <p class="small">Start with $10,000 and 8 rivals. Difficulty affects how rivals plan and react.</p>
 <details id="advanced"><summary>World & clock settings</summary><div class="grid2">
 ${field('Starting capital','capital',10000,'type="number" min="1000" max="100000000" required')}
 ${field('AI competitors','ai',8,'type="number" min="0" max="19" required')}
 ${select('AI planning','intelligence',[[0,'Match difficulty'],[1,'Relaxed'],[2,'Standard'],[3,'Competitive'],[4,'Expert']],0)}
 ${select('City size','size',[[8,'Small · 1,152 lots'],[12,'Standard · 2,592 lots'],[16,'Large · 4,608 lots']],12)}
 ${select('Economic volatility','volatility',[[0,'Steady'],[.5,'Low'],[1,'Normal'],[2,'High']],1)}
 ${select('Market complexity','complexity',[[.5,'Simplified'],[1,'Normal'],[2,'Complex']],1)}
 ${select('Bankruptcy rules','bankruptcy',[['recovery','Standard · $3,500 restart'],['strict','Strict · $1,250 restart']],'recovery')}
 ${select('Initial speed','speed',speeds,1)}
 ${field('City seed','seed',crypto.getRandomValues(new Uint32Array(1))[0],'type="number" min="0" max="4294967295" required')}
 ${check('offline','Run while away · up to 30 days',true)}
 </div></details>
 ${check('guide','Show a short interactive guide',true)}
 <button class="primary">Launch company ${icon('arrow')}</button></form>`)
 $('#found').elements.difficulty.onchange=e=>{if(e.target.value==='Custom')$('#advanced').open=true}
}
async function manageSlots(){
 await refreshSlots()
 modal('Local saves',`<div class="stack"><p>Progress is stored in this browser. Import a previously exported Hostile Takeover save into any slot.</p>
 ${[1,2,3].map(n=>{const x=slots.find(o=>o.slot===n);return `<div class="slot stack ${active&&n===provider.slot?'active':''}"><h3>${esc(slotText(n))}</h3>${x?`<div class="muted small">${money(x.cash)} · ${new Date(x.savedAt).toLocaleString()}</div>`:''}
 <div class="row">${x?btn('load','Load',n,'primary'):''}${x?.backup?btn('backup','Restore backup',n):''}${btn('import','Import file',n)}</div></div>`}).join('')}
 ${btn('create','New company')}</div>`)
}
function offlineSummary(){
 const r=provider.report
 if(r)modal('While you were away',`<div class="stack"><p>Day ${r.fromDay} → ${r.toDay} · ${r.days} days simulated${r.days===OFFLINE_CAP?' (offline limit)':''}</p>
 ${meters(['Revenue',money(r.revenue)],['Expenses',money(r.expenses)],['Cash change',delta(r.cashChange)])}
 <p>Debt change ${delta(r.debtChange)} · Inventory ${r.stockChange>=0?'+':''}${r.stockChange} units · Staff ${r.staffChange>=0?'+':''}${r.staffChange}</p>${btn('dismiss','Continue','','primary')}</div>`)
 if(provider.recovered)toast('The primary save was damaged. Your backup was restored.')
}
async function loadGame(fn,guide=false){
 if(loading||busy)return
 loading=true
 try{
  await fn();tour=guide;frozen=false;resetMap();active=true;$('#game').hidden=false;$('#title').hidden=true;go('home');startTimer();offlineSummary()
 }finally{loading=false}
}
function replaceOK(n){
 return !slots.some(o=>o.slot===n)||confirm('Replace '+slotText(n)+' with this world? Export the current save first if you need to keep it.')
}
async function configure(options){
 await provider.configure(options);startTimer()
}
const datas=f=>Object.fromEntries(new FormData(f))
function help(){
 modal('How to play',`<div class="stack">${!active?`<h3>Choose a mode</h3><p>Single Player saves up to three companies in this browser. In Multiplayer, the host creates a room and shares the 12-character invite code. Friends join before the host starts the world. Keep the host access code private.</p>`:''}<h3>Find a foothold</h3><p>Lease a shop from Start business or pick a specific building on the city map. Your first location gets one free worker. Keep enough cash to reorder inventory and cover rent.</p>
 <h3>Follow the money</h3><p>Sales depend on prices, customer income, service, supply and competing stores. Profit counts goods sold. Cash also reflects inventory purchases, debt payments and investments. Use Finances to compare both.</p>
 <h3>Take on your rivals</h3><p>Compete for customers, negotiate supply contracts or acquire a listed division. Other paths include restoring vehicles, building rental property and connecting a factory to a store.</p>
 <h3>Control time</h3><p>${local?'In Single Player, press Space to pause or resume. Use the step button to settle one day. The local clock waits while a dialog is open or a form field has focus. When away, a running clock can advance up to 30 days at 1×.':'The server advances one day per real minute while the room is active. Empty rooms pause.'}</p>
 <p class="small">All companies, markets and money are fictional. ${!active?'Multiplayer saves online. Use the same browser to return to your guest account.':local?'This game uses local saves.':'Online worlds are invite-only. The server controls the clock.'}</p>${active?btn('tour','Start quick guide','','primary'):btn('dismiss','Got it','','primary')}</div>`)
}
async function handle(el){
 const action=el.dataset.act,key=el.dataset.id,id=Number(key)
 if(loading)return
 switch(action){
 case 'dismiss':return close()
 case 'help':return help()
 case 'slots':return manageSlots()
 case 'create':return newGame()
 case 'load':return loadGame(()=>provider.open(id))
 case 'backup':if(confirm('Restore the previous save in slot '+id+'? Your current save becomes the backup.'))await loadGame(()=>provider.open(id,{backup:true}));return
 case 'import':importSlot=id;$('#file').value='';$('#file').click();return
 case 'found':{
   const config=datas(el),slot=+config.slot
   if(!replaceOK(slot))return
   delete config.slot;delete config.guide
   for(const k of ['capital','ai','intelligence','size','volatility','complexity','speed','seed'])config[k]=Number(config[k])
   if(!config.intelligence)delete config.intelligence
   config.offline=el.elements.offline.checked
   return loadGame(()=>provider.create(slot,config),el.elements.guide.checked)
 }
 }
 if(!active)return
 if(action.startsWith('trade-'))return tradeClick(action,el,context())
 if(action.startsWith('rep-'))return reportClick(action,el,context())
 switch(action){
 case 'development':return projectPlanner(context(),id)
 case 'do-development':{
   const x=datas(el)
   if(await send({type:'DEVELOP',district:+el.dataset.district,lot:id,plan:+x.plan,extent:+x.extent,amount:+el.dataset.amount})){
     close();toast('Development complete. List the new space for rent or open a business.')
   }
   return
 }
 case 'go':return go(key)
 case 'menu':$('#rail').classList.toggle('open');return
 case 'speed':return configure({speed:id})
 case 'step':if(!busy){busy=true;try{await provider.advance();startTimer()}finally{busy=false}}return
 case 'save':await provider.save();header();toast('Saved in slot '+provider.slot);return
 case 'return':
   if(!local){active=false;await provider.close();return leaveWorld()}
   await provider.save();history.replaceState(null,'','./');return title()
 case 'export':{
   const a=document.createElement('a'),url=URL.createObjectURL(new Blob([await provider.exportSave()],{type:'application/json'}))
   a.href=url;a.download='Hostile-Takeover-slot-'+provider.slot+'-day-'+s.day+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);return
 }
 case 'identity':if(await send({type:'IDENTITY',...datas(el)}))toast('Company identity updated');return
 case 'display':{
   const f=datas(el);Object.assign(prefs,{scale:+f.scale,density:f.density,lite:!!f.lite,color:!!f.color})
   try{localStorage.setItem('gamez.ht.display',JSON.stringify(prefs))}catch{}
   applyDisplay();render();toast('Display updated');return
 }
 case 'time':await configure({speed:+el.elements.speed.value,offline:el.elements.offline.checked});toast('Clock settings saved');return
 case 'tour':tour=true;return go('home')
 case 'skip-tour':tour=false;render();return
 case 'finish-tour':tour=false;return go('detail',id)
 default:return opClick(action,el,context())
 }
}
function fail(e){console.error(e);toast(e.message||'The action could not be completed.')}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]')
 if(!b){if(!e.target.closest('#rail'))$('#rail').classList.remove('open');return}
 e.preventDefault();handle(b).catch(fail)
})
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.dataset.act)handle(e.target).catch(fail)})
document.addEventListener('input',e=>{if(e.target.closest('#filters'))refreshGrid(e.target)})
document.addEventListener('change',e=>{if(e.target.id==='branch')changeBranch(+e.target.value,context())})
$('#file').onchange=async e=>{
 try{
  const file=e.target.files[0]
  if(!file||!replaceOK(importSlot))return
  if(file.size>32*1024*1024)throw Error('Save exceeds the 32 MB import limit.')
  const text=await file.text()
  await loadGame(()=>provider.importSave(importSlot,text))
 }catch(e){toast(e.message)}
}
document.addEventListener('keydown',e=>{
 if(!active||pop.open||activeForm())return
 if(e.key==='Escape')$('#rail').classList.remove('open')
 if(local&&e.code==='Space'&&!e.repeat&&!e.target.closest('button,a')){e.preventDefault();configure({speed:provider.speed?0:1}).catch(fail)}
})
document.addEventListener('visibilitychange',async()=>{
 if(!active||!local)return
 if(document.hidden){hiddenAt=Date.now();return}
 if(hiddenAt&&Date.now()-hiddenAt>=DAY_MS&&provider.offline&&provider.speed&&!loading){
   hiddenAt=0;loading=true
   try{await provider.open(provider.slot);close();render();offlineSummary();startTimer()}catch(e){fail(e)}finally{loading=false}
 }
 hiddenAt=0
})
export async function boot(dataProvider,worldId,onLeave=()=>location.assign('../../')){
 provider=dataProvider;local=provider.mode==='local';leaveWorld=onLeave
 provider.subscribe(snapshot)
 if(local)return title().catch(fail)
 if(!worldId)throw Error('Select a world from the authenticated lobby.')
 await loadGame(()=>provider.open(worldId))
}
