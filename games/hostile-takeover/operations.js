import {industries as types,products,sectors,technologies} from './catalog.js'
import {value,quote,report,defaults,upgradeCost,freightRate} from './economy.js'
import {esc,icon,btn,nav,options,select,field,table,num,money,pct,chart,metric,meters,empty,delta,tone} from './ui.js'
import {lotInfo,focusLot} from './map.js'
import {procurementPage,procurementClick} from './procurement.js'

const find=(s,id)=>s.businesses.find(b=>b.id===id)
const mine=c=>c.state.businesses.filter(b=>b.owner===c.actor)
const kind=b=>types[b.industry]
const factory=i=>['factory','farm','extract'].includes(i.kind)
const amount=(title,name,v,min,max)=>field(title,name,v,`type="number" min="${min}" max="${max}" required`)
const toggle=(name,label,on)=>`<label class="row"><input type="checkbox" name="${name}" ${on?'checked':''}>${label}</label>`
const details=b=>btn('detail',esc(b.name)+' '+icon('arrow'),b.id,'quiet')
const choices=c=>mine(c).map(b=>[b.id,b.name])
const listStats=rows=>rows.map(([k,v])=>`<div class="between small"><span class="muted">${k}</span><b>${v}</b></div>`).join('')
let filter={},offset=0,desk='listings',site=null,branch=null,firm=null,catalog='All sectors',grid=null
export function resetOps(){filter={};offset=0;desk='listings';site=branch=firm=null;catalog='All sectors';grid=null}
export function inspectBusiness(id){firm=id}
function database(raw,head,columns,filterBy=[],sorts=[],placeholder='Search',prefix=''){
 grid=()=>{
  const search=(filter.query||'').trim().toLowerCase()
  let rows=raw.filter(item=>(!search||item.search.toLowerCase().includes(search))&&filterBy.every(([name,,opts])=>!filter[name]||String(item[name])===filter[name]))
  const sorter=sorts.find(([name])=>filter.sort===name)||sorts[0]
  if(sorter)rows.sort(sorter[1])
  if(offset>=rows.length)offset=0
  return table(head,rows.slice(offset,offset+30).map(columns))+`<div class="between small muted">${rows.length?num(offset+1)+'–'+num(Math.min(rows.length,offset+30))+' of ':''}${num(rows.length)} results <div class="row">${btn('page','Previous',-1,'tiny',offset?'':'disabled')}${btn('page','Next',1,'tiny',offset+30>=rows.length?'disabled':'')}</div></div>`
 }
 return `<section class="panel stack">${prefix}<div class="row filterbar" id="filters">
 <label class="search">${placeholder}<input name="query" type="search" placeholder="Type to filter…" value="${esc(filter.query)}"></label>
 ${filterBy.map(([name,label,arr])=>select(label,name,[['','All'],...arr],filter[name])).join('')}
 ${sorts.length?select('Sort by','sort',sorts.map(([name])=>name),filter.sort):''}
 </div><div id="records" class="stack">${grid()}</div></section>`
}
export function refreshGrid(el){
 if(!grid)return
 if(el){filter[el.name]=el.value;offset=0}
 document.querySelector('#records').innerHTML=grid()
}
const vacant=(l,a)=>l.built&&l.business==null&&(l.owner==null||l.owner===a||l.listed)
function estate(c){
 const {state:s,actor:a}=c
 const owned=s.lots.filter(l=>l.owner===a)
 return meters(['Owned properties',num(owned.length)],['Portfolio',money(owned.reduce((x,l)=>x+l.price,0))],['Listed to rent',owned.filter(l=>l.listed).length],['Regions',s.cities.length+' / 4'])+
 `<div class="between">${nav('map',icon('city')+' Open map')}${s.cities.length<4?btn('expand','Enter new region · $250,000'):''}</div>`+
 database(s.lots.map(l=>({...l,status:l.owner===a?'Owned':l.owner==null?'For sale':'Rival',use:!l.built?'Land':l.business!=null?'Occupied':l.listed?'For rent':'Vacant',search:l.name+' '+s.districts[l.district].name+' '+l.zone})),
 ['Property','District','Area','Traffic','Rent / day','Price','Status',''],l=>[btn('view-lot',esc(l.name),l.id,'quiet'),esc(s.districts[l.district].name),l.size+' m²',l.traffic.toFixed(2)+'×',l.rent?money(l.rent):'—',money(l.price),l.status+' · '+l.use,btn('lot','Inspect',l.id)],
 [['status','Owner',['Owned','For sale','Rival']],['use','Use',['Vacant','Land','For rent','Occupied']],['district','District',s.districts.map(d=>[d.id,d.name])]],
 [['Portfolio first',(x,y)=>Number(y.owner===a)-Number(x.owner===a)||x.id-y.id],['Lowest price',(x,y)=>x.price-y.price],['Lowest rent',(x,y)=>(x.rent||Infinity)-(y.rent||Infinity)],['Highest traffic',(x,y)=>y.traffic-x.traffic],['Largest area',(x,y)=>y.size-x.size]],'Address or zone')
}
function industryList(c){
 return `<div class="between"><p>Choose an industry to compare sites and see a full opening quote.</p>${site!=null?btn('anywhere','Clear site · '+esc(c.state.lots[site].name)):''}</div>`+
 database(types.map(i=>({...i,search:i.name+' '+i.input+' '+i.output+' '+i.sector+' '+i.kind})),
 ['Industry','Sector','Input → output','Crew','Base cost',''],i=>[`<b>${esc(i.name)}</b>`,i.sector,i.input+' → '+i.output,i.staff,money(i.cost),btn('setup','Plan opening',i.id,'tiny primary')],
 [['sector','Sector',sectors]], [['Lowest cost',(a,b)=>a.cost-b.cost],['Name',(a,b)=>a.name.localeCompare(b.name)],['Smallest team',(a,b)=>a.staff-b.staff]],'Search '+types.length+' industries')
}
function supplyMarket(c){
 const {state:s,actor:a}=c
 let head=`<div class="row">${[['listings','Businesses for sale'],['surplus','Equipment & bulk'],['goods','Commodities'],['products','Products']].map(([k,v])=>btn('market-tab',v,k,k===desk?'active':'')).join('')}${nav('properties','Properties '+icon('arrow'),'quiet')}${nav('garage','Vehicles '+icon('arrow'),'quiet')}</div>`
 if(desk==='surplus')return head+procurementPage(c)
 if(desk==='products')return head+database(products.map(p=>({...p,sector:types[p.industry].sector,search:p.name+' '+types[p.industry].name})),
 ['Product','Industry','Quality','Base wholesale','Base retail','Storage',''],p=>[p.name,types[p.industry].name,p.quality,money(p.wholesale),money(p.retail),p.storage,btn('product','Inspect',p.id)],
 [['sector','Sector',sectors],['tier','Tier',['Budget','Standard','Premium','Luxury']]], [['Catalog',(a,b)=>a.id-b.id],['Lowest cost',(a,b)=>a.wholesale-b.wholesale],['Best quality',(a,b)=>b.quality-a.quality]],num(products.length)+' products')
 if(desk==='goods')return head+database(Object.entries(s.markets).map(([k,m])=>({...m,search:k,change:m.price-(m.history.at(-8)||m.history[0]||1)})),
 ['Commodity','Price index','Change · 7d','Demand','Supply',''],m=>[`<b>${esc(m.search)}</b>`,pct(m.price),`<span class="${tone(m.change)}">${m.change>0?'+':''}${+(m.change*100).toFixed(2)} pts</span>`,pct(m.demand),pct(m.supply),btn('commodity','History',m.search)],
 [],[['Biggest moves',(a,b)=>Math.abs(b.change)-Math.abs(a.change)],['Price index',(a,b)=>b.price-a.price],['Name',(a,b)=>a.search.localeCompare(b.search)]],'Commodity')
 const listings=s.businesses.filter(b=>b.forSale&&b.owner!==a)
 if(!listings.length)return head+empty('No businesses listed today','Rivals list divisions as their finances change. You can also make a direct offer for a corporation.',nav('deals','Acquisitions')+nav('new','Start a business','primary'))
 return head+database(listings.map(b=>({...b,sector:kind(b).sector,search:b.name+' '+kind(b).name})),['Listing','Industry','Seller','Daily profit','Valuation','Asking',''],b=>[esc(b.name),kind(b).name,esc(s.companies[b.owner].name),delta(b.profit),money(value(s,b)),money(b.forSale),btn('purchase','Review',b.id)],[['sector','Sector',sectors]],[['Lowest ask',(x,y)=>x.forSale-y.forSale],['Daily profit',(x,y)=>y.profit-x.profit]],'Find a business')
}
function portfolio(c,onlyPlants=false){
 const {state:s}=c,all=mine(c).filter(b=>!onlyPlants||factory(kind(b)))
 const total=k=>all.reduce((v,b)=>v+b[k],0)
 if(!all.length)return empty(onlyPlants?'Build a production chain':'Open your first business',onlyPlants?'Farms, extraction sites and factories turn inputs into goods. Route output to another location or sell it on the open market.':'Compare industries and rent a site. You can work at the oldest location, saving one wage each day.',(onlyPlants?btn('factories','View manufacturing',0,'primary'):nav('new','Start business','primary'))+nav('market','Browse listings'))
 return meters([onlyPlants?'Production sites':'Locations',all.length],['Revenue',money(total('revenue'))],['Daily profit',delta(total('profit'))],[onlyPlants?'Output':'Customers',num(total(onlyPlants?'output':'customers'))])+
 (onlyPlants?`<div class="between"><p>Inputs take time to process. Finished stock follows your delivery routes.</p>${nav('logistics','Manage routes')}</div>`:'')+
 database(all.map(b=>({...b,sector:kind(b).sector,search:b.name+' '+kind(b).name})),['Location','Industry',onlyPlants?'In process':'Staff','Stock',onlyPlants?'Units made':'Sales','Daily profit',''],b=>[details(b),kind(b).name,onlyPlants?b.pipeline.length:b.staff.length,`<span class="${b.stock?'':'bad'}">${b.stock} / ${b.capacity}</span>`,onlyPlants?b.output:money(b.revenue),delta(b.profit),btn('manage','Manage',b.id)],[['sector','Sector',sectors]],[['Oldest',(a,b)=>b.age-a.age],['Best profit',(a,b)=>b.profit-a.profit],['Worst profit',(a,b)=>a.profit-b.profit]],'Business name')
}
function profile(c){
 const {state:s}=c,b=mine(c).find(b=>b.id===firm)
 if(!b)return portfolio(c)
 const i=kind(b),l=s.lots[b.lot],p=products[b.product],q=report(s,b),fin=b.breakdown||q
 const competitors=s.businesses.filter(o=>o.id!==b.id&&kind(o).output===i.output)
 return `<section class="panel stack"><div class="between"><div><div class="label">${i.name} · ${esc(l.name)}</div><h2>${esc(b.name)}</h2></div>
 <div class="row">${btn('view-lot',icon('pin')+' Map',b.lot)}${btn('manage','Manage business',b.id,'primary')}</div></div>
 <div class="row">${btn('order','Order stock',b.id)}${btn('team','Staff · '+b.staff.length,b.id)}${btn('listing',b.forSale?'Listed · '+money(b.forSale):'List for sale',b.id)}${btn('close-biz','Close business',b.id,'danger')}</div></section>
 ${meters(['Revenue',money(b.revenue)],['Expenses',money(b.expenses)],['Profit',delta(b.profit)],['Margin',b.revenue?pct(b.profit/b.revenue):'—'])}
 <div class="split"><section class="panel stack"><div class="between"><h2>Daily profit</h2><span class="tag">${b.age} days open</span></div>${chart(b.history.map(h=>h.profit),135)}
 <div class="between"><span>Forecast for tomorrow</span><b>${delta(q.profit)}</b></div><p class="small">Estimate at today’s prices with available staff and sufficient inventory. Production delays and shortages can change sales.</p><hr>
 ${listStats([['Market share',num(b.share)+'%'],['Customers',num(b.customers)],['Satisfaction',num(b.satisfaction)+'%'],['Staff productivity',num(b.productivity)+'%'],['Brand loyalty',num(b.brand)+'%'],['Sale valuation',money(value(s,b))]])}
 </section><section class="panel stack"><div class="between"><h2>${esc(p.name)}</h2><span class="tag">${b.stock} / ${b.capacity}</span></div>
 <div class="progress"><i style="width:${b.stock/b.capacity*100}%"></i></div>
 ${listStats([['Unit cost / price',money(q.wholesale)+' / '+money(q.retail)],['Automatic orders',b.auto?'On':'Off'],['Unsold input value',money(b.inventoryCost)],['Pending batches',b.pipeline.length],['Units awaiting shipment',b.staged?.units||0],['Units delivered internally',b.routed],['Equipment / fixtures / storage',[b.condition?.equipment??100,b.condition?.interior??100,b.condition?.storage??100].map(v=>num(v)+'%').join(' / ')]])}
 ${b.stock||b.staged?btn('clear','Clear stock · '+money(Math.floor((b.inventoryCost+(b.staged?.cost||0))*.69)),b.id):'<span class="bad">No stock on hand</span>'}
 <hr><h3>${b.breakdown?'Latest costs':'Forecast costs'}</h3>
 ${listStats([['Rent',money(fin.rent)],['Wages',money(fin.payroll)],['Power & maintenance',money(fin.power+fin.maintenance)],['Storage & overhead',money(fin.carrying+fin.overhead-(fin.management||0))],['Multi-site management',money(fin.management||0)],['Advertising',money(b.ads)],['Goods sold',money(fin.goods??q.units*q.wholesale)]])}
 <p class="small">Management costs rise with each location. Regional managers and executives reduce the cost at their own branch.</p>
 </section></div>
 <section class="panel stack"><h2>Competing for ${esc(i.output)}</h2>${competitors.length?table(['Business','District','Price','Sales','Satisfaction'],competitors.slice(0,18).map(o=>[esc(o.name),esc(s.districts[s.lots[o.lot].district].name),money(report(s,o).retail),money(o.revenue),num(o.satisfaction)+'%'])):'<p>No other corporate locations currently sell this output.</p>'}</section>`
}
function workforce(c){
 const {state:s}=c,b=mine(c).find(b=>b.id===branch)||mine(c)[0]
 if(!b)return empty('Hire a team','Open a location first. You can recruit, train and delegate pricing to managers here.',nav('new','Plan opening','primary'))
 const row=w=>[`<b>${esc(w.name)}</b><div class="small muted">${esc(w.role)}</div>`,num(w.skill),num(w.reliability),num(w.management)+' · '+esc(w.specialty),money(w.wage)]
 return `<div class="row between">${select('Location','branch',choices(c),b.id,'id="branch"')}<div><b>${kind(b).role}</b> · ${kind(b).staff} recommended · ${money(b.wage)} / day</div>${btn('manage','Set wages',b.id)}</div>
 <section class="panel stack"><h2>Team · ${b.staff.length}</h2>${b===mine(c)[0]?'<p>You also work here at no charge.</p>':''}
 ${b.staff.length?table(['Employee','Skill','Reliability','Management','Expected','Morale',''],b.staff.map(w=>[...row(w),num(w.satisfaction)+'%',`<div class="row">${w.training?'Training · '+w.training+'d':btn('train','Train · $250',w.id,'tiny','data-b="'+b.id+'"')}${btn('fire','Dismiss',w.id,'tiny danger','data-b="'+b.id+'"')}</div>`])):''}</section>
 <section class="panel stack"><h2>Recruitment board</h2><p class="small">Training lasts five days. Skilled workers raise throughput. Rivals can attract skilled staff by offering at least 20% more pay. Delegated branches can recruit for $65 plus the posted wage.</p>
 ${table(['Candidate','Skill','Reliability','Management','Expected',''],s.candidates.slice().sort((a,z)=>Number(z.role===kind(b).role)-Number(a.role===kind(b).role)).map(w=>[...row(w),btn('hire','Hire · $65',w.id,'tiny','data-b="'+b.id+'"')]))}</section>`
}
function logistics(c){
 const {state:s}=c,all=mine(c)
 return `<div class="between"><p>Manage stock limits and connect compatible producers to buyers within your company.</p>${btn('market-tab','Commodity prices','goods')}</div>`+(all.length?all.map(b=>{
  const i=kind(b),q=report(s,b),dest=all.filter(o=>o!==b&&kind(o).input===i.output)
  return `<section class="panel stack"><div class="between">${details(b)}<span>${esc(i.input)} → ${esc(i.output)}</span><span class="tag">${b.stock} / ${b.capacity} units</span></div>
 <div class="between"><p>${b.supplier} · ${money(q.wholesale)} per unit · ${pct(q.availability)} available · Auto-order ${b.auto?'on':'off'}</p><div class="row">${btn('manage','Supplier',b.id)}${btn('order','Order',b.id)}</div></div>
 ${factory(i)?`<form data-act="route" data-id="${b.id}" class="row filterbar">${select('Route production to','route',[['','Open market'], ...dest.map(o=>[o.id,o.name+' · '+s.cities[s.districts[s.lots[o.lot].district].city]+' · '+pct(freightRate(s,b,o))+' freight'])],b.route??'')}<button>Save route</button><span>${b.routed} shipped today · ${money(b.freightPaid||0)} freight</span></form>`:''}</section>`
 }).join(''):empty('No supply routes','Choose an industry to start sourcing goods.',nav('new','Start business','primary')))
}
function laboratory(c){
 const m=c.me
 return `<div class="between"><p>Keep an employee with 40+ skill on your team to run a project.</p>${btn('brand',m.brand?'Brand · '+esc(m.brand):'Create brand')}</div><div class="grid2">${technologies.map(t=>{
  const done=m.research.includes(t.id),active=m.project?.id===t.id
  return `<section class="panel stack"><div class="between"><h2>${t.name}</h2><span class="small muted">${t.days} days</span></div><p class="grow">${t.description}</p>${done?'<b class="good">Completed</b>':active?`<b class="gold">${m.project.remaining} days remaining</b>`:btn('research','Fund · '+money(t.cost),t.id,'',m.project?'disabled':'')}</section>`
 }).join('')}</div>`
}
export function operations(page,c){
 grid=null
 return ({businesses:portfolio,plant:c=>portfolio(c,true),properties:estate,new:industryList,market:supplyMarket,detail:profile,employees:workforce,logistics,research:laboratory})[page](c)
}
export function changeBranch(id,c){branch=id;c.render()}


