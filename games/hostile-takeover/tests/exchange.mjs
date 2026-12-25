import test from 'node:test'
import assert from 'node:assert/strict'
import { act, advance, createWorld } from '../engine.js'
import { available, acquisition, nextBid, issueOf, buyPrice, sellPrice, ipoPrice, restoration, contractInput, targetRate } from '../exchange.js'
import { industries } from '../catalog.js'
import { appraisal, modelsById } from '../motor.js'
import { trading, tradeClick } from '../trading.js'

const create=(ai=0)=>createWorld({
  capital:750000, seed:61, ai, size:8, humans:[
    {name:'Foundry',color:'#238888',logo:'F'}, {name:'Aperture',color:'#998811',logo:'A'}
  ]})
const open=(s,id=0,name='Grocery store',staff=1)=>{
  const l=s.lots.find(l=>l.owner===null && l.built && l.business===null)
  act(s,id,{type:'OPEN',lot:l.id,industry:industries.find(i=>i.name===name).id,staff})
  return s.businesses.at(-1)
}
function reject(s,id,cmd) {
  const before=JSON.stringify(s)
  assert.throws(()=>act(s,id,cmd))
  assert.equal(JSON.stringify(s)===before,true,'Rejected '+cmd.type+' changed the world')
}
test('320 vehicle models, bounded direct purchases, repairs, assignments and resale',()=>{
  const s=create(), x=s.exchange, c=s.companies[0]
  assert.equal(new Set(modelsById.map(m=>m.name)).size,320)
  const lot=x.lots.find(l=>!l.auction), id=lot.id
  const buy={type:'BUY_CAR',id,amount:lot.ask}
  reject(s,0,{...buy,amount:-1})
  act(s,0,buy)
  reject(s,1,buy)
  const car=x.cars.find(car=>car.id===id)
  const restore={type:'RESTORE',id,amount:restoration(s,c,car)}
  reject(s,1,restore)
  act(s,0,restore)
  assert.equal(car.condition,100)
  reject(s,0,restore)
  const b=open(s,0,'Car transporter')
  act(s,0,{type:'ASSIGN_CAR',id,business:b.id})
  assert.ok(contractInput(s,b)<1)
  const sell={type:'SELL_CAR',id,amount:Math.floor(appraisal(car,x.index).value*.77)}
  reject(s,1,sell)
  act(s,0,sell)
  reject(s,0,sell)
  assert.equal(contractInput(s,b),1)
})
test('auction escrow refunds, stale bids and settlement',()=>{
  const s=create(), x=s.exchange
  const lot=x.lots.find(l=>l.auction), amount=nextBid(lot)
  const bid={type:'BID',id:lot.id,amount}
  const initial=s.companies[0].cash
  act(s,0,bid)
  assert.equal(s.companies[0].cash,initial-amount)
  reject(s,0,bid)
  reject(s,1,bid)
  act(s,1,{...bid,amount:nextBid(lot)})
  assert.equal(s.companies[0].cash,initial)
  advance(s,lot.ends-s.day+1)
  assert.equal(s.exchange.cars.find(o=>o.id===lot.id).owner,1)
  reject(s,0,bid)
})
test('assembly consumes materials and creates branded models',()=>{
  const s=create(), b=open(s,0,'Vehicle assembly',3)
  const build={type:'BUILD_CAR',business:b.id,kind:1,name:'Vela'}
  reject(s,1,build)
  reject(s,0,{...build,kind:-1})
  const initial=b.stock
  act(s,0,build)
  assert.equal(b.stock,initial-1)
  reject(s,0,build)
  advance(s,8)
  assert.ok(s.exchange.cars.some(v=>v.design?.name.includes('Vela')))
})
test('fleet maintenance links dealership buyer and staffed service partner',()=>{
  const s=create(), b=open(s,0,'Used car dealership'), partner=open(s,1,'Auto repair shop')
  const car=s.exchange.lots[0], c=s.companies[0], normal=restoration(s,c,car)
  act(s,0,{type:'PROPOSE_CONTRACT',business:b.id,kind:'service',seller:1,days:14,quantity:1,rate:31})
  const o=s.exchange.contracts[0]
  act(s,1,{type:'ACCEPT_CONTRACT',id:o.id,rate:31})
  advance(s)
  const preferred=restoration(s,c,car)
  assert.ok(preferred<normal)
  act(s,1,{type:'FIRE',business:partner.id,employee:partner.staff[0].id})
  assert.ok(restoration(s,c,car)>preferred)
})
test('listed companies, quotes, float and spreads',()=>{
  const s=create(2), c=s.companies[0], issue=s.exchange.issues[0], initial=c.cash
  const order={type:'BUY_SHARES',target:issue.id,cents:issue.cents,quantity:3000}
  reject(s,0,{...order,quantity:-1})
  reject(s,0,{...order,cents:0})
  act(s,0,order)
  assert.equal(available(issue),0)
  assert.equal(c.cash,initial-buyPrice(issue,3000))
  reject(s,1,order)
  const sell={...order,type:'SELL_SHARES'}
  reject(s,1,sell)
  act(s,0,sell)
  assert.equal(available(issue),3000)
  assert.equal(c.cash,initial-buyPrice(issue,3000)+sellPrice(issue,3000))
  assert.ok(c.cash<initial)
  reject(s,0,sell)
  open(s)
  reject(s,0,{type:'IPO',cents:ipoPrice(s,c)})
  c.history=Array.from({length:7},(_,i)=>({day:i,profit:400,revenue:800}))
  const ipo={type:'IPO',cents:ipoPrice(s,c)}
  act(s,0,ipo)
  reject(s,0,ipo)
  const buyback={type:'BUYBACK',target:c.id,cents:ipo.cents,quantity:1000}
  reject(s,1,buyback)
  act(s,0,buyback)
  assert.equal(available(issueOf(s,0)),2000)
})
test('dividends pay holders from real earnings without overspending reserves',()=>{
  const s=create(1), issue=s.exchange.issues[0], issuer=s.companies[issue.id]
  act(s,0,{type:'BUY_SHARES',target:issuer.id,cents:issue.cents,quantity:1000})
  const c=s.companies[0], before=c.cash
  issue.listed=s.day-29
  issuer.history=Array.from({length:29},(_,i)=>({day:i,profit:600,revenue:2000}))
  const reserves=issuer.cash
  advance(s)
  assert.ok(issue.dividend>0)
  assert.ok(issue.dividend*issue.shares/100<reserves*.05)
  assert.equal(c.cash,before+issue.dividend*10)
})
test('contract counteroffers, bilateral approval, payment and storage limit',()=>{
  const s=create(), b=open(s), prod=b.id, x=s.exchange
  act(s,0,{type:'CLEAR',business:prod})
  act(s,0,{type:'MANAGE',business:prod,production:0})
  const offer={type:'PROPOSE_CONTRACT',business:prod,kind:'supply',seller:1,days:7,quantity:b.capacity,rate:4}
  reject(s,1,offer)
  reject(s,0,{...offer,kind:['supply']})
  reject(s,0,{...offer,rate:-1})
  act(s,0,offer)
  reject(s,0,offer)
  const o=x.contracts[0]
  assert.equal(o.status,'pending')
  reject(s,0,{type:'ACCEPT_CONTRACT',id:o.id,rate:o.rate})
  act(s,1,{type:'COUNTER_CONTRACT',id:o.id,rate:8})
  reject(s,1,{type:'ACCEPT_CONTRACT',id:o.id,rate:8})
  reject(s,0,{type:'ACCEPT_CONTRACT',id:o.id,rate:4})
  act(s,0,{type:'ACCEPT_CONTRACT',id:o.id,rate:8})
  reject(s,0,{type:'ACCEPT_CONTRACT',id:o.id,rate:8})
  advance(s,2)
  assert.equal(b.stock,b.capacity)
  assert.equal(b.inventoryCost,b.stock*8)
  assert.equal(o.missed,1)
  act(s,0,{type:'CANCEL_CONTRACT',id:o.id})
  assert.equal(x.contracts.length,0)
  act(s,0,{...offer,kind:'freight',seller:null,rate:1,quantity:1})
  const next=x.contracts[0]
  assert.equal(next.status,'counter')
  assert.equal(next.rate,targetRate(s,b,'freight',7,1,null))
  act(s,0,{type:'ACCEPT_CONTRACT',id:next.id,rate:next.rate})
  advance(s,2)
  assert.ok(contractInput(s,b)<1)
  advance(s,6)
  assert.equal(contractInput(s,b),1)
})
test('human takeover requires matching asset set and confirmation from seller',()=>{
  const s=create(), b=open(s,1), c=s.companies[0], t=s.companies[1], x=s.exchange
  const initial=c.cash, offer={type:'OFFER_MERGER',target:t.id,amount:10000}
  act(s,0,offer)
  assert.equal(c.cash,initial-offer.amount)
  const accept={type:'ACCEPT_MERGER',id:x.deals[0].id,amount:offer.amount}
  reject(s,0,accept)
  act(s,1,{type:'CLOSE',business:b.id})
  reject(s,1,accept)
  act(s,0,{type:'DECLINE_MERGER',id:accept.id})
  assert.equal(c.cash,initial)
  const replacement=open(s,1), original=t.cash
  act(s,0,offer)
  const id=x.deals[0].id
  act(s,1,{...accept,id})
  assert.equal(t.cash,original+offer.amount)
  assert.equal(c.cash,initial-offer.amount)
  assert.equal(replacement.owner,c.id)
  reject(s,1,{...accept,id})
})
test('AI merger integrates ownership and stays deterministic for 200 days',()=>{
  const s=create(3), c=s.companies[0], target=s.companies[2], id=target.id
  const ask=acquisition(s,0,id).ask
  c.cash+=ask
  const initial=c.cash, proceeds=target.cash
  act(s,0,{type:'OFFER_MERGER',target:id,amount:Math.floor(ask*.84)})
  const counter=s.exchange.deals[0]
  assert.equal(counter.amount,ask)
  act(s,0,{type:'ACCEPT_MERGER',id:counter.id,amount:ask})
  assert.equal(target.mergedInto,0)
  assert.equal(c.cash,initial+proceeds-ask)
  assert.equal(issueOf(s,id),undefined)
  assert.equal(s.businesses.some(b=>b.owner===id),false)
  const resumed=JSON.parse(JSON.stringify(s))
  advance(s,200)
  advance(resumed,200)
  assert.ok(JSON.stringify(s)===JSON.stringify(resumed))
  assert.equal(s.businesses.some(b=>b.owner===id),false)
  assert.ok(s.exchange.issues.every(i=>Number.isSafeInteger(i.cents)&&i.cents>=1))
})
test('all four views render with zero AI and several competitors',async()=>{
  for (const n of [0,3]) {
    const s=create(n)
    const ctx={state:s,me:s.companies[0],render:()=>{}}
    for (const page of ['garage','deals','contracts','stocks']) {
      const html=trading(page,ctx)
      assert.ok(html.length>100)
      assert.doesNotMatch(html,/undefined|NaN/)
    }
    open(s)
    for (const id of ['auction','fleet','build','listings']) {
      await tradeClick('trade-tab',{dataset:{id}},ctx)
      assert.doesNotMatch(trading('garage',ctx),/undefined|NaN/)
    }
  }
})
