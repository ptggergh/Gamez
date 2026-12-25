import { industries } from './catalog.js'
import { news, random } from './utils.js'
import { report, value } from './economy.js'
import { classes, makeLot, appraisal, modelsById, bound, noise } from './motor.js'

function check(ok, reason) {
  if (!ok) throw new Error(reason)
}
function cost(n) {
  check(Number.isSafeInteger(n) && n > 0, 'Enter a positive whole dollar amount.')
  return n
}
function debit(c, amount) {
  check(c.cash >= cost(amount), 'Insufficient cash for this transaction.')
  c.cash -= amount
}
const active = c => c && !c.bankrupt && c.mergedInto == null
const owns = (s,id,biz) => s.businesses.find(b => b.id === biz && b.owner === id)
const ownCars = (s,id) => s.exchange.cars.filter(car => car.owner === id)
const autoKind = b => industries[b.industry].name
const est = (s,car) => appraisal(car, s.exchange.index)
const reserve = lot => lot.bid || lot.ask
const trailing = c => c.history.slice(-30).reduce((total,row)=>total+row.profit,0)

export function initExchange(s) {
  const x = s.exchange = {
    index:classes.map(() => 1), lots:[], cars:[], models:[], issues:[],
    serial:0, contracts:[], deals:[], ledger:[], sequence:0
  }
  replenish(s)
  for (const c of s.companies) {
    if (c.ai) list(s,c,false)
  }
}

function log(s,id,text,amount=0) {
  const x = s.exchange
  x.ledger.unshift({day:s.day,id,text,amount})
  if (x.ledger.length > 140) x.ledger.pop()
}

export function holdingValue(s,id) {
  const x = s.exchange
  if (!x) return 0
  let total = 0
  for (const car of x.cars) if (car.owner === id) total += Math.floor(est(s,car).value * .77)
  for (const lot of x.lots) if (lot.bidder === id) total += lot.bid
  for (const issue of x.issues) total += Math.floor((issue.holdings[id] || 0) * issue.cents / 100)
  for (const d of x.deals) if (d.buyer === id && d.status === 'pending') total += d.amount
  return total
}

export function resetExchange(s,id) {
  const x = s.exchange
  if (!x) return
  x.cars = x.cars.filter(car => car.owner !== id)
  x.models = x.models.filter(line => line.owner !== id)
  x.issues = x.issues.filter(issue => issue.id !== id)
  for (const issue of x.issues) delete issue.holdings[id]
  for (const lot of x.lots) if (lot.bidder === id) { lot.bidder=null; lot.bid=0 }
  x.contracts = x.contracts.filter(order => order.buyer !== id && order.seller !== id)
  s.companies[id].subsidiaries=[]
  cancelDeals(s,id)
}

function replenish(s) {
  const x = s.exchange
  while (x.lots.length < 18) {
    const car = makeLot(s.seed,x.serial++,s.day)
    const listed = est(s,car).value
    car.ask = Math.round(listed * (car.auction ? .64 : (.72 + noise(s.seed,car.id,'discount') * .39)))
    x.lots.push(car)
  }
}

export function bidStep(car) { return Math.max(25,Math.ceil(reserve(car)*.045)) }
export function nextBid(car) { return car.bid ? car.bid + bidStep(car) : car.ask }

function takeCar(s,c,lot,paid) {
  const {id,model,age,miles,condition} = lot
  s.exchange.cars.push({id,model,age,miles,condition,owner:c.id,basis:paid,placement:null,ask:0})
  s.exchange.lots = s.exchange.lots.filter(l => l !== lot)
  log(s,c.id,(lot.auction ? 'Won ' : 'Purchased ')+modelsById[model].name,lot.auction ? 0 : -paid)
}
function escrow(s,c,lot,amount) {
  check(lot.bidder !== c.id,'You already hold the highest bid.')
  check(cost(amount) >= nextBid(lot),'Bid has changed. Refresh the listing to raise it.')
  debit(c,amount)
  if (lot.bidder != null) {
    s.companies[lot.bidder].cash += lot.bid
    log(s,lot.bidder,'Outbid · funds released',lot.bid)
  }
  lot.bidder=c.id
  lot.bid=amount
  log(s,c.id,'Bid held on '+modelsById[lot.model].name,-amount)
}

