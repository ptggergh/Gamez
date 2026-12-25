import {industries,technologies} from './catalog.js'
import {clamp,round,pick,random,sum} from './utils.js'
import {quote,report,credit,value} from './economy.js'
import {act} from './validation.js'
import {targetRate} from './exchange.js'
import {procurement} from './surplus.js'

export const strategies=['Expansionist','Conservative','Luxury specialist','Discount retailer','Technology innovator','Real estate investor','Manufacturing group','Acquisition fund']
const targeted = [
  ['Retail','Services'],['Hospitality','Services'],['Automotive','Hospitality'],['Retail'],['Technology'],['Real estate'],['Manufacturing','Resources'],['Services','Retail']
].map(sectors=>industries.filter(i=>sectors.includes(i.sector)))
const starters=industries.filter(i=>i.staff===1&&i.cost<4300)

// Preview candidate locations with exactly the same quotes available to the player.
// Higher intelligence buys more planning samples and more frequent reviews.
function expand(s,c,owned,launch) {
  const skill=s.options.intelligence, style=strategies.indexOf(c.strategy)
  const first=!owned.length
  const reserve=first?250:style===1?7500:2200+320*owned.length
  const budget=c.cash-reserve
  const leader=launch?null:s.businesses.reduce((best,b)=>b.owner!==c.id&&b.profit>0&&(!best||b.profit>best.profit)?b:best,null)
  let top=null
  for(let k=0;k<6+skill*4;k++) {
    const l=pick(s,s.lots)
    if(l.business!==null||!l.built||l.owner!==null&&l.owner!==c.id&&!l.listed)continue
    let i=pick(s,k%4?targeted[style]:industries)
    if(leader&&k<3&&skill>1)i=industries[leader.industry]
    if(i.cost>budget||launch&&k<4)i=pick(s,starters)
    if(i.cost>budget) continue
    const staff=Math.max(0,i.staff-(first?1:0))
    const price=style===3?95:style===2?110:105
    const cmd={type:'OPEN',lot:l.id,industry:i.id,staff,price,name:c.name.split(' ')[0]+' '+i.name}
    if(style===2&&l.traffic>1.2&&i.cost<budget*.36)cmd.product=i.products[2]
    const q=quote(s,c.id,l.id,i.id,cmd)
    if(q.cost>budget)continue
    const match=targeted[style].includes(i)?1.27:1
    const score=(q.profit+25)/(q.cost+4200)**.39*(1+random(s)*(5-skill)*.16)*match
    if((first||q.profit>15)&&(!top||score>top.score))top={cmd,score}
  }
  if(top) {
    act(s,c.id,top.cmd)
    const b=s.businesses.at(-1)
    if(launch&&c.id%3===1)act(s,c.id,{type:'LIST',business:b.id,amount:Math.max(200,round(value(s,b)*1.19))})
  }
}

export function seedFirms(s){
  for(const c of s.companies)if(c.ai){
    if(c.cash<2300)act(s,c.id,{type:'BORROW',amount:2800})
    expand(s,c,[],true)
  }
}

// A producer in the same market can beat the spot rate. Offers to human
// suppliers wait for acceptance and never have a buyer-chosen settlement.
function contract(s,c,owned) {
  const b=pick(s,owned)
  if(!b||!s.businesses.includes(b)||s.exchange.contracts.some(o=>o.business===b.id&&o.kind==='supply'))return
  const i=industries[b.industry]
  const seller=s.businesses.find(x=>x.owner!==c.id&&x.output>0&&industries[x.industry].output===i.input)
  if(!seller)return
  if(!s.companies[seller.owner].ai&&s.exchange.contracts.some(o=>o.buyer===c.id&&o.seller===seller.owner&&o.status==='pending'))return
  const q=report(s,b)
  const quantity=Math.min(Math.floor(b.capacity/3),Math.ceil(q.units*.6))
  if(!quantity)return
  const days=14, rate=targetRate(s,b,'supply',days,quantity,seller.owner)
  if(rate>=q.wholesale||rate*quantity*3>c.cash)return
  act(s,c.id,{type:'PROPOSE_CONTRACT',kind:'supply',seller:seller.owner,business:b.id,quantity,rate,days})
}

