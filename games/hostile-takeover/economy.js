import {industries,products} from './catalog.js'
import {clamp,round,sum} from './utils.js'
import {contractInput,holdingValue} from './exchange.js'
export {news,random} from './utils.js'

export function value(s,b){
  const d=industries[b.industry], l=s.lots[b.lot]
  const earnings=sum(b.history.slice(-28),x=>x.profit)/Math.max(14,Math.min(28,b.age))
  const brand=.85+.003*b.brand+.001*b.share
  const equipment=(d.cost+(b.capex||0))*(.43+.32*Math.exp(-b.age/470))
  const potential=1+clamp(-.1,s.districts[l.district].growth,.4)
  const inventory=b.inventoryCost+b.pipelineCost+(b.staged?.cost||0)
  return Math.max(0,round((equipment+Math.max(-equipment*.5,earnings*26)*potential*brand*s.confidence+inventory*.9)))
}
export function worth(s,id){
  const c=s.companies[id]
  let total=c.cash-c.debt+holdingValue(s,id)
  for (const l of s.lots) if(l.owner===id) total+=l.price
  for (const b of s.businesses) if(b.owner===id) total+=value(s,b)
  return round(total)
}
export function credit(s,id){
  const c=s.companies[id]
  const avg=sum(c.history.slice(-30),x=>x.profit)/Math.max(25,Math.min(c.history.length,30))
  let collateral=0
  for (const l of s.lots) if(l.owner===id)collateral+=l.price*.42
  const limit=6000+110*c.reputation+collateral+35*Math.max(0,avg)
  return c.bankrupt?0:Math.max(0,Math.floor(limit-c.debt))
}
export function propertyCost(l,type){
  if(type==='BUILD')return Math.ceil(l.price*1.7+250)
  if(type==='RENOVATE')return Math.ceil((100-l.condition)*(5+l.price*.0075))
  if(type==='SELL_LOT')return Math.floor(l.price*.89)
  throw new Error('Unknown property action')
}
export function upgradeCost(b,settings={}){
  const scale=industries[b.industry].cost
  return sum(['equipment','interior','storage'],(k)=>{
    const factor={equipment:.29,interior:.18,storage:.13}[k]
    const current=b[k]??1
    return Math.ceil(Math.max(0,((settings[k]??current)**2-current**2)/3)*(250+scale*factor))
  })
}
export function defaults(i){
  return {product:i.products[1],price:100,wage:i.wage,hours:10,ads:0,service:2,delivery:false,
    equipment:1,interior:1,storage:1,supplier:'market',auto:true,production:100,managed:false}
}

// Charge the receiving site's inventory for the actual route. Regions with
// poorer infrastructure and longer intercity hauls need more transport.
export function freightRate(s,from,to){
  const a=s.districts[s.lots[from.lot].district], b=s.districts[s.lots[to.lot].district]
  const distance=Math.abs(a.city-b.city)
  const lane=distance?1.26+distance*.48:a.id===b.id?.72:1
  const roads=1+(160-a.infrastructure-b.infrastructure)*.0025
  return (s.companies[from.owner].research.includes('routing')?.018:.036)*lane*roads*s.freight
}