export function fleetRole(b) {
  if (!b) return null
  const name=autoKind(b)
  if (/dealership|auto auction|car dealer|vehicle auction/i.test(name)) return 'showroom'
  if (/car rental|rental car|taxi|ride.?share/i.test(name)) return 'rental'
  if (/courier|trucking|car transport|delivery|logistics|vehicle transport|shipping/i.test(name) || b.delivery) return 'transport'
  return null
}
export const isPlant = b => /(?:vehicle|auto|car) (?:manufactur|assembl|plant)/i.test(autoKind(b))
export function workshop(s,id) {
  return s.businesses.find(b => b.owner === id && /repair shop|auto repair|tuning|detail|mechanic/i.test(autoKind(b)) && b.staff.length)
}
export function serviceRate(s,id) {
  if (workshop(s,id)) return .62
  const agreements=s.exchange.contracts.filter(o=>o.buyer===id && o.status==='active' && o.kind==='service' && o.paid>=s.day-1 && owns(s,id,o.business))
  if (!agreements.length) return 1
  return agreements.some(o=>o.seller!=null && workshop(s,o.seller)) ? .69 : .8
}
export function restoration(s,c,car) {
  return Math.ceil(est(s,car).restore * serviceRate(s,c.id) * (.6+.4*s.markets.Parts.price))
}
export function designCost(kind) { return Math.round(classes[kind][1]*.62) }

function vehicleAction(s,c,a) {
  const x = s.exchange
  if (a.type === 'BID' || a.type === 'BUY_CAR') {
    const lot=x.lots.find(l => l.id === a.id)
    check(lot && lot.ends > s.day,'This vehicle is no longer for sale.')
    if (a.type === 'BID') {
      check(lot.auction,'This listing has a fixed price.')
      escrow(s,c,lot,a.amount)
    } else {
      check(!lot.auction && a.amount === lot.ask,'The listing has changed.')
      debit(c,lot.ask)
      takeCar(s,c,lot,lot.ask)
    }
    return
  }
  if (a.type === 'BUILD_CAR') {
    const b=owns(s,c.id,a.business)
    check(b && isPlant(b) && b.staff.length && b.stock >= 1,'A staffed vehicle plant with inventory is required.')
    check(!x.models.some(m => m.business === b.id),'There is already a model in production at this plant.')
    check(Number.isInteger(a.kind) && a.kind >= 0 && a.kind < classes.length,'Unknown vehicle class.')
    check(typeof a.name==='string' && a.name.trim().length >= 2 && a.name.trim().length <= 28 && !/[<>\u0000-\u001f]/.test(a.name),'Use 2–28 characters without angle brackets.')
    const [,msrp,,demand]=classes[a.kind], amount=designCost(a.kind)
    const skill=b.staff.reduce((n,e)=>n+e.skill,0)/b.staff.length
    const reliability=Math.round(bound(52+skill*.33+b.equipment*3+(c.research.includes("vehicles")?8:0),50,99))
    const design={name:(c.brand||c.name)+' '+a.name.trim(),kind:a.kind,msrp,reliability,demand,rare:false}
    debit(c,amount)
    const materials=Math.round(b.inventoryCost/b.stock)
    b.inventoryCost-=materials
    b.stock--
    x.models.push({business:b.id,design,basis:amount+materials,owner:c.id,days:7-b.equipment})
    log(s,c.id,'Assembly · '+design.name,-amount)
    return
  }
  const car = x.cars.find(l => l.id === a.id && l.owner === c.id)
  check(car, 'Vehicle unavailable.')
  if (a.type === 'RESTORE') {
    check(car.condition < 100,'Condition is already 100%.')
    const amount=restoration(s,c,car)
    check(a.amount === amount,'Repair estimate has changed. Check your garage.')
    debit(c,amount)
    car.condition=100
    car.basis+=amount
    log(s,c.id,'Restoration · '+est(s,car).name,-amount)
  } else if (a.type === 'ASSIGN_CAR') {
    if (a.business === null) { car.placement=null; car.ask=0; return }
    const b=owns(s,c.id,a.business), role=fleetRole(b)
    check(role,'That operation cannot use this vehicle.')
    check(x.cars.filter(o => o!==car && o.placement===b.id).length < 2*b.storage+b.staff.length,'Fleet limit reached. Hire staff or expand storage.')
    const ask=role === 'showroom' ? cost(a.amount) : 0
    car.placement=b.id
    car.ask=ask
  } else if (a.type === 'SELL_CAR') {
    const v=est(s,car), amount=Math.floor(v.value*.77)
    check(a.amount === amount,'The market quote changed. Review the new offer.')
    c.cash+=amount
    x.cars=x.cars.filter(o => o!==car)
    log(s,c.id,'Wholesale · '+v.name,amount)
  } else throw new Error('Unknown vehicle command.')
}

