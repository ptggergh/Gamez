import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createWorld,advance,act} from '../engine.js'
import {industries,products} from '../catalog.js'
import {quote,credit,report,worth,propertyCost,freightRate} from '../economy.js'
import {procurement} from '../surplus.js'

const industry=name=>industries.find(i=>i.name===name).id
const command=(s,type,data={})=>act(s,0,{type,...data})
function open(s,name,lot=0,settings={}){
  command(s,'OPEN',{lot,industry:industry(name),...settings})
  return s.businesses.at(-1)
}
function rejects(s,a,id=0){
  const snapshot=JSON.stringify(s)
  assert.throws(()=>act(s,id,a))
  assert.equal(JSON.stringify(s)===snapshot,true,'Rejected action mutated state '+a.type)
}
function invariant(s) {
  const workers=new Set(), locations=new Set()
  for(const b of s.businesses){
    assert.equal(s.lots[b.lot].business,b.id)
    assert(!locations.has(b.lot))
    locations.add(b.lot)
    assert.equal(b.profit,b.revenue-b.expenses)
    assert(b.stock>=0&&b.stock<=b.capacity)
    assert(Number.isSafeInteger(b.stock)&&Number.isSafeInteger(b.inventoryCost)&&b.inventoryCost>=0)
    assert(b.stock>0||b.inventoryCost===0)
    for(const w of b.staff){
      assert(!workers.has(w.id))
      workers.add(w.id)
    }
    assert(industries[b.industry].products.includes(b.product))
    assert(s.companies[b.owner].mergedInto==null&&!s.companies[b.owner].bankrupt)
  }
  for(const c of s.companies){
    assert(Number.isSafeInteger(c.cash)&&Number.isSafeInteger(c.debt))
    assert.equal(c.profit,c.revenue-c.expenses)
    assert(Number.isSafeInteger(worth(s,c.id)))
  }
  for(const m of Object.values(s.markets))assert(m.price>=.55&&m.price<2.26&&m.history.length<=90)
  assert(s.inflation>.6&&s.inflation<1.5)
}

test('catalog, equal starting capital and deterministic JSON replay',()=>{
  const s=createWorld({seed:901})
  assert.equal(s.lots.length,2592)
  assert(s.districts.reduce((x,y)=>x+y.population,0)>50000)
  assert(industries.length>=100&&products.length>=1000)
  assert.equal(s.companies[0].cash,10000)
  assert(s.companies.slice(1).every(c=>c.cash<10000))
  assert(s.businesses.some(b=>b.forSale))
  for(const i of industries)for(const product of i.products){
    assert.equal(products[product].industry,i.id)
    const q=quote(s,0,0,i.id,{product,staff:i.staff})
    assert(q.cost>0&&q.capacity>=q.stock&&q.stock>=1&&Number.isSafeInteger(q.profit))
  }
  advance(s,70)
  const replay=JSON.parse(JSON.stringify(s))
  advance(s,68)
  for(let j=0;j<68;j++)advance(replay)
  assert.equal(JSON.stringify(s)===JSON.stringify(replay),true)
})

test('purchase, lease, ownership, sale and duplicate protection across actors',()=>{
  const s=createWorld({humans:[{name:'East'},{name:'West'}],capital:1e6,ai:0})
  const c=s.companies[0],lot=s.lots.find(l=>!l.built)
  command(s,'BUY_LOT',{lot:lot.id})
  rejects(s,{type:'BUY_LOT',lot:lot.id},1)
  rejects(s,{type:'SELL_LOT',lot:lot.id},1)
  command(s,'BUILD',{lot:lot.id})
  const sale=propertyCost(lot,'SELL_LOT')
  assert(sale+c.cash<1e6)
  command(s,'TOGGLE_RENT',{lot:lot.id})
  act(s,1,{type:'OPEN',lot:lot.id,industry:0})
  rejects(s,{type:'OPEN',lot:lot.id,industry:0})
  const b=s.businesses[0]
  rejects(s,{type:'CLOSE',business:b.id})
  const cash=c.cash
  advance(s)
  assert(c.cash>cash)
  assert.equal(c.breakdown.rentalIncome,lot.rent)
  command(s,'SELL_LOT',{lot:lot.id})
  assert.equal(lot.owner,null)
  act(s,1,{type:'LIST',business:b.id,amount:4000})
  rejects(s,{type:'BUY_BUSINESS',business:b.id,amount:-1})
  command(s,'BUY_BUSINESS',{business:b.id,amount:4000})
  assert.equal(b.owner,0)
  rejects(s,{type:'BUY_BUSINESS',business:b.id,amount:4000})
  command(s,'CLOSE',{business:b.id})
  assert.equal(lot.business,null)
})

