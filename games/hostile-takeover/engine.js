import {industries,products,technologies} from './catalog.js'
import {round,clamp,random,news,sum,pushHistory} from './utils.js'
import {addCity,evolve} from './city.js'
import {initMarkets,updateMarkets} from './markets.js'
import {report,worth,freightRate} from './economy.js'
import {identity,fillJobs,manager,scrap} from './validation.js'
import {strategies,seedFirms,decisions} from './ai.js'
import {initExchange,tickExchange,resetExchange} from './exchange.js'
export {act} from './validation.js'

const names=['Vesper Group','Palisade','Calder House','Union Stores','Kestrel Labs','Crownline','Alloy Works','Redwood Capital','Quarry Partners','Lake & Field','Orchid Group','Eastland','Parallax','Longacre','Ironvale','Westhaven','Dovetail','Silver Arrow','Atlas Ridge']
const colors=['#e7884b','#9698ed','#e3c65c','#49c1de','#d775c0','#79bd65','#eb7373','#6d94ec']
function company(id,profile,ai,capital,strategy) {
  return {id,...profile,ai,strategy,cash:capital,debt:0,interest:.105,payment:0,reputation:0,revenue:0,expenses:0,
    profit:0,output:0,history:[],bankrupt:false,research:[],project:null,brand:'',largestAcquisition:0,arrears:0,
    breakdown:{interest:0,principal:0,tax:0,insurance:0,rentalIncome:0,propertyTax:0}}
}
export function createWorld(options={}){
  const difficulty=['Relaxed','Standard','Competitive','Expert','Custom']
  const level=difficulty.indexOf(options.difficulty??'Standard')
  const humans=options.humans??[options]
  if(level<0||!Array.isArray(humans)||humans.length<1||humans.length>20)throw Error('Invalid starting configuration.')
  const o={difficulty:'Standard',capital:10000,ai:Math.min(8,20-humans.length),size:12,bankruptcy:'recovery',volatility:1,
    complexity:1,intelligence:[1,2,3,4,2][level],seed:12345,...options}
  const valid=(n,lo,hi)=>Number.isFinite(n)&&n>=lo&&n<=hi
  if(!Number.isSafeInteger(o.seed)||!Number.isSafeInteger(o.capital)||!valid(o.capital,1000,1e8)||
    ![8,12,16].includes(o.size)||![1,2,3,4].includes(o.intelligence)||!['recovery','strict'].includes(o.bankruptcy)||
    !Number.isSafeInteger(o.ai)||!valid(o.ai,0,20-humans.length)||!valid(o.volatility,0,2)||!valid(o.complexity,.5,2)){
    throw Error('Invalid city or economy settings.')
  }
  const s={version:1,day:1,seed:o.seed,rng:o.seed>>>0,revision:0,options:o,companies:[],districts:[],lots:[],businesses:[],
    news:[],markets:{},events:[],confidence:1,inflation:1,freight:1,cities:[],candidates:[],nextEmployee:1,nextBusiness:1}
  for(const h of humans)s.companies.push(company(s.companies.length,{name:'Foundry',color:'#32dba0',logo:'F',...identity(h)},false,o.capital,'Independent'))
  for(let i=0;i<o.ai;i++)s.companies.push(company(s.companies.length,{name:names[i],color:colors[i%8],logo:names[i][0]},true,o.capital,strategies[i%8]))
  initMarkets(s)
  addCity(s)
  fillJobs(s)
  seedFirms(s)
  initExchange(s)
  return s
}