function motorDay(s) {
  const x=s.exchange
  const dealerships=s.businesses.filter(b => fleetRole(b) === 'showroom')
  x.index=classes.map((_,kind) => {
    const economy=(s.confidence-1) * (kind===0 ? -.75 : kind===7 || kind===3 ? 1.9 : .74)
    const supply=x.cars.filter(car=>car.ask && (car.design||modelsById[car.model]).kind===kind).length
    const seasonal=.046*Math.sin(s.day/57+kind)
    const showroomPressure=dealerships.length*.003 + supply*.019
    const market=.66*s.inflation+.34*s.markets.Vehicles.price
    const target=bound(market * (1+economy+seasonal-showroomPressure),.5,1.75)
    return .82*x.index[kind]+.18*target
  })
  for (const lot of [...x.lots]) {
    if (lot.ends<=s.day) {
      if (lot.bidder!=null) takeCar(s,s.companies[lot.bidder],lot,lot.bid)
      else x.lots=x.lots.filter(l=>l!==lot)
      continue
    }
    if (!lot.auction || random(s)>.54) continue
    const min=nextBid(lot), worth=est(s,lot).value
    const bidders=s.companies.filter(c => c.ai && active(c) && c.id!==lot.bidder &&
      c.cash > min*2.4 && ownCars(s,c.id).length < 4)
    if (!bidders.length) continue
    const c=bidders[Math.floor(random(s)*bidders.length)]
    const dealer = dealerships.some(b => b.owner===c.id)
    if (min <= worth*(dealer ? .97 : .74)) escrow(s,c,lot,min)
  }
  replenish(s)
  x.models=x.models.filter(m => {
    const b=owns(s,m.owner,m.business)
    if (!b) { log(s,m.owner,'Assembly cancelled · plant transferred'); return false }
    if (!b.staff.length || --m.days>0) return true
    x.cars.push({id:x.serial++,owner:b.owner,design:m.design,basis:m.basis,age:0,miles:0,condition:100,ask:0,placement:null})
    news(s,m.design.name+' rolls off the line',b.name+' completed a new '+classes[m.design.kind][0].toLowerCase()+' model.')
    return false
  })
  x.cars=x.cars.filter(car=>{
    const c=s.companies[car.owner]
    car.age++
    if (c.ai && car.placement==null) {
      const dealer=dealerships.find(b=>b.owner===c.id && b.staff.length && x.cars.filter(o=>o.placement===b.id).length<2*b.storage+b.staff.length)
      if (dealer) { car.placement=dealer.id; car.ask=est(s,car).value }
      else { c.cash+=Math.floor(est(s,car).value*.77); return false }
    }
    if (car.placement==null) return true
    const b=owns(s,c.id,car.placement), role=fleetRole(b)
    if (!role || ((role==='showroom') !== !!car.ask)) { car.placement=null; car.ask=0; return true }
    if (!b.staff.length || car.condition<20) return true
    const q=est(s,car)
    if (role==='showroom') {
      const traffic=s.lots[b.lot].traffic
      const sale=bound((1.26-car.ask/q.value)*q.demand*traffic*(.65+b.service*.15+(c.research.includes("vehicles")?.12:0)),0,.9)
      if (random(s)<sale) {
        const net=Math.floor(car.ask*.975)
        c.cash+=net
        c.profit+=net-car.basis
        c.revenue+=net
        c.expenses+=car.basis
        log(s,c.id,'Showroom · '+q.name,net)
        return false
      }
    } else {
      const used=random(s)<bound(q.demand*(.34+.084*b.service),.12,.91)
      if (used && car.condition>=20) {
        car.miles+=Math.round(25+random(s)*95)
        if (random(s)<(1.24-q.reliability*.01)) car.condition--
        const net=role==='rental' ? Math.round((9+q.value*.0019)*q.demand*car.condition/100) : -3
        income(c,net)
        if (!c.ai && role==='rental') log(s,c.id,'Hire · '+q.name,net)
      }
    }
    return true
  })
}