test('worker progression, delegated pricing, stock controls and loss accounting',()=>{
  const s=createWorld({ai:0,capital:45000})
  const b=open(s,'Coffee shop'),c=s.companies[0]
  const business=b.id
  rejects(s,{type:'MANAGE',business,managed:true})
  const w=s.candidates.find(x=>x.management>=58&&x.role.match(/Executive|manager/)&&x.skill>=40)||s.candidates[0]
  command(s,'HIRE',{business,employee:w.id})
  rejects(s,{type:'HIRE',business,employee:w.id})
  const old=w.skill
  command(s,'TRAIN',{business,employee:w.id})
  command(s,'MANAGE',{business,wage:w.wage,managed:true,storage:2,price:135})
  advance(s,5)
  assert(w.skill>old&&w.training===0)
  command(s,'RESEARCH',{id:'cold'})
  advance(s,11)
  assert(c.research.includes('cold'))
  command(s,'FIRE',{business,employee:w.id})
  assert(!b.managed)
  command(s,'CLEAR',{business})
  assert(!b.auto)
  const before=c.cash
  advance(s)
  assert.equal(b.revenue,0)
  assert.equal(c.cash,before-c.expenses)
  rejects(s,{type:'ORDER',business,quantity:b.capacity+1})
  command(s,'ORDER',{business,quantity:b.capacity})
  assert.equal(b.stock,b.capacity)
  rejects(s,{type:'MANAGE',business,storage:1})
  rejects(s,{type:'MANAGE',business,price:Infinity})
  rejects(s,{type:'MANAGE',business,ads:-20})
  rejects(s,{type:'MANAGE',business,product:0})
  const cash=c.cash
  const cost=b.inventoryCost
  advance(s)
  assert.equal(c.cash+b.inventoryCost,cash+cost+c.profit)
  assert.equal(b.expenses,b.breakdown.payroll+b.breakdown.rent+b.breakdown.power+b.breakdown.maintenance+b.breakdown.carrying+b.breakdown.overhead+b.breakdown.goods+b.ads)
  invariant(s)
})

test('loan amortization, distress and restart',()=>{
  const s=createWorld({ai:0})
  const c=s.companies[0]
  rejects(s,{type:'BORROW',amount:-1})
  rejects(s,{type:'BORROW',amount:credit(s,0)+1})
  command(s,'BORROW',{amount:5400})
  assert.equal(c.debt,5400)
  advance(s,180)
  assert.equal(c.debt,0)
  assert(c.cash<10000)
  open(s,'Coffee shop',0,{ads:5100})
  advance(s,12)
  assert(c.bankrupt)
  rejects(s,{type:'BORROW',amount:2000})
  command(s,'RECOVER')
  assert(!c.bankrupt&&c.cash===3500)
  open(s,'Food truck')
  advance(s,3)
  invariant(s)
})

test('connected producers, consumer sales, storage and market responses',()=>{
  const s=createWorld({ai:0,capital:1e6})
  const h=s.options.size**2
  const farm=open(s,'Grain farm',6*h,{staff:1})
  const shop=open(s,'Bakery',7*h,{staff:2})
  command(s,'MANAGE',{business:farm.id,route:shop.id})
  command(s,'CLEAR',{business:shop.id})
  advance(s,2)
  assert(farm.pipeline.length===2&&farm.output===0)
  assert.equal(shop.stock,0)
  advance(s,5)
  assert(farm.output>0&&shop.revenue>0)
  assert.notEqual(s.markets.Grain.price,1)
  assert(s.markets.Grain.history.length>1)
  const poor=quote(s,0,3*h,industry('Luxury dealership'),{staff:5})
  const rich=quote(s,0,h,industry('Luxury dealership'),{staff:5})
  assert(rich.demand>poor.demand)
  const expensive=quote(s,0,h,industry('Luxury dealership'),{price:185,staff:5})
  assert(rich.demand>expensive.demand)
  command(s,'EXPAND')
  assert.equal(s.lots.length,2*18*h)
  advance(s,95)
  invariant(s)
})