function staffDay(s,c,b) {
  const lead=b.managed&&b.staff.find(manager)
  if(!lead)b.managed=false
  for(const w of b.staff){
    w.experience++
    if(w.training&&!--w.training)w.skill=Math.min(100,w.skill+9)
    if(w.experience%22===0)w.skill=Math.min(100,w.skill+1)
    const bonus=lead?.specialty==='Staffing'?lead.management*.08:0
    const morale=75+64*(b.wage/w.wage-1)-Math.max(b.hours-10,0)*5+bonus
    w.satisfaction=clamp(0,round(w.satisfaction*.85+morale*.15),100)
    if(w.satisfaction<42&&random(s)<.085) {
      b.staff.splice(b.staff.indexOf(w),1)
      if(!b.staff.some(manager))b.managed=false
      if(w.skill>=58) s.candidates.unshift(w)
      s.candidates.length=Math.min(18,s.candidates.length)
      if(!c.ai)news(s,w.name+' resigns','Review wages and hours at '+b.name+' before hiring a replacement.')
      break
    }
  }
  if(b.managed&&s.day%3===0){
    const q=report(s,b)
    const quality=(lead.management*.01+(lead.specialty==='Pricing'?.18:0)+(c.research.includes('software')?.21:0))
    const adjustment=clamp(-9,(q.demand/Math.max(.02,q.throughput)-1)*14,9)
    b.price=clamp(78,round(b.price+adjustment*quality),146)
    if(lead.specialty==='Purchasing')b.supplier=q.availability<.75?'local':'bulk'
    if(lead.specialty==='Customer care')b.service=b.satisfaction<82?3:2
  }
}