export const issueOf = (s,id) => s.exchange.issues.find(o=>o.id===id)
export const available = issue => issue.shares-7000-Object.values(issue.holdings).reduce((n,m)=>n+m,0)
export const buyPrice = (issue,n) => Math.ceil(n*issue.cents*101/10000)
export const sellPrice = (issue,n) => Math.floor(n*issue.cents*99/10000)
export function valuation(s,c,assetsOnly=false) {
  const firms=s.businesses.filter(b=>b.owner===c.id)
  const buildings=s.lots.reduce((n,l)=>n+(l.owner===c.id ? l.price : 0),0)
  const operations=firms.reduce((n,b)=>n+value(s,b),0)
  const enterprise=buildings+operations+(assetsOnly ?
    ownCars(s,c.id).reduce((n,car)=>n+Math.floor(est(s,car).value*.77),0) :
    c.cash-c.debt+holdingValue(s,c.id))
  const profit=assetsOnly ? firms.reduce((n,b)=>n+b.profit,0) : trailing(c)/Math.max(1,Math.min(30,c.history.length))
  const market=firms.reduce((n,b)=>n+b.share,0)/Math.max(1,firms.length)
  const orders=s.exchange.contracts.filter(o=>o.status==='active' && o.seller===c.id).length
  const growth=(c.history.at(-1)?.revenue||0)-(c.history.at(-15)?.revenue||0)
  const goodwill=Math.max(0,profit*36+growth*2+orders*120+c.reputation*20+market*10)
  return Math.max(100,Math.round(enterprise+goodwill*bound(s.confidence,.7,1.4)))
}
export function ipoPrice(s,c) {
  return Math.max(1,Math.floor(valuation(s,c)/70))
}
function list(s,c,ipo) {
  const cents=ipo ? ipoPrice(s,c) : Math.max(1,Math.floor(valuation(s,c)/100))
  s.exchange.issues.push({id:c.id,shares:10000,cents,history:[cents],holdings:{},dividend:0,listed:s.day})
  if (ipo) {
    const amount=cents*30
    c.cash+=amount
    log(s,c.id,'IPO proceeds',amount)
    news(s,c.name+' goes public','Investors bought 3,000 newly issued shares for $'+amount.toLocaleString('en-US')+'.')
  }
}

function issueAction(s,c,a) {
  if (a.type==='IPO') {
    check(!issueOf(s,c.id),'This company is already listed.')
    check(s.businesses.some(b=>b.owner===c.id) && c.history.length>=7 && trailing(c)>0,'Record seven days of trading and positive trailing earnings before listing.')
    check(a.cents===ipoPrice(s,c),'Valuation changed. Review the updated terms.')
    list(s,c,true)
    return
  }
  const issue=issueOf(s,a.target)
  check(issue && active(s.companies[issue.id]),'The company is no longer trading.')
  check(a.cents===issue.cents,'Share quote changed. Please review the new price.')
  const n=a.quantity
  check(Number.isSafeInteger(n) && n>=1 && n<=3000,'Enter a whole number of shares between 1 and 3,000.')
  const held=issue.holdings[c.id]||0
  const text=n+(n===1?' share · ':' shares · ')+s.companies[issue.id].name
  if (a.type==='BUYBACK') {
    check(issue.id===c.id && n<=available(issue),'Only your own publicly available float can be retired.')
    const amount=buyPrice(issue,n)
    debit(c,amount)
    issue.shares-=n
    log(s,c.id,'Retired '+text,-amount)
  } else if (a.type==='BUY_SHARES') {
    check(issue.id!==c.id && n<=available(issue),'Insufficient public float.')
    const amount=buyPrice(issue,n)
    debit(c,amount)
    issue.holdings[c.id]=held+n
    log(s,c.id,'Bought '+text,-amount)
  } else if (a.type==='SELL_SHARES') {
    check(issue.id!==c.id && n<=held,'Insufficient shares to sell.')
    const amount=cost(sellPrice(issue,n))
    issue.holdings[c.id]=held-n
    c.cash+=amount
    log(s,c.id,'Sold '+text,amount)
  } else throw new Error('Unknown share transaction.')
}