function shortlist(s,a,i,staff,requested){
 const ranked=[]
 // Take one inexpensive and one high-traffic site per district, then evaluate actual unit economics.
 for(const d of s.districts){
  const n=s.options.size**2,good=s.lots.slice(d.id*n,d.id*n+n).filter(l=>vacant(l,a))
  const rent=l=>l.owner===a?0:l.rent
  for(const score of [l=>-rent(l)+l.traffic*3,l=>l.traffic*Math.sqrt(l.size)*l.condition/(15+rent(l)**.75),l=>l.owner===a?100:l.traffic]){
   const lot=good.reduce((x,y)=>!x||score(y)>score(x)?y:x,null)
   if(lot&&!ranked.some(x=>x.lot===lot))ranked.push({lot,q:quote(s,a,lot.id,i.id,{staff})})
  }
 }
 if(requested!=null&&vacant(s.lots[requested],a)&&!ranked.some(r=>r.lot.id===requested))ranked.push({lot:s.lots[requested],q:quote(s,a,requested,i.id,{staff})})
 return ranked.sort((x,y)=>Number(y.lot.id===requested)-Number(x.lot.id===requested)||y.q.profit-x.q.profit)
}
const getSettings=f=>{
 const args={}
 for(const [key,v] of new FormData(f))args[key]=['supplier','name'].includes(key)?v:Number(v)
 for(const k of ['managed','auto','delivery'])if(f.elements[k])args[k]=f.elements[k].checked
 return args
}
function plan(c,i,b){
 const {state:s,actor:a,me}=c, data=b||defaults(i),staff=Math.max(0,i.staff-(mine(c).length?0:1))
 const lots=b?[]:shortlist(s,a,i,staff,site)
 if(!b&&!lots.length)return c.toast('No vacant buildings. Build on an empty lot first.')
 const upgrades=(title,key)=>select(title,key,[[1,'Basic'],[2,'Enhanced'],[3,'Advanced']].filter(([v])=>v>=data[key]),data[key])
 c.modal(b?'Manage '+b.name:'Open a '+i.name.toLowerCase(),`<form id="plan" data-act="commit-plan" data-id="${b?.id??''}" data-industry="${i.id}" class="stack">
 ${field('Business name','name',b?.name||i.name,'required maxlength="48"')}
 ${b?'':select('Site shortlist · rent per day · floor area','lot',lots.map(({lot:l})=>[l.id,s.districts[l.district].name+' / '+l.name+' · '+(l.owner===a?'Owned':money(l.rent))+' · '+l.size+' m²']),lots[0].lot.id)}
 ${b?'':'<span class="small muted">Shortlist ranked by initial forecast. Choose any other lot from the city map.</span>'}
 <div class="grid2">${select('Product & quality','product',i.products.map(id=>[id,products[id].name]),data.product)}
 ${amount('Price (% of market baseline)','price',data.price,55,200)}</div>
 ${b&&(b.stock||b.pipeline.length||b.staged)?'<p class="small">To change products, clear stock and finish all production batches first.</p>':''}
 <div class="grid3">${b?amount('Advertising / day','ads',data.ads,0,10000):amount('Starting employees','staff',staff,0,2*i.staff+2)}${amount('Daily wage','wage',data.wage,20,500)}${amount('Hours open','hours',data.hours,4,24)}</div>
 <p class="small">${i.staff} recommended · ${esc(i.role)} · ${money(i.wage)} base wage. ${!mine(c).length?'You cover one position.':''}</p>
 <details><summary>Supply, equipment & service</summary><div class="stack">
 <div class="grid2">${select('Supplier','supplier',[['market','Open market'],['local','Local · shorter routes'],['bulk','Bulk · volume discount']],data.supplier)}${amount('Output target (%)','production',data.production,0,150)}
 ${upgrades('Equipment','equipment')}${upgrades('Interior','interior')}${upgrades('Storage','storage')}
 ${select('Service','service',[[1,'Express'],[2,'Standard'],[3,'Personal']],data.service)}
 ${b?'':amount('Advertising / day','ads',data.ads,0,10000)}</div>
 <div class="row">${toggle('auto','Auto-order stock',data.auto)}${toggle('delivery','Delivery service',data.delivery)}${b?toggle('managed','Delegate pricing & recruitment ($65 per hire)',data.managed):''}</div></div></details>
 <div id="estimate" class="notice stack"></div>
 <div class="between"><span class="muted">Cash available · ${money(me.cash)}</span><button class="primary" id="approve"></button></div></form>`)
 const form=document.querySelector('#plan')
 const refresh=()=>{
  const data=getSettings(form),l=s.lots[b?.lot??data.lot],p=products[data.product]
  const q=b?report(s,{...b,...data}):quote(s,a,l.id,i.id,data),cost=b?upgradeCost(b,data):q.cost
  form.querySelector('#estimate').innerHTML=`<div class="between"><b>Estimated daily profit</b><b>${delta(q.profit)}</b></div>
  ${listStats([['Revenue / cost',money(q.revenue)+' / '+money(q.expenses)],['Location fit · rent',q.fit+'% · '+money(q.rent)+'/day'],['Unit cost → selling price',money(q.wholesale)+' → '+money(q.retail)],['Quality · storage',p.quality+'/100 · '+q.capacity+' units'],...(!b?[['Opening inventory',q.stock+' units · '+money(q.stock*q.wholesale)],['Cash after opening',money(me.cash-cost)]]:[])])}
  <p class="small">${!b?'Includes opening stock, four days of rent, hiring and equipment. ':''}Forecast assumes enough stock. Demand and costs can change.</p>`
  form.querySelector('#approve').textContent=(b?'Apply changes':'Open business')+(cost?' · '+money(cost):'')
 }
 form.oninput=refresh;refresh()
}
export async function opClick(action,el,c){
 if(['supply-location','review-surplus','buy-surplus'].includes(action))return procurementClick(action,el,c)
 const id=Number(el.dataset.id),key=el.dataset.id,{state:s,actor:a,me,send,modal,close,render,go,toast}=c
 const b=find(s,id),l=s.lots[id]
 const command=(type,args={})=>send({type,business:id,...args})
 const finish=async(cmd,msg)=>{if(await send(cmd)){close();toast(msg);return true}}
 const confirm=(title,body,act,label,extra='')=>modal(title,`<div class="stack"><p>${body}</p><div class="row">${btn(act,label,id,'primary',extra)}${btn('dismiss','Cancel')}</div></div>`)
 const sub=()=>Object.fromEntries(new FormData(el))
 switch(action){
 case 'page':offset=Math.max(0,offset+30*id);refreshGrid();return
 case 'market-tab':go('market');desk=key;filter={};offset=0;render();return
 case 'factories':go('new');filter.sector='Manufacturing';render();return
 case 'anywhere':site=null;render();return
 case 'open-at':go('new');site=id;render();return
 case 'setup':return plan(c,types[id])
 case 'manage':return plan(c,kind(b),b)
 case 'commit-plan':{
  const settings=getSettings(el),editing=key!==''
  if(await finish(editing?{type:'MANAGE',business:id,...settings}:{type:'OPEN',industry:+el.dataset.industry,...settings},editing?'Business updated':'Business opened')){
    if(!editing){const opened=c.latest().lots[settings.lot].business;go('detail',opened)}
  }return
 }
 case 'detail':go('detail',id);return
 case 'lot':return modal('Property details',lotInfo(s,a,id))
 case 'view-lot':focusLot(s,id);go('map');return
 case 'population':{
   const d=s.districts[id];return modal(d.name+' · Households',`<div class="stack"><p>${num(d.population)} residents, grouped by occupation. Sector preferences respond to local businesses and service.</p>
   ${table(['Households','Count','Income','Savings','Employed','Preference'],d.households.map(h=>[esc(h.occupation),num(h.count),money(h.income),money(h.savings),h.employment+'%',esc(h.preference)]))}</div>`)
 }
 case 'property':{
  const type=el.dataset.type
  if(['SELL_LOT','BUY_LOT','RENOVATE','BUILD'].includes(type))return confirm(esc(l.name),type==='SELL_LOT'?'The building leaves your portfolio. Any business you run here will start paying rent.':type==='BUY_LOT'?'The property becomes yours. Daily property tax is '+money(l.tax)+'. Occupants stay in place.':'Construction costs are paid immediately. Local investment can improve district values.','approve-property',esc(el.textContent),'data-type="'+type+'"')
  return finish({type,lot:id},'Rental listing updated')
 }
 case 'approve-property':return finish({type:el.dataset.type,lot:id},'Property updated')
 case 'expand':return confirm('Expand to a new region','Open 18 more districts to every company. Regional assets share the same treasury.','do-expand','Pay $250,000')
 case 'do-expand':return finish({type:'EXPAND'},'Region opened')
 case 'product':{
  const p=products[id],i=types[p.industry]
  return modal(p.name,`<div class="stack"><h3>${i.name}</h3>${listStats([['Base production cost',money(p.cost)],['Wholesale → retail',money(p.wholesale)+' → '+money(p.retail)],['Quality',p.quality+'/100'],['Storage',p.storage+' per unit'],['Time to produce',p.time+' days'],['Shipping',money(p.shipping)],['Durability',p.durability+' days'],['Demand',pct(p.demand)],['Recognition',p.recognition+'%']])}${btn('setup','Plan opening',i.id,'primary')}</div>`)
 }
 case 'commodity':{
  const m=s.markets[key];return modal(key+' · Price index',`<div class="stack"><h2>${pct(m.price)} of base price</h2>${chart(m.history)}<p>${esc(m.reason)}</p>
  <h3>Producers</h3><p>${types.filter(i=>i.output===key).map(i=>i.name).join(', ')||'Regional suppliers'}</p>
  <h3>Buyers</h3><p>${types.filter(i=>i.input===key).map(i=>i.name).join(', ')||'Households'}</p></div>`)
 }
 case 'purchase':return confirm('Acquire '+b.name,esc(kind(b).name)+' · '+esc(s.lots[b.lot].name)+'. Buy the division with its stock and '+b.staff.length+' employees. Real estate stays with the current landlord. Estimated value '+money(value(s,b))+'.','buy-division','Purchase · '+money(b.forSale),'data-amount="'+b.forSale+'"')
 case 'buy-division':if(await finish({type:'BUY_BUSINESS',business:id,amount:+el.dataset.amount},'Acquisition complete'))go('detail',id);return
 case 'listing':return modal('Sell division',`<form data-act="list" data-id="${id}" class="stack">${amount('Asking price · zero removes the listing','amount',b.forSale||value(s,b),0,1e12)}<p>A buyer can accept the posted price immediately. Land stays in your portfolio.</p><button class="primary">Update listing</button></form>`)
 case 'list':return finish({type:'LIST',business:id,amount:+sub().amount},'Listing updated')
 case 'clear':return confirm('Liquidate inventory','Recover 69% of inventory cost and pause automatic restocking. Orders already in production will finish.','do-clear','Clear stock')
 case 'do-clear':return finish({type:'CLEAR',business:id},'Inventory cleared')
 case 'close-biz':return confirm('Close '+b.name,'Liquidate equipment and stock at a discount, dismiss all staff and vacate the premises. This cannot be undone.','do-close','Close permanently')
 case 'do-close':if(await finish({type:'CLOSE',business:id},'Business closed'))go('businesses');return
 case 'order':{
  if(b.capacity<=b.stock)return toast('Storage is full.')
  const unit=report(s,b).wholesale,max=b.capacity-b.stock
  modal('Order stock · '+b.name,`<form data-act="purchase-stock" data-id="${id}" class="stack"><p>${esc(kind(b).input)} · ${money(unit)} per unit · ${max} spaces available</p>${amount('Units','quantity',Math.max(1,Math.min(max,Math.floor(me.cash/unit))),1,max)}<button class="primary"></button></form>`)
  const f=document.querySelector('[data-act="purchase-stock"]');f.oninput=()=>f.querySelector('button').textContent='Buy · '+money(+f.elements.quantity.value*unit);f.oninput();return
 }
 case 'purchase-stock':return finish({type:'ORDER',business:id,quantity:+sub().quantity},'Inventory delivered')
 case 'route':return command('MANAGE',{route:sub().route===''?null:+sub().route})
 case 'team':go('employees');branch=id;render();return
 case 'hire':case 'train':if(await send({type:action.toUpperCase(),employee:id,business:+el.dataset.b}))toast(action==='hire'?'Employee hired':'Training started');return
 case 'fire':return confirm('Dismiss employee','This worker will leave your payroll immediately.','do-fire','Dismiss','data-b="'+el.dataset.b+'"')
 case 'do-fire':return finish({type:'FIRE',employee:id,business:+el.dataset.b},'Employee dismissed')
 case 'research':return send({type:'RESEARCH',id:key})
 case 'brand':return modal('Product brand',`<form data-act="save-brand" class="stack">${field('Brand name','name',me.brand||me.name,'required maxlength="48"')}<button class="primary">Save brand</button></form>`)
 case 'save-brand':return finish({type:'BRAND',name:sub().name},'Brand updated')
 }
}