// Move compatible production into downstream storage at cost, with the number
// of retail packs determined by their material content. No intercompany sale.
function distribute(s,c,b,ready,goods) {
  const dest=s.businesses.find(x=>x.id===b.route)
  if(!dest||dest.owner!==c.id||dest.stock>=dest.capacity||!ready)return {units:0,cost:0}
  const qc=report(s,dest)
  const material=Math.max(1,products[b.product].retail)
  const buffer=Math.max(1,products[dest.product].wholesale)
  const available=dest.capacity-dest.stock
  const packs=Math.min(available,Math.floor(ready*material/buffer))
  if(!packs){
    // Consolidate small component batches, e.g. parts for one vehicle.
    // If the loading bay fills, overflow is sold on the open market.
    const units=Math.min(ready,b.capacity)
    const cost=round(goods*units/ready)
    b.staged={units,cost}
    return {units,cost}
  }
  const units=Math.ceil(packs*buffer/material)
  const cost=round(goods*units/ready)
  const freight=Math.ceil(qc.wholesale*packs*freightRate(s,b,dest))
  if(c.cash<freight)return {units:0,cost:0}
  c.cash-=freight
  dest.stock+=packs
  dest.inventoryCost+=cost+freight
  b.routed=packs
  b.freightPaid=freight
  return {units,cost}
}
function spendStock(b,quantity){
  if(!quantity)return 0
  const cost=round(b.inventoryCost*quantity/b.stock)
  b.inventoryCost-=cost
  b.stock-=quantity
  return cost
}
function operate(s,c,b,context) {
  b.age++
  const l=s.lots[b.lot],i=industries[b.industry],p=products[b.product]
  staffDay(s,c,b)
  const q=report(s,b,context)
  b.target=q.target
  const spoil=p.durability<20?Math.min(b.stock,Math.floor(Math.max(0,b.stock-q.demand)/p.durability*(c.research.includes('cold')?.22:1))):0
  const writeoff=spendStock(b,spoil)
  const production=['farm','factory','extract'].includes(i.kind)
  const mean=Math.min(production?q.throughput:q.demand*(.83+.34*random(s)),q.throughput)
  const used=Math.min(b.stock,Math.floor(mean+random(s)))
  const inputCost=spendStock(b,used)
  let goods=inputCost,ready=used
  if(p.time>1){
    if(used)b.pipeline.push({day:s.day+p.time-1,units:used,cost:inputCost})
    b.pipelineCost+=inputCost
    const job=b.pipeline[0]
    if(job&&job.day<=s.day) {
      b.pipeline.shift()
      ready=job.units
      goods=job.cost
      b.pipelineCost-=goods
    }else{ready=0;goods=0}
  }
  b.routed=0
  b.freightPaid=0
  const produced=ready
  if(b.staged){
    ready+=b.staged.units
    goods+=b.staged.cost
    b.staged=null
  }
  const shipping=b.route!==null&&ready?distribute(s,c,b,ready,goods):{cost:0,units:0}
  goods-=shipping.cost
  const available=ready-shipping.units
  const customers=production?Math.min(available,Math.floor(q.demand*(.86+.28*random(s))+random(s))):available
  // Surplus manufactured lots clear to outside wholesalers, depressing the next benchmark.
  const surplus=available-customers
  const returns=round(customers*q.retail*q.defect)
  const revenue=customers*q.retail+Math.floor(surplus*q.wholesale*.66)-returns
  const expenses=q.fixed+goods+writeoff
  const missed=q.throughput>0&&used<Math.floor(mean)
  const satisfaction=clamp(0,round(72+(p.quality-52)*.31+(b.service-2)*7+(b.interior-1)*3-(b.price-100)*.52-
    (missed?24:0)-q.defect*100+Math.min(7,q.productivity*.055)),100)
  const share=Math.min(q.share,round(q.share*customers/Math.max(.01,q.demand)))
  b.brand=clamp(0,b.brand+(satisfaction-63)*.019*(c.brand?1.18:1)-.003*b.brand,100)
  Object.assign(b,{customers,output:production?produced:0,revenue,expenses,profit:revenue-expenses,satisfaction,share,
    productivity:clamp(0,q.productivity,100)})
  c.cash+=revenue-q.fixed
  c.revenue+=revenue
  c.expenses+=expenses
  c.output+=b.output
  if(l.owner!==null&&l.owner!==c.id){
    const landlord=s.companies[l.owner]
    landlord.cash+=q.rent
    landlord.revenue+=q.rent
    landlord.breakdown.rentalIncome+=q.rent
  }
  let purchases=0
  if(b.auto&&c.cash>0){
    const target=Math.min(b.capacity,Math.ceil(Math.min(q.throughput,production?Infinity:q.demand)*(b.supplier==='bulk'?3.5:1.75)))
    const desired=Math.max(0,target-b.stock)
    const quantity=Math.min(Math.floor(c.cash/q.wholesale),Math.floor(desired*q.availability+random(s)))
    purchases=quantity*q.wholesale
    b.stock+=quantity
    b.inventoryCost+=purchases
    c.cash-=purchases
  }
  b.breakdown={payroll:q.payroll,power:q.power,rent:q.rent,maintenance:q.maintenance,carrying:q.carrying,
    overhead:q.overhead,management:q.management,ads:b.ads,goods:goods+writeoff,returns,purchases}
  pushHistory(b.history,{day:s.day,revenue,expenses,profit:b.profit,customers})
}
function propertyDay(s){
  for(const l of s.lots){
    if(l.owner===null)continue
    const c=s.companies[l.owner]
    if(c.bankrupt||c.mergedInto!=null)continue
    const d=s.districts[l.district]
    const income=l.business===null&&l.listed&&random(s)<Math.min(.94,.75*d.demand)?l.rent:0
    c.cash+=income-l.tax
    c.revenue+=income
    c.expenses+=l.tax
    c.breakdown.rentalIncome+=income
    c.breakdown.propertyTax+=l.tax
  }
}
function accounts(s,c,owned){
  const interest=Math.ceil(c.debt*c.interest/360)
  const principal=Math.min(c.payment,c.debt)
  c.debt-=principal
  if(c.debt===0)c.payment=0
  const insurance=Math.ceil(sum(owned,b=>industries[b.industry].cost*.00021))
  const tax=Math.max(0,round((c.revenue-c.expenses-interest-insurance)*.12))
  c.expenses+=tax+interest+insurance
  c.cash-=tax+interest+insurance+principal
  c.profit=c.revenue-c.expenses
  Object.assign(c.breakdown,{interest,principal,tax,insurance})
  if(owned.length)c.reputation=clamp(0,c.reputation*.988+.012*sum(owned,b=>b.satisfaction)/owned.length,100)
  c.interest=clamp(.049,.105-.00046*c.reputation+.005*c.arrears,.21)
  if(c.project){
    const skill=sum(owned,b=>sum(b.staff,w=>w.skill>=40?w.skill*(w.role==='Engineer'?1.55:1):0))
    if(skill>0)c.project.remaining-=skill>=220?2:1
    if(c.project.remaining<=0){
      c.research.push(c.project.id)
      const tech=technologies.find(t=>t.id===c.project.id)
      news(s,c.name+' completes research',tech.name+' is now deployed across all locations.')
      c.project=null
    }
  }
}
function closeBooks(s){
  const ranking=[]
  for(const c of s.companies){
    if(c.mergedInto!=null||c.bankrupt)continue
    c.arrears=c.cash<0?c.arrears+1:0
    if(c.arrears>(s.options.bankruptcy==='strict'?2:7)){
      c.bankrupt=true
      news(s,c.name+' files for bankruptcy','Unpaid bills put the company in receivership. Its sites return to the property market.')
      for(const b of s.businesses.slice())if(b.owner===c.id)scrap(s,b,false)
      for(const l of s.lots)if(l.owner===c.id){l.owner=null;l.listed=false}
      resetExchange(s,c.id)
      continue
    }
    ranking.push({c,worth:worth(s,c.id)})
  }
  ranking.sort((a,b)=>b.worth-a.worth)
  ranking.forEach(({c,worth},j)=>{
    const {revenue,expenses,profit,cash}=c
    pushHistory(c.history,{day:s.day,revenue,expenses,profit,cash,worth,rank:j+1},180)
  })
}