function issueDay(s) {
  for (const c of s.companies) if (c.ai && active(c) && !issueOf(s,c.id) && trailing(c)>0) list(s,c,false)
  for (const issue of s.exchange.issues) {
    const c=s.companies[issue.id]
    if (!active(c)) continue
    const period=s.day-issue.listed
    if (period>0 && period%30===0) {
      // Founders reinvest their portion. Cash leaves only for outside shares.
      const cash=Math.max(0,Math.min(c.cash*.04,trailing(c)*.24))
      issue.dividend=Math.floor(100*cash/issue.shares)
      const payout=Math.ceil((issue.shares-7000)*issue.dividend/100)
      c.cash-=payout
      if (payout>0) log(s,c.id,'Dividends paid',-payout)
      for (const [owner,quantity] of Object.entries(issue.holdings)) {
        const amount=Math.floor(quantity*issue.dividend/100)
        if (amount>0) {
          s.companies[owner].cash+=amount
          log(s,Number(owner),'Dividend · '+c.name,amount)
        }
      }
    }
    const target=valuation(s,c)*100/issue.shares
    issue.cents=Math.max(1,Math.round(issue.cents*.7+target*.3))
    issue.history.push(issue.cents)
    if (issue.history.length>120) issue.history.shift()
  }
}

function cancelDeals(s,id) {
  const x=s.exchange
  x.deals=x.deals.filter(d => {
    if (d.seller!==id && d.buyer!==id) return true
    if (d.status==='pending') s.companies[d.buyer].cash+=d.amount
    return false
  })
}
export function acquisition(s,buyer,target) {
  const c=s.companies[target]
  const issue=issueOf(s,target)
  const stake=issue ? (issue.holdings[buyer]||0)/issue.shares : 0
  const base=valuation(s,c,!c.ai)
  const premium=c.cash<0 ? .985 : /luxury|conservative|aggress/i.test(c.strategy) ? 1.24 : trailing(c) < 0 ? 1.02 : 1.13
  const ask=Math.ceil(base*premium*(c.ai ? 1-stake : 1))
  return {base,ask,stake}
}
function absorb(s,buyer,seller,amount) {
  const x=s.exchange, incoming=s.businesses.filter(b=>b.owner===seller.id)
  for (const b of incoming) { b.owner=buyer.id; b.forSale=0 }
  for (const lot of s.lots) if (lot.owner===seller.id) lot.owner=buyer.id
  for (const car of x.cars) if (car.owner===seller.id) car.owner=buyer.id
  for (const line of x.models) if (line.owner===seller.id) line.owner=buyer.id
  cancelDeals(s,seller.id)
  if (seller.ai) {
    const issue=issueOf(s,seller.id)
    if (issue) {
      const recipients=issue.shares-(issue.holdings[buyer.id]||0)
      for (const [who,n] of Object.entries(issue.holdings)) if (Number(who)!==buyer.id) {
        const payout=Math.floor(amount*n/recipients)
        s.companies[who].cash+=payout
        log(s,Number(who),'Tender · '+seller.name,payout)
      }
    }
    x.issues=x.issues.filter(i=>i.id!==seller.id)
    for (const i of x.issues) {
      const shares=i.holdings[seller.id]||0
      if (i.id===buyer.id) i.shares-=shares
      else if (shares) i.holdings[buyer.id]=(i.holdings[buyer.id]||0)+shares
      delete i.holdings[seller.id]
    }
    for (const lot of x.lots) if (lot.bidder===seller.id) lot.bidder=buyer.id
    buyer.cash+=seller.cash
    const total=buyer.debt+seller.debt
    if (total>0) buyer.interest=(buyer.interest*buyer.debt+seller.interest*seller.debt)/total
    buyer.debt=total
    buyer.payment+=seller.payment
    buyer.research=[...new Set([...buyer.research,...seller.research])]
    seller.cash=0; seller.debt=0; seller.payment=0; seller.mergedInto=buyer.id
  } else {
    seller.cash+=amount
    log(s,seller.id,'Operating portfolio transferred to '+buyer.name,amount)
  }
  x.contracts=x.contracts.filter(o=>{
    if (o.buyer!==seller.id && (o.seller!==seller.id || !seller.ai)) return true
    if (o.status!=='active') return false
    if (o.buyer===seller.id) o.buyer=buyer.id
    if (seller.ai && o.seller===seller.id) o.seller=buyer.id
    return o.seller!==o.buyer
  })
  buyer.largestAcquisition=Math.max(buyer.largestAcquisition||0,amount)
  ;(buyer.subsidiaries??=[]).push({day:s.day,name:seller.name,amount,businesses:incoming.map(b=>b.id)})
  log(s,buyer.id,'Acquisition · '+seller.name,-amount)
  news(s,buyer.name+' acquires '+seller.name,(seller.ai ? 'Merger' : 'Operating asset sale')+' includes '+incoming.length+' businesses for $'+amount.toLocaleString('en-US')+'.')
}

