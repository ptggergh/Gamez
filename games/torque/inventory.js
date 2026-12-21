// A stock or chassis item uses the original car/slot/tier key.
// Replacement-engine parts add the motor ID, so the same tier cannot cross-fit.
function partRef(c,key,i,swap){
 return [c.id,key,i].join('/')+(enginePart(key)&&swap?'/'+swap:'')
}
function motorCode(c,swap){return swap?engines[swap-1][0]:c.code}
function itemName(key,i,swap){
 const name=parts[key].opts[i],kit=motorKits[swap]
 if(!kit||!enginePart(key)||!i)return name
 const [code,layout]=engines[swap-1]
 if(key==='turbo')return kit.induction[i-1][0]
 if(key==='cams')return kit.cam+' · '+name
 if(key==='header')return kit.header+' · '+name
 if(key==='head')return kit.head+' · '+name
 if(['pistons','rods','inject'].includes(key))return name+' × '+layout.slice(1)
 return code+' · '+name
}
function kitCost(key,i,swap){
 if(!i)return 0
 const price=prices[key][i-1]
 const kit=motorKits[swap]
 if(!kit||!enginePart(key))return price
 const premium=key==='turbo'&&kit.induction[i-1][1]===2?1.18:1
 return Math.round(price*kit.price*premium/5)*5
}
function migrateParts(book){
 if(book.stockVersion===2)return
 const next={}
 // Previous saves did not record which engine the parts were bought for.
 // Keep already fitted builds intact, and assign loose kits to the original motor.
 for(const [ref,paid] of Object.entries(book.stock||{})){
  const [id,k,n]=ref.split('/'),c=garage.find(x=>x.id===+id),i=+n
  if(!paid||!c||!i||!parts[k]?.opts[i])continue
  const t=book.builds[id]
  const swap=t?.[k]===i?t.swap:0
  next[partRef(c,k,i,swap)]=typeof paid==='number'?paid:prices[k][i-1]
 }
 book.stock=next;book.stockVersion=2
}
function spareCount(t){return engineKeys.filter(k=>t[k]).length}
function engineNote(t){
 if(partId==='swap'){
  const installed=setup()
  const count=spareCount(installed)
  const code=motorCode(current(),t.swap)
  const label=t.swap!==installed.swap?'Preview · ':'Fitted · '
  const note=free()?'Engine upgrades reset on each swap.':count?count+' engine upgrade'+(count===1?'':'s')+' will move to spare parts.':'No engine upgrades to remove.'
  return `<div class="fitment">${label}${code}<span>${note}</span></div>`
 }
 if(!enginePart(partId))return ''
 const code=motorCode(current(),t.swap)
 return `<div class="fitment">${code} · Compatible parts<span>Fits the ${t.swap?'swapped':'factory'} engine in this car.</span></div>`
}
function optionInfo(key,i,swap){
 if(!i||!swap)return ''
 if(key==='turbo'){
  let [,n,psi]=motorKits[swap].induction[i-1]
  return `<em class="kitDetail">${n===2?'Twin turbos':n?'Single turbo':'Supercharger'} · ${psi} psi at 100%</em>`
 }
 if(key==='ecu')return `<em class="kitDetail">${engines[swap-1][5]+motorKits[swap].rpm*i} rpm limit</em>`
 return ''
}
const resale=amount=>Math.floor(amount*6/10)
function itemFor(ref){
 const paid=profile.stock[ref]
 if(!paid)return null
 const [id,key,n,unit]=ref.split('/'),i=+n,swap=+unit||0
 const c=garage.find(car=>car.id===+id)
 if(!c||!i||!parts[key]?.opts[i])return null
 const tune=profile.builds[id]||baseTune()
 const compatible=ownsCar(c)&&(!enginePart(key)||swap===tune.swap)
 const fitted=compatible&&tune[key]===i
 const name=itemName(key,i,swap)
 return {ref,c,key,i,swap,name,fitted,compatible,price:resale(typeof paid==='number'?paid:prices[key][i-1]),tune}
}
function inventoryItems(){
 return Object.keys(profile.stock).map(itemFor).filter(Boolean)
}
const carsOwned=()=>garage.filter(c=>!!profile.owned[c.id])
const priceSum=items=>items.reduce((a,b)=>a+b.price,0)
function carOffer(c,items){
 const fitted=items.filter(x=>x.c===c&&x.fitted)
 const base=priceOf(c)*7/10
 return {fitted,base,total:base+priceSum(fitted)}
}
function syncGarage(){
 preview=null
 refreshVehicle()
 mode==='garage'?garageUI():workshopUI()
}
let inventoryTab='spares',pendingDeal=null,inventoryFilter=''
function inventory(tab='spares',keep=false){
 if(free()||mode==='race')return
 if(preview)syncGarage()
 pendingDeal=null
 if(!keep)inventoryFilter=''
 inventoryTab=tab
 panelUI('inventory','Inventory',`<div class="row stockHead"><small>Career balance</small><b class="mint">${money(profile.cash)}</b></div>
 <div class="tabs stockTabs" id="stockTabs"></div>
 <input id="stockSearch" aria-label="Filter inventory" placeholder="Search by car, engine or part">
 <div id="stockRows"></div><div id="stockFoot"></div>`)
 overlay.querySelector('.dialog').classList.add('stockDialog')
 $('stockSearch').value=inventoryFilter
 inventoryRows()
}
function inventoryRows(){
 const tab=inventoryTab,all=inventoryItems(),cars=carsOwned()
 const spare=all.filter(p=>!p.fitted),fitted=all.filter(p=>p.fitted)
 $('stockTabs').innerHTML=[['spares','Spare parts',spare.length],['fitted','Fitted',fitted.length],['cars','Cars',cars.length]].map(([id,label,n])=>btn('stocktab '+id,label+' · '+n,tab===id?'on':'')).join('')
 const match=s=>inventoryFilter.toLowerCase().trim().split(/\s+/).every(q=>s.toLowerCase().includes(q))
 const rows=$('stockRows'),foot=$('stockFoot')
 if(tab==='cars'){
  rows.innerHTML=cars.filter(c=>match(c.year+' '+c.make+' '+c.model+' '+motorCode(c,profile.builds[c.id]?.swap))).map(c=>{
   const offer=carOffer(c,all),t=profile.builds[c.id]||baseTune()
   const sell=cars.length>1?btn('sellcar '+c.id,'Sell '+money(offer.total),'offerBtn'):'<small>Last car</small>'
   return `<div class="stockRow"><i style="background:${t.paint||c.color}"></i><div><small>${c.year} ${c.make}</small><h4>${c.model}</h4><span>${motorCode(c,t.swap)} · ${spec(c,t).hp} HP · ${mods(t)} mods</span></div><div class="itemActions">${current()===c?'<small>In use</small>':btn('drivecar '+c.id,'Drive','fitBtn')}${sell}</div></div>`
  }).join('')||'<p>No matching cars.</p>'
  foot.innerHTML='<p>Offers include 70% of the car price and 60% of fitted upgrades. Keep one car to race. Spare parts stay in your inventory.</p>'
  return
 }
 const visible=(tab==='spares'?spare:fitted).filter(x=>match([x.name,parts[x.key].name,x.c.year,x.c.make,x.c.model,enginePart(x.key)?motorCode(x.c,x.swap):''].join(' ')))
 visible.sort((a,b)=>Number(b.c===current())-Number(a.c===current())||a.c.id-b.c.id)
 rows.innerHTML=visible.map(x=>{
  const {ref,c,key,swap,price,name}=x
  const tag=enginePart(key)?' · '+motorCode(c,swap)+(swap?' swap':' factory'):''
  const action=x.fitted?btn('unfit '+ref,'Remove','fitBtn'):(x.compatible?btn('refit '+ref,'Fit','fitBtn'):'')+btn('sellpart '+ref,'Sell '+money(price),'offerBtn')
  const unavailable=x.compatible?'':ownsCar(c)?' · Fit engine first':' · Car sold'
  return `<div class="stockRow"><i style="background:${c.color}"></i><div><small>${parts[key].name}${tag}</small><h4>${name}</h4><span>${c.year} ${c.make} ${c.model}${unavailable}</span></div><div class="itemActions">${action}</div></div>`
 }).join('')||`<div class="emptyStock">${icon('wrench',26)}<h4>${inventoryFilter?'No matches':tab==='spares'?'No spare parts':'No upgrades fitted'}</h4><p>${inventoryFilter?'Try another search.':tab==='spares'?'Old parts appear here after an upgrade or engine swap. You can also remove an upgrade from the Fitted tab.':'Buy upgrades in the workshop to add them here.'}</p></div>`
 foot.innerHTML=tab==='spares'?`<div class="row"><p>Parts sell for 60% of what you paid.</p>${visible.length>1?btn('sellgroup','Sell '+visible.length+' · '+money(priceSum(visible)),'offerBtn'):''}</div>`:'<p>Remove an upgrade to return that slot to stock. Then sell it under Spare parts.</p>'
 foot.dataset.refs=visible.map(x=>x.ref).join(' ')
}

