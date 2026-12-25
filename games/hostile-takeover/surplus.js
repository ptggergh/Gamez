import {industries} from './catalog.js'
import {report,upgradeCost} from './economy.js'

const equipment={
  factory:'Industrial machinery',farm:'Agricultural equipment',extract:'Excavator & loader',construction:'Construction equipment',
  service:'Service equipment',warehouse:'Forklift & conveyor',food:'Commercial kitchen',retail:'Retail equipment',
  dealer:'Showroom lifts',freight:'Fleet equipment',broker:'Office equipment',digital:'Office workstations',
  rental:'Facility equipment',luxury:'Display equipment',online:'Order processing line'
}
const dealers=['Waypost Surplus','Iron Row','Keel Industrial','High Street Supply','Parkway Resale','Coastline Wholesale']
const groups={equipment:'Equipment',interior:'Fixtures',storage:'Storage',stock:'Bulk inventory'}

// One advertised lot per category per city, available to every company.
// Derivation from the world seed makes offer IDs stable across save/load,
// even while market prices and available storage change during the week.
function sample(s,key) {
  let hash=s.seed>>>0
  for(const char of key)hash=Math.imul(hash^char.charCodeAt(0),16777619)
  hash=Math.imul(hash^(hash>>>15),2246822507)
  return (hash^(hash>>>13))>>>0
}
export function procurement(s,b) {
  const i=industries[b.industry], d=s.districts[s.lots[b.lot].district]
  const labels={
    equipment:equipment[i.kind]||'Trade equipment',
    interior:i.sector+' fixtures',
    storage:['food','farm'].includes(i.kind)?'Cold room':'Warehouse racking',
    stock:i.input
  }
  const cycle=Math.floor((s.day-1)/7)
  const matches=[]
  for(const [part,label] of Object.entries(labels)) {
    if(part!=='stock'&&b[part]===3)continue
    const id=[cycle,d.city,part,label].join('/')
    if(s.taken?.includes(id))continue
    const hash=sample(s,id)
    const source=s.districts[d.city*18+hash%18]
    const dealer=dealers[(hash>>>10)%dealers.length]
    const condition=part==='stock'?100:52+(hash>>>16)%45
    const discount=part==='stock'?9+(hash>>>15)%19:Math.round(88-condition*.78)
    const q=part==='stock'?report(s,b):null
    const quantity=q?Math.min(b.capacity-b.stock,Math.max(1,Math.ceil(b.capacity*(.18+.04*(hash%7))))):1
    const reference=q?q.wholesale*quantity:upgradeCost(b,{[part]:b[part]+1})
    const amount=Math.max(1,Math.round(reference*(1-discount/100)))
    if(quantity>0&&amount<reference)matches.push({
      id,business:b.id,part,label,group:groups[part],dealer,condition,amount,quantity,reference,
      source:source.name,until:(cycle+1)*7,level:q?null:b[part]+1,product:b.product
    })
  }
  return matches
}

export function buySurplus(s,c,a) {
  const b=s.businesses.find(b=>b.id===a.business&&b.owner===c.id)
  if(!b)throw Error('You do not own that business.')
  const offer=procurement(s,b).find(x=>x.id===a.offer)
  if(!offer)throw Error('This lot sold, expired or no longer fits the site.')
  if(a.amount!==offer.amount||a.quantity!==offer.quantity||a.product!==b.product)throw Error('The quote has changed. Review the lot again.')
  if(c.cash<offer.amount)throw Error('Insufficient cash for this purchase.')
  c.cash-=offer.amount
  ;(s.taken??=[]).push(offer.id)
  if(offer.part==='stock'){
    b.stock+=offer.quantity
    b.inventoryCost+=offer.amount
  }else{
    b[offer.part]=offer.level
    b.capex+=offer.amount
    ;(b.condition??={})[offer.part]=offer.condition
    b.capacity=report(s,b).capacity
  }
}