// Hold the buyer's funds against a specific portfolio. A different set of
// branches, staff, land, vehicles or obligations requires a fresh offer.
function portfolio(s,id) {
  const x=s.exchange
  return JSON.stringify([
    s.businesses.filter(b=>b.owner===id).map(b=>[b.id,b.product,b.staff.map(e=>e.id)]),
    s.lots.filter(l=>l.owner===id).map(l=>l.id),
    ownCars(s,id).map(car=>car.id),
    x.models.filter(m=>m.owner===id).map(m=>m.business),
    x.contracts.filter(o=>o.buyer===id&&o.status==='active').map(o=>o.id)
  ])
}
function dealAction(s,c,a) {
  const x=s.exchange
  if (a.type==='OFFER_MERGER') {
    const t=s.companies[a.target]
    check(Number.isInteger(a.target) && active(t) && t!==c,'Select another operating company.')
    check(s.businesses.some(b=>b.owner===t.id) || s.lots.some(l=>l.owner===t.id),'The company no longer holds any operating assets.')
    check(!x.deals.some(d=>d.buyer===c.id && d.seller===t.id),'There is an open negotiation with this company.')
    const {ask,base}=acquisition(s,c.id,t.id)
    check(cost(a.amount)<=c.cash,'Cash required to back the offer.')
    if (!t.ai) {
      debit(c,a.amount)
      x.deals.push({id:++x.sequence,buyer:c.id,seller:t.id,status:'pending',amount:a.amount,ends:s.day+5,portfolio:portfolio(s,t.id),base})
    } else if (a.amount<ask) {
      check(a.amount>=Math.ceil(ask*.65),'Offer declined. Try a price closer to the current valuation.')
      x.deals.push({id:++x.sequence,buyer:c.id,seller:t.id,status:'counter',amount:ask,ends:s.day+4})
    } else {
      debit(c,a.amount)
      absorb(s,c,t,a.amount)
    }
    return
  }
  const d=x.deals.find(v=>v.id===a.id)
  check(d && (d.seller===c.id || d.buyer===c.id) && d.ends>s.day,'Offer unavailable.')
  const t=s.companies[d.seller], buyer=s.companies[d.buyer]
  if (a.type==='DECLINE_MERGER') {
    if (d.status==='pending') buyer.cash+=d.amount
    x.deals=x.deals.filter(o=>o!==d)
  } else if (a.type==='ACCEPT_MERGER') {
    check(active(t) && active(buyer) && d.amount===a.amount,'Terms have changed.')
    if (d.status==='pending') {
      check(!t.ai && c===t,'The operating company must confirm this sale.')
      check(portfolio(s,t.id)===d.portfolio && valuation(s,t,true)>=d.base*.95,'Portfolio changed. Withdraw and submit a new offer.')
    } else {
      check(c===buyer && t.ai,'The buyer must accept the counteroffer.')
      check(d.amount>=acquisition(s,buyer.id,t.id).ask*.96,'Valuation moved. Withdraw and submit a new offer.')
      debit(c,d.amount)
    }
    x.deals=x.deals.filter(o=>o!==d)
    absorb(s,buyer,t,d.amount)
  } else throw new Error('Unknown takeover command.')
}