function quoteSale(type,selection){
 if(free()||mode==='race')return null
 if(type==='car'){
  const cars=carsOwned(),c=cars.find(car=>car.id===+selection)
  if(!c||cars.length<2)return null
  const {fitted,base,total}=carOffer(c,inventoryItems())
  const description=`<div class="ledger"><span>Car · 70%</span><b>${money(base)}</b></div>
  <div class="ledger"><span>Fitted upgrades · ${fitted.length}</span><b>${money(total-base)}</b></div>
  <p>This sells the car and its fitted upgrades. Your spare parts and race records stay with you. Buying this car again gives you a stock car.</p>`
  return {type,selection,c,refs:fitted.map(x=>x.ref),total,title:c.year+' '+c.make+' '+c.model,description}
 }
 if(type!=='parts'||!Array.isArray(selection)||!selection.length)return null
 const refs=Array.from(new Set(selection)),items=refs.map(itemFor)
 if(items.some(x=>!x||x.fitted))return null
 const first=items[0],title=items.length===1?first.name:items.length+' spare parts'
 const description=`<div class="saleList">${items.map(x=>`<div class="ledger"><span>${x.c.model} · ${x.name}<small>${parts[x.key].name} ${enginePart(x.key)?'· '+motorCode(x.c,x.swap):''}</small></span><b>${money(x.price)}</b></div>`).join('')}</div>
 <p>Sold parts leave your inventory. You can buy them again at the regular price.</p>`
 return {type,selection,refs,total:priceSum(items),title,description}
}
function askSale(type,selection){
 if(modal!=='inventory')return
 const q=quoteSale(type,selection)
 if(!q)return
 pendingDeal=q
 panelUI('deal',type==='car'?'Sell car?':'Confirm sale',`<h3>${q.title}</h3>${q.description}
 <div class="receipt"><div><small>Sale price</small><b>+${money(q.total)}</b></div><div><small>New balance</small><b>${money(profile.cash+q.total)}</b></div></div>
 <div class="row saleBtns">${btn('dealcancel','Cancel','linebtn')+btn('dealconfirm','Sell '+money(q.total),'hot')}</div>`)
}
function finishSale(){
 if(modal!=='deal'||!pendingDeal||free()||mode==='race')return
 const {type,selection,refs,total}=pendingDeal
 const q=quoteSale(type,selection)
 if(!q||total!==q.total||refs.join('|')!==q.refs.join('|'))return inventory(inventoryTab)
 pendingDeal=null
 if(!recordCash(total,'Sold · '+q.title))return
 for(const ref of refs)delete profile.stock[ref]
 if(q.c){
  delete profile.builds[q.c.id];delete profile.owned[q.c.id]
  if(!profile.owned[garage[profile.lastOwned].id])profile.lastOwned=garage.indexOf(carsOwned()[0])
  if(current()===q.c)profile.index=profile.lastOwned
 }
 preview=null;save();syncGarage()
 inventory(inventoryTab,true);notify('Sale complete · +'+money(total))
}
let pendingMotor=null
function moveItem(ref,remove,confirmed=false){
 if(free()||mode==='race'||(confirmed?modal!=='motorChange':modal!=='inventory'))return
 const x=itemFor(ref)
 if(!x?.compatible||x.fitted!==remove)return
 const {c,key,i,tune}=x
 if(key==='swap'&&!confirmed){
  pendingMotor={ref,remove}
  panelUI('motorChange','Change engine?',`<h3>${c.make} ${c.model}</h3><p>${motorCode(c,tune.swap)} → ${motorCode(c,remove?0:i)}</p><p>The new engine starts stock. The previous engine upgrades go to Spare parts. Launch RPM, boost and the auto shift point reset.</p><div class="row saleBtns">${btn('dealcancel','Cancel','linebtn')+btn('motorconfirm','Change engine','hot')}</div>`)
  return
 }
 pendingMotor=null
 profile.builds[c.id]=withPart(tune,key,remove?0:i)
 save();syncGarage();inventory(inventoryTab,true)
 notify(x.name+(remove?' removed':' fitted'))
}
function inventoryActions(v,k){
 if(v==='inventory')inventory(k||'spares')
 else if(v==='stocktab'&&modal==='inventory')inventory(k)
 else if(v==='sellcar')askSale('car',k)
 else if(v==='sellpart')askSale('parts',[k])
 else if(v==='sellgroup'&&modal==='inventory'&&inventoryTab==='spares')askSale('parts',$('stockFoot').dataset.refs.split(' '))
 else if(v==='dealconfirm')finishSale()
 else if(v==='dealcancel')inventory(inventoryTab,true)
 else if(v==='drivecar'&&modal==='inventory'){
  const i=garage.findIndex(c=>c.id===+k&&ownsCar(c))
  if(i>=0){choose(i);menu()}
 }
 else if(v==='refit'||v==='unfit')moveItem(k,v==='unfit')
 else if(v==='motorconfirm'&&pendingMotor)moveItem(pendingMotor.ref,pendingMotor.remove,true)
 else return false
 return true
}