function manage(s,c,b,owned) {
  const i=industries[b.industry]
  const history=b.history.slice(-14)
  const daily=sum(history,x=>x.profit)/Math.max(1,history.length)
  const first=owned[0]===b
  if(b.age>21&&daily<0){
    if(b.age>48&&b.forSale||c.cash<-200){
      act(s,c.id,{type:'CLOSE',business:b.id})
      return
    }
    act(s,c.id,{type:'LIST',business:b.id,amount:Math.max(100,round(value(s,b)*.92))})
  }else if(b.forSale&&b.age>40&&daily>20)act(s,c.id,{type:'LIST',business:b.id,amount:0})
  if(b.staff.length<i.staff-(first?1:0)&&c.cash>600){
    const fit=s.candidates.reduce((a,e)=>e.skill-e.wage*.17+(e.role===i.role?14:0)>a.skill-a.wage*.17+(a.role===i.role?14:0)?e:a)
    act(s,c.id,{type:'HIRE',business:b.id,employee:fit.id})
  }
  const q=report(s,b)
  const base=c.strategy===strategies[3]?95:106
  const price=clamp(82,round(.52*b.price+.48*(base+clamp(-22,29*(q.demand/Math.max(.02,q.throughput)-1),25))),145)
  const supplier=s.markets[i.input].supply<.85?'local':c.cash>q.wholesale*q.target*4?'bulk':'market'
  const wage=clamp(i.wage,Math.ceil(Math.max(i.wage,...b.staff.map(e=>e.wage))*.98),500)
  act(s,c.id,{type:'MANAGE',business:b.id,price,supplier,wage})
}

function property(s,c){
  const held=s.lots.filter(l=>l.owner===c.id)
  if(c.cash<1200&&held.length)return act(s,c.id,{type:'SELL_LOT',lot:held[0].id})
  if(c.cash<6500||held.length>=24)return
  const l=pick(s,s.lots)
  if(l.owner!==null||!l.built||l.price>c.cash*.46)return
  act(s,c.id,{type:'BUY_LOT',lot:l.id})
  if(l.business===null)act(s,c.id,{type:'TOGGLE_RENT',lot:l.id})
}

export function decisions(s){
  const skill=s.options.intelligence
  for(const c of s.companies){
    if(!c.ai||c.bankrupt||c.mergedInto!=null)continue
    const slot=s.day+3*c.id
    const owned=s.businesses.filter(x=>x.owner===c.id)
    if(slot%(10-skill*2)===0||c.cash<0){
      for(const b of owned)manage(s,c,b,owned)
      if(c.cash<500){
        property(s,c)
        const capacity=Math.min(3000,credit(s,c.id))
        if(capacity>0&&c.cash<500)act(s,c.id,{type:'BORROW',amount:capacity})
      }else if(c.debt>0&&c.cash>c.debt+3000)act(s,c.id,{type:'REPAY',amount:c.debt})
    }
    if(slot%19===0&&(c.strategy===strategies[5]||random(s)<.24))property(s,c)
    if(slot%17===0&&owned.length&&skill>=2&&c.cash>3000)contract(s,c,owned)
    if(slot%11===0&&(s.day-1)%7>=2&&owned.length&&c.cash>5000){
      const b=pick(s,owned)
      if(s.businesses.includes(b)){
        const offer=procurement(s,b).find(x=>x.amount<c.cash*.12&&x.condition>=78&&
          (x.part==='stock'?b.stock<b.capacity*.42:x.part==='equipment'&&b.profit>0))
        if(offer)act(s,c.id,{type:'BUY_SURPLUS',offer:offer.id,business:b.id,amount:offer.amount,quantity:offer.quantity,product:offer.product})
      }
    }
    if(slot%27===0&&owned.length&&c.cash>6500&&!c.project&&owned.some(b=>s.businesses.includes(b)&&b.staff.some(w=>w.skill>=40))){
      const research=technologies.filter(t=>!c.research.includes(t.id)&&t.cost<c.cash*.38)
      if(research.length)act(s,c.id,{type:'RESEARCH',id:pick(s,research).id})
    }
    const interval=c.strategy===strategies[0]?19:44-4*skill
    if(!owned.length||slot%interval===0){
      if(owned.length>=8+skill*2+4*(s.cities.length-1))continue
      if(!owned.length&&c.cash<1800&&credit(s,c.id)>=2800)act(s,c.id,{type:'BORROW',amount:2800})
      const deal=s.businesses.find(b=>b.owner!==c.id&&b.forSale>0&&b.forSale<c.cash*.51&&
        b.forSale<value(s,b)*(c.strategy===strategies[7]?1.23:.95)&&b.profit>0)
      if(deal)act(s,c.id,{type:'BUY_BUSINESS',business:deal.id,amount:deal.forSale})
      else if(c.cash>1350)expand(s,c,owned,false)
    }
  }
}