export const agreement = {
  supply:'Wholesale supply',
  freight:'Freight service',
  service:'Fleet maintenance',
  promotion:'Joint advertising'
}

export function contractInput(s,b) {
  const x=s.exchange
  if (!x || !b || b.id==null) return 1
  let discount=0
  if (fleetRole(b)==='transport') for (const car of x.cars) {
    if (car.owner===b.owner && car.placement===b.id && car.condition>=20 && b.staff.length)
      discount+=(est(s,car).kind===8 ? .044 : .018)
  }
  if (x.contracts.some(o=>o.business===b.id && o.buyer===b.owner && o.kind==='freight' && o.status==='active' && o.paid>=s.day-1))
    discount+=.075
  return 1-Math.min(.19,discount)
}

export function targetRate(s,b,kind,days,quantity,seller) {
  if (kind==='service') return Math.ceil((workshop(s,seller) ? 31 : 22)*(.78+.22*s.markets.Parts.price))
  const price=report(s,b).wholesale
  const advantage=s.businesses.some(producer=>producer.owner===seller &&
    industries[producer.industry].output===industries[b.industry].input && producer.output>0)
  const discount=.03+Math.min(.06,days*.001)+Math.min(.05,quantity/Math.max(1,b.capacity)*.18)+(advantage ? .04 : 0)
  return Math.max(1,Math.ceil(kind==='supply' ? price*(1-discount) : kind==='freight' ?
    Math.max(5,price*b.capacity*.009) : 24+industries[b.industry].staff*4))
}
const penalty = o => Math.ceil(o.rate*o.quantity*Math.min(o.days,5)*.4)
export function exitFee(o) { return o.status==='active' ? penalty(o) : 0 }

function sign(s,o) {
  o.status='active'
  o.ends=s.day+o.days
  log(s,o.buyer,'Signed · '+agreement[o.kind])
}
function orderAction(s,c,a) {
  const x=s.exchange
  if (a.type==='PROPOSE_CONTRACT') {
    const b=owns(s,c.id,a.business), seller=s.companies[a.seller]
    check(b && typeof a.kind==='string' && Object.hasOwn(agreement,a.kind),'Select a business and contract type.')
    if (a.kind==='service') check(fleetRole(b) && !x.contracts.some(o=>o.kind==='service'&&o.buyer===c.id),'Fleet service requires a fleet-capable branch without an existing fleet service plan.')
    check(a.seller===null || (Number.isInteger(a.seller) && active(seller) && seller!==c),'Select an available partner.')
    check(!x.contracts.some(o=>o.business===b.id && o.kind===a.kind),'That branch already has such an agreement or proposal.')
    check([7,14,30,60].includes(a.days),'Select a standard term.')
    const quantity=cost(a.quantity)
    check(quantity<=Math.min(10000,b.capacity) && (a.kind==='supply' || quantity===1),'Check available storage and quantity.')
    const rate=cost(a.rate)
    check(rate<=1e6 && rate*quantity<=c.cash,'Keep enough cash to cover at least one delivery.')
    const target=targetRate(s,b,a.kind,a.days,quantity,a.seller)
    const o={id:++x.sequence,buyer:c.id,seller:a.seller,business:b.id,kind:a.kind,rate,quantity,days:a.days,
      product:b.product,status:'pending',ends:s.day+5,paid:-1,units:0,spend:0,missed:0}
    if (!seller || seller.ai) {
      if (rate>=target) sign(s,o)
      else { o.rate=target; o.status='counter' }
    }
    x.contracts.push(o)
    return
  }
  const o=x.contracts.find(order=>order.id===a.id)
  check(o && (c.id===o.seller || c.id===o.buyer),'Contract unavailable.')
  const b=owns(s,o.buyer,o.business)
  if (a.type==='CANCEL_CONTRACT') {
    const amount=exitFee(o)
    if (amount && b && b.product===o.product) {
      debit(c,amount)
      const other=c.id===o.buyer ? o.seller : o.buyer
      if (other!=null) s.companies[other].cash+=amount
      log(s,c.id,'Early cancellation',-amount)
    }
    x.contracts=x.contracts.filter(v=>v!==o)
    return
  }
  check(b && b.product===o.product && o.ends>s.day,'The original product or branch is unavailable.')
  const eligible=(o.status==='pending' && c.id===o.seller) || (o.status==='counter' && c.id===o.buyer)
  check(eligible,'Awaiting the other party’s decision.')
  if (a.type==='ACCEPT_CONTRACT') {
    check(o.rate===a.rate && s.companies[o.buyer].cash>=o.rate*o.quantity,'Review current rate and available cash.')
    sign(s,o)
  } else if (a.type==='COUNTER_CONTRACT') {
    check(o.status==='pending' && cost(a.rate)<=1e6,'Enter a valid counteroffer.')
    o.rate=a.rate
    o.ends=s.day+5
    o.status='counter'
  } else throw new Error('Unknown contract command.')
}