// On the weekly hiring round, AI and delegated branches can compete for
// talent at their posted wage. A transfer is a single move, never a copy.
function recruit(s,first) {
  const candidates=new Map(), hired=new Set()
  for(const from of s.businesses){
    const role=industries[from.industry].role
    for(const w of from.staff){
      if(w.skill<62||w.training||manager(w))continue
      if(!candidates.has(role))candidates.set(role,[])
      candidates.get(role).push({from,w})
    }
  }
  for(const dest of s.businesses){
    const c=s.companies[dest.owner], i=industries[dest.industry]
    if(!(c.ai||dest.managed)||hired.has(c.id)||c.cash<65+dest.wage*3)continue
    const crew=dest.staff.length+Number(first.get(c.id)===dest)
    if(crew>i.staff||crew===i.staff&&dest.profit<dest.wage*1.45)continue
    const pool=candidates.get(i.role)
    if(!pool)continue
    const match=pool.find(({from,w})=>from.owner!==c.id&&dest.wage>=Math.max(from.wage*1.2,w.wage)&&
      (dest.wage>=from.wage*1.5||random(s)<(110-w.satisfaction)/100))
    if(!match)continue
    const {from,w}=match
    pool.splice(pool.indexOf(match),1)
    from.staff.splice(from.staff.indexOf(w),1)
    dest.staff.push(w)
    w.satisfaction=Math.max(80,w.satisfaction)
    c.cash-=65
    hired.add(c.id)
    news(s,w.name+' joins '+c.name,'A higher wage drew a skilled worker from '+from.name+' to '+dest.name+
      ' ($'+from.wage+' → $'+dest.wage+' per day).')
  }
}

function day(s){
  s.day++
  if((s.day-1)%7===0)s.taken=[]
  updateMarkets(s)
  decisions(s)
  evolve(s)
  if(s.day%7===0){
    s.candidates.splice(0,4)
    fillJobs(s)
  }
  const byProduct=new Map(),first=new Map(),owned=s.companies.map(()=>[])
  for(const c of s.companies){
    c.revenue=c.expenses=c.profit=c.output=0
    c.breakdown={interest:0,principal:0,tax:0,insurance:0,rentalIncome:0,propertyTax:0}
  }
  for(const b of s.businesses){
    if(!first.has(b.owner))first.set(b.owner,b)
    owned[b.owner].push(b)
    const output=industries[b.industry].output
    if(!byProduct.has(output))byProduct.set(output,[])
    byProduct.get(output).push(b)
  }
  if(s.day%7===0)recruit(s,first)
  for(const b of s.businesses)operate(s,s.companies[b.owner],b,{byProduct,first,owned})
  propertyDay(s)
  for(const c of s.companies)if(!c.bankrupt&&c.mergedInto==null)accounts(s,c,owned[c.id])
  tickExchange(s)
  closeBooks(s)
}
export function advance(s,days=1){
  if(!Number.isSafeInteger(days)||days<1||days>1e5)throw Error('Choose a whole number of days between 1 and 100,000.')
  for(let n=0;n<days;n++)day(s)
}