// Calculate demand and expenses from the same inputs for a listing, a forecast
// or a day of operations. No random draws or mutation when previewing a change.
function forecast(s,c,l,i,b,workers,founder,context) {
  const p=products[b.product], d=s.districts[l.district]
  const raw=s.markets[i.input], good=s.markets[i.output]
  const research=c.research, kind=i.kind
  const factory=kind==='factory'||kind==='extract'||kind==='farm'
  const wholesaleTrade=factory||kind==='construction'||kind==='warehouse'||kind==='freight'
  const remote=kind==='digital'||kind==='online'
  const exclusive=kind==='luxury'||p.tier==='Luxury'
  const vehicle=i.sector==='Automotive'
  const rent=l.owner===c.id?0:l.rent
  const landed=contractInput(s,b) ?? 1
  const fuel=s.markets.Energy.price*(1+(100-d.infrastructure)*.007)*s.freight
  const shipping=p.shipping*fuel*(b.supplier==='local'?.45:1)*(research.includes('routing')?.53:1)
  const bulk=b.supplier==='bulk'
  const matIndex=bulk?.92*raw.price:b.supplier==='local'?.65*raw.price+.41:raw.price
  const lean=research.includes('lean')&&(kind==='factory'||kind==='construction')?.89:1
  const wholesale=Math.max(1,round((p.wholesale*matIndex*lean+shipping)*landed*s.inflation))
  const retail=Math.max(1,round(p.retail*(b.price/100)*s.inflation*(.49+.51*good.price)))
  const target=(i.staff*i.wage*1.36+102+i.cost*.0062)/(i.ticket*i.margin)
  const averageSkill=workers.length?sum(workers,w=>(.54+w.skill*.006+w.reliability*.0018+w.satisfaction*.0015)*
    (w.role===i.role?1.08:.96)*(w.training?.77:1)):0
  const workforce=(founder?1:0)+averageSkill
  const robotic=research.includes('automation')&&(kind==='factory'||kind==='warehouse')
  const labor=clamp(0,workforce/i.staff*(robotic?1.32:1),1.58)
  const equipmentWear=100-(b.condition?.equipment??100)
  const interiorWear=100-(b.condition?.interior??100)
  const storageWear=100-(b.condition?.storage??100)
  const effort=Math.pow(b.hours/10,.74)*(1+(b.equipment-1)*.23)*(1-(b.service-2)*.046)*(1-equipmentWear*.0028)
  const space=clamp(.56,(l.size/(65+i.staff*13))**.24,1.29)
  const throughput=target*labor*effort*space*(.75+.0025*l.condition)*b.production/100
  const capacity=Math.max(2,Math.floor((target*4.7+2)*(l.size/155)**.41*b.storage/Math.sqrt(p.storage)))
  const priceRatio=retail/(p.retail*s.inflation*good.price)
  let spending=0, people=0
  for(const h of d.households) {
    const power=(h.income+h.savings*.09)/54500*h.employment/90
    const fit=exclusive?clamp(.055,(power/1.61)**1.83,1.64)
      :p.tier==='Premium'?clamp(.24,(power/1.17)**1.2,1.43)
      :p.tier==='Budget'?clamp(.45,1.36-power*.3,1.38):clamp(.54,power**.53,1.34)
    const preference=h.preference===i.sector?1.10+h.loyalty*.0018:1
    const transport=vehicle?(h.transport==='Car'?1.23:.62):1
    const housing=i.output==='Housing'&&h.housing==='Rental'?1.24:1
    spending+=h.count*h.size*fit*preference*transport*housing
    people+=h.count*h.size
  }
  const infra=.49+.0061*d.infrastructure
  let location=l.traffic**.76*(.48+.52*(people/6500)**.6)*spending/people
  if (wholesaleTrade) {
    const zoneBonus=kind==='farm'?(['Agricultural','Rural'].includes(l.zone)?1.36:.54)
      :['Industrial','Transport'].includes(l.zone)?1.22:.76
    location=infra*zoneBonus*space**.38
    if(kind==='construction')location*=1+d.growth*.56
    if(kind==='freight') location*=.91+Math.min(.42,fuel*.14)
  } else if(remote) location=infra*(.78+.22*d.demand)*(research.includes('software')?1.18:1)
  else if(kind==='rental') location*=space*(.81+.19*d.value)
  else if(kind==='dealer') location*=space**.32
  else if(kind==='service') location*=.82+.18*labor
  if(vehicle&&research.includes('vehicles'))location*=1.14
  const season=Math.floor((s.day-1)/90)%4
  const seasonal=p.season===season?(kind==='farm'?1.31:1.09):p.season===(season+2)%4?(kind==='farm'?.76:.93):1
  const customerEvent=s.events.find(e=>e.sector===i.sector)
  const buyerIndex=good.demand/Math.max(.1,good.supply)
  const localDemand=wholesaleTrade?(1+.48*(buyerIndex-1)):d.demand
  const elasticity=wholesaleTrade?3.6:exclusive?1.71:kind==='retail'?3.1:2.34
  const factor=Math.exp(clamp(-2.9,(1-priceRatio)*elasticity,1.05))
  const service=1+.065*(b.service-2)+.048*(b.interior-1)+.001*(p.quality-50)-interiorWear*.0008
  const brand=.88+.0027*b.brand+.0015*c.reputation+(c.brand?.025:0)+p.recognition*.001
  const awareness=1+Math.min(.52,Math.log1p(b.ads/(24+i.staff*3))*.168)
  const reach=(b.delivery?1.19:1)*Math.pow(b.hours/10,.39)
  let rivals=0
  const competitors=context?.byProduct.get(i.output)||s.businesses
  for(const other of competitors){
    if(other===b||other.id===b.id||industries[other.industry].output!==i.output)continue
    const nearby=s.lots[other.lot].district===d.id
    const weight=nearby?.57:wholesaleTrade||remote?.11:.034
    rivals+=weight*(other.stock?1:.28)*clamp(.28,(b.price/other.price)**1.5,2)*(other.satisfaction/80)
  }
  const background=Math.max(.1,d.independents/Math.max(1,d.population/75))
  const competition=1/(.88+rivals+.12*background)
  const demand=Math.max(0,target*p.demand*location*seasonal*localDemand*factor*service*brand*reach*awareness*competition*
    (customerEvent?.multiplier||1)*(exclusive?s.confidence**1.6:s.confidence**.44))
  const fit=clamp(0,round(64*location*competition*localDemand),100)
  const defect=clamp(.002,(56-p.quality)*.0029+(1-b.equipment)*.004+(research.includes('quality')?-.055:0),.14)
  const payroll=round(workers.length*b.wage*(1+Math.max(0,b.hours-10)*.085))
  const power=round((3+i.cost*.00031+i.staff*3)*(factory?2.19:1)*b.equipment**.65*fuel*b.hours/10*(research.includes('energy')?.62:1))
  const maintenance=Math.ceil((i.cost*.00088+2)*(1.5-l.condition*.005)*b.equipment*(1+(equipmentWear+interiorWear+storageWear)*.009))
  const existing=context?.owned[c.id].length??sum(s.businesses,x=>Number(x.owner===c.id))
  const branches=existing+(b.id==null?1:0)
  const manager=workers.find(w=>w.role==='Regional manager'||w.role==='Executive')
  const management=round(Math.log2(Math.max(1,branches))*(3+i.staff*.7)*(1-(manager?.management||0)*.004))
  const overhead=management+round(4+b.service*2+b.interior*2+b.storage*2+(b.delivery?research.includes('routing')?7:17:0))
  const carrying=Math.ceil((b.stock+(b.staged?.units||0))*p.storage*.021+(b.inventoryCost||0)*.00021)
  const fixed=rent+payroll+power+maintenance+overhead+carrying+b.ads
  const units=Math.min(throughput,demand,capacity)
  const revenue=round(retail*units*(1-defect))
  const expenses=round(fixed+units*wholesale)
  const initial=Math.max(1,Math.min(capacity,Math.ceil(target*1.37)))
  const capex=upgradeCost({industry:i.id},b)
  const cost=i.cost+rent*4+initial*wholesale+capex+workers.length*65
  return {cost,stock:initial,capacity,rent,revenue,expenses,profit:revenue-expenses,wholesale,retail,demand,fit,target,capex,
    throughput,fixed,defect,payroll,power,maintenance,carrying,overhead,management,productivity:round(100*labor),units,
    availability:clamp(.05,(raw.supply/raw.demand)*(b.supplier==='local'?1.21:1),1),
    share:round(100/(1+background+rivals*1.6))}
}

export function quote(s,id,lot,industry,settings={}){
  const i=industries[industry],l=s.lots[lot]
  const b={...defaults(i),...settings,lot,industry,owner:id,brand:0,stock:0,inventoryCost:0}
  const workers=Array.from({length:clamp(0,Number(settings.staff)||0,i.staff*2+2)},
    ()=>({skill:49,reliability:83,satisfaction:75,role:i.role}))
  return forecast(s,s.companies[id],l,i,b,workers,!s.businesses.some(x=>x.owner===id))
}
export function report(s,b,context=null) {
  const first=context?context.first.get(b.owner):s.businesses.find(x=>x.owner===b.owner)
  const r=forecast(s,s.companies[b.owner],s.lots[b.lot],industries[b.industry],b,b.staff,first?.id===b.id,context)
  return {...r,stock:b.stock}
}