function income(c,net) {
  c.cash+=net
  c.profit+=net
  if (net>0) c.revenue+=net
  else c.expenses-=net
}
function orderDay(s) {
  const x=s.exchange
  x.deals=x.deals.filter(d=>{
    if (d.ends>s.day) return true
    if (d.status==='pending') s.companies[d.buyer].cash+=d.amount
    return false
  })
  x.contracts=x.contracts.filter(o=>{
    const c=s.companies[o.buyer], seller=s.companies[o.seller], b=owns(s,o.buyer,o.business)
    if (!b || b.product!==o.product || !active(c) || (seller && !active(seller))) return false
    if (o.status!=='active') return o.ends>s.day
    const available=o.kind==='supply' ? b.capacity-b.stock : 1
    const qty=Math.max(0,Math.min(available,o.quantity,Math.floor(c.cash/o.rate)))
    const amount=qty*o.rate
    if (qty>0) {
      o.paid=s.day
      o.units+=qty; o.spend+=amount
      if (o.kind==='supply') {
        c.cash-=amount
        b.stock+=qty
        b.inventoryCost+=amount
      } else {
        income(c,-amount)
        if (o.kind==='promotion') b.brand=Math.min(100,b.brand+.7)
      }
      // The counterparty sources the goods or service on the spot market.
      // It keeps the negotiated spread and takes the price risk.
      if (seller) {
        const sourcing=Math.max(1,Math.floor(targetRate(s,b,o.kind,o.days,o.quantity,seller.id)*.94))
        income(seller,amount-qty*sourcing)
      }
    }
    if (qty<o.quantity) o.missed++
    if (o.ends<=s.day) log(s,c.id,agreement[o.kind]+' ended · '+o.units+' delivered')
    return o.ends>s.day
  })
}

export function tickExchange(s) {
  orderDay(s)
  motorDay(s)
  issueDay(s)
}

export function actExchange(s,id,a) {
  const c=s.companies[id]
  check(Number.isInteger(id) && active(c),'Operating company required.')
  switch (a.type) {
    case 'BID': case 'BUY_CAR': case 'BUILD_CAR': case 'RESTORE': case 'ASSIGN_CAR': case 'SELL_CAR':
      return vehicleAction(s,c,a)
    case 'IPO': case 'BUYBACK': case 'BUY_SHARES': case 'SELL_SHARES':
      return issueAction(s,c,a)
    case 'OFFER_MERGER': case 'DECLINE_MERGER': case 'ACCEPT_MERGER':
      return dealAction(s,c,a)
    case 'PROPOSE_CONTRACT': case 'ACCEPT_CONTRACT': case 'COUNTER_CONTRACT': case 'CANCEL_CONTRACT':
      return orderAction(s,c,a)
    default: throw new Error('Unknown transaction.')
  }
}