test('shared used equipment and bulk inventory quotes cannot be spoofed or replayed',()=>{
  const s=createWorld({humans:[{name:'East'},{name:'West'}],ai:0})
  const b=open(s,'Coffee shop')
  const id=s.lots.find(l=>l.built&&l.id>0).id
  act(s,1,{type:'OPEN',industry:b.industry,lot:id})
  const other=s.businesses.at(-1)
  const offer=procurement(s,b).find(x=>x.part==='equipment')
  const command={type:'BUY_SURPLUS',business:b.id,offer:offer.id,amount:offer.amount,quantity:1,product:b.product}
  rejects(s,{...command,amount:-1})
  rejects(s,command,1)
  assert(procurement(s,other).some(x=>x.id===offer.id))
  const cash=s.companies[0].cash
  act(s,0,command)
  assert.equal(s.companies[0].cash,cash-offer.amount)
  assert.equal(b.equipment,2)
  assert(!procurement(s,other).some(x=>x.id===offer.id))
  rejects(s,command)
  const stock=procurement(s,b).find(x=>x.part==='stock')
  const before=b.stock
  act(s,0,{...command,offer:stock.id,quantity:stock.quantity,amount:stock.amount})
  assert.equal(b.stock,before+stock.quantity)
  assert(report(s,b).throughput<report(s,{...b,condition:{}}).throughput)
  advance(s,7)
  assert(procurement(s,b).some(x=>x.part==='equipment'))
  rejects(s,command)
})

test('management overhead, wage competition and intercity transport',()=>{
  const s=createWorld({humans:[{name:'A'},{name:'B'}],ai:0,capital:1e6})
  const local=open(s,'Grocery store',0,{staff:1,wage:90})
  assert.equal(report(s,local).management,0)
  const same=open(s,'Grocery store',144,{staff:1})
  assert(report(s,local).management>0)
  command(s,'EXPAND')
  const remote=open(s,'Grocery store',18*144,{staff:1})
  assert(freightRate(s,local,remote)>freightRate(s,local,same))
  const worker=local.staff[0]
  worker.skill=80
  worker.wage=88
  act(s,1,{type:'OPEN',lot:288,industry:industry('Department store'),wage:160})
  const dest=s.businesses.at(-1)
  const manager=s.candidates.find(x=>x.role==='Executive'||x.role.includes('manager'))
  act(s,1,{type:'HIRE',business:dest.id,employee:manager.id})
  act(s,1,{type:'MANAGE',business:dest.id,managed:true})
  advance(s,6)
  assert(!local.staff.includes(worker)&&dest.staff.includes(worker))
  assert(s.news.some(x=>x.title.includes(worker.name)&&x.text.includes('higher wage')))
  invariant(s)
})

test('multi-year runs, different difficulty levels and largest initial world',()=>{
  for(const [seed,ai,intelligence] of [[8,6,1],[55,8,2],[668,19,4]]){
    const s=createWorld({seed,ai,intelligence,size:16,volatility:2,complexity:2})
    const start=performance.now()
    for(let n=0;n<36;n++){
      advance(s,30)
      invariant(s)
    }
    const active=s.companies.filter(c=>c.ai&&!c.bankrupt&&c.mergedInto==null)
    assert(active.length>ai/2)
    assert(s.businesses.length>active.length)
    assert(active.every(c=>c.history.length))
    console.log({seed,days:s.day,companies:active.length,businesses:s.businesses.length,ms:Math.round(performance.now()-start),saveBytes:JSON.stringify(s).length})
  }
})
