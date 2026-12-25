import { btn, esc, money, pct, num, delta, nav, table as baseTable, meters, field, select, mark, empty } from './ui.js'
import { classes, appraisal } from './motor.js'
import { industries, products } from './catalog.js'
import {
  workshop, serviceRate, restoration, fleetRole, isPlant, nextBid, designCost, issueOf,
  available, buyPrice, sellPrice, ipoPrice, acquisition, agreement, exitFee, targetRate
} from './exchange.js'
import { report } from './economy.js'

const button=(action,label,id='',cls='',attrs='')=>btn('trade-'+action,label,id,cls,attrs)
const active=c=>!c.bankrupt && c.mergedInto==null
const heading=(title,details='',action='')=>`<div class="row between"><div><h3>${title}</h3>${details ? `<p class="muted small">${details}</p>`:''}</div>${action}</div>`
const box=(html)=>`<section class="panel stack">${html}</section>`
const table=(headers,rows)=>`<div class="x-table">${baseTable(headers,rows.map(row=>row.map((v,i)=>
  (headers[i]?`<span aria-hidden="true" class="label x-column">${headers[i]}</span>`:'')+v)))}</div>`
const hint=(text)=>`<p class="muted small">${text}</p>`
const form=(act,id,html)=>`<form class="stack" data-act="trade-${act}" data-id="${esc(id)}">${html}</form>`
const number=(label,key,n,min=1,max=1e9)=>field(label,key,n,`type="number" step="1" min="${min}" max="${max}" required`)
const submit=label=>`<div class="row"><button type="submit" class="primary">${label}</button></div>`
const detail=(label,value)=>`<div><div class="label">${label}</div><strong>${value}</strong></div>`
const quote=cents=>'$'+(cents/100).toFixed(2)
const signed=p=>(p>0?'+':'')+pct(p)
const list=items=>items.join('')
let tab='listings', order='price', selected, filter='all'
const cars=s=>s.exchange.cars
const vehicle=(s,car)=>appraisal(car,s.exchange.index)
const ledger=(s,id)=>{
  const lines=s.exchange.ledger.filter(e=>e.id===id).slice(0,5)
  return lines.length ? box(heading('Recent transactions')+list(lines.map(e=>`<div class="row between x-log">
    <span><span class="muted">Day ${esc(e.day)}　</span>${esc(e.text)}</span>${e.amount ? delta(e.amount) : ''}</div>`))) : ''
}

// Compact side profiles, with separate passenger, utility and commercial rooflines.
const profiles={
  compact:['M13 39L17 22Q21 19 30 19L60 19Q72 19 83 28L94 35','M23 23L50 22V34L20 34ZM54 22H61Q71 22 85 34L54 34Z'],
  coupe:['M10 40L22 35Q40 34 54 25Q71 18 94 31L101 35','M35 35L56 26L68 25L64 35ZM71 25L82 28L96 35H68Z'],
  saloon:['M10 39L13 33L29 32L49 21Q73 17 88 27L99 35','M35 33L51 23L62 23L61 34ZM65 23Q79 22 93 34H65Z'],
  wagon:['M9 39L14 20Q17 17 29 17H72Q84 17 99 35','M19 21H40V33H16ZM43 21H65V33H43ZM69 21H75Q84 22 93 34H69Z'],
  truck:['M8 39V31H49L50 17H76Q83 17 98 35','M54 20H65V33H54ZM69 20H77Q84 21 93 34H69Z'],
  van:['M12 39L12 11H83Q89 11 101 35','M63 14H76V33H63ZM80 14H84Q91 20 96 33H80Z']
}
function profile(v,large=false) {
  const [body,window]=profiles[classes[v.kind][5]]
  const paint=['#9bcadb','#7d93bb','#e77755','#bdb1db','#8fb6aa','#d69462','#cca466','#f6c773','#b9c3c5','#60cca3'][v.kind]
  const tyre=x=>`<g transform="translate(${x} 47)"><circle r="11" fill="#10151c"/><circle r="6.5" fill="#596879" stroke="#a8b6c2" stroke-width="1.3"/><path d="M-5 0H5M0-5V5M-3.5-3.5L3.5 3.5M-3.5 3.5L3.5-3.5" stroke="#d5dbdf" stroke-width="1.2"/><circle r="2" fill="#273040"/></g>`
  return `<svg aria-hidden="true" viewBox="0 0 134 64" class="x-car${large?' x-show':''}">
    <ellipse cx="67" cy="55" rx="58" ry="3" fill="#04090f" opacity=".6"/>
    <path fill="${paint}" d="${body}Q122 37 124 42L125 49H9Z"/>
    <path d="${window}" fill="#1b2b3a" stroke="#263c50" stroke-width=".7"/>
    <path d="M11 39H109L116 44H13Z" fill="#000" opacity=".12"/>
    <path d="M41 45H94L92 48H42Z" fill="#283644"/><path d="M54 38H60M78 38H84" stroke="#203241"/>
    <path d="M10 36H18L17 40H10" fill="#ed6e67"/><path d="M113 38L122 40L123 43H116Z" fill="#fff2be"/>
    ${tyre(30)}${tyre(103)}
  </svg>`
}

function garage(s,c) {
  const x=s.exchange, fleet=cars(s).filter(o=>o.owner===c.id)
  const bids=x.lots.filter(o=>o.bidder===c.id)
  const value=fleet.reduce((n,o)=>n+vehicle(s,o).value,0)
  const tabs=[['listings','Buy now'],['auction','Auctions'],['fleet','My fleet · '+fleet.length],['build','Assembly']]
  const top=meters(['Fleet value',money(value)],['Active bids',bids.length],['Bid escrow',money(bids.reduce((n,o)=>n+o.bid,0))],
    ['Workshop',workshop(s,c.id)?'In house':serviceRate(s,c.id)<1?'Contract':'External'])
  const auction=tab==='auction', owned=tab==='fleet'
  const tabsHtml=`<div class="row">${list(tabs.map(([id,name])=>button('tab',name,id,tab===id?'active':'')))}</div>`
  const choices=(owned?fleet:x.lots.filter(l=>l.auction===auction)).map(car=>({car,v:vehicle(s,car)}))
  const rows=choices.filter(({v})=>filter==='all'||v.category===filter)
  const asking=({car})=>auction ? nextBid(car) : owned ? car.basis : car.ask
  const sorters={price:(a,b)=>asking(a)-asking(b),discount:(a,b)=>asking(a)/a.v.value-asking(b)/b.v.value,condition:(a,b)=>b.car.condition-a.car.condition,closing:(a,b)=>a.car.ends-b.car.ends}
  rows.sort(sorters[order]||sorters.price)
  const selection=form('sort',tab,`<div class="row x-filters">${select('Class','kind',['all',...classes.map(k=>k[0])].map(k=>[k,k==='all'?'All classes':k]),filter)}
    ${select('Order by','sort',[['price',owned?'Cost':'Lowest price'],['condition','Condition'],['discount',owned?'Potential margin':'Best value'],...(!owned?[['closing','Closing soon']]:[])],order)}
    <button type="submit">Apply</button></div>`)
  const title=auction?'Timed auctions':owned?'Garage & fleet':'Vehicle listings'
  const subtitle=auction?'A leading bid locks cash until settlement or a higher offer.':owned?'Assign vehicles to a staffed dealership, rental operation or delivery route.':'Local asking prices are fixed until the listing expires.'
  let market
  if (tab==='build') market=assembly(s,c)
  else if (owned && !fleet.length) market=empty('No vehicles yet','Start with a used vehicle or assemble your first model.',button('tab','Browse listings','listings','primary'))
  else market=box(heading(title,subtitle,selection)+table(['Vehicle','Condition','Mileage','Appraisal',auction?'Next bid':owned?'Cost':'Price',owned?'Assignment':'Closes',''],rows.map(({car,v})=>{
    const branch=s.businesses.find(b=>b.id===car.placement)
    const yours=auction&&car.bidder===c.id
    return [`<div class="x-listing">${profile(v)}<div><b>${esc(v.name)}</b>${hint(esc(v.category)+' · '+Math.floor(car.age/360)+' yr'+(v.rare?' · Rare':''))}</div></div>`,
      `<span class="${car.condition<45?'bad':''}">${pct(car.condition/100)}</span>`,
      num(car.miles)+' mi',money(v.value),`<b class="${asking({car})<v.value?'good':''}">${money(asking({car}))}</b>`,
      owned?esc(branch?.name||'Parked'):`${car.ends-s.day}d${yours?' · <span class="good">Leading</span>':''}`,
      button(owned?'manage':'inspect',owned?'Manage':auction?'View bid':'Inspect',car.id)]
  })))
  return top+tabsHtml+market+ledger(s,c.id)
}

function assembly(s,c) {
  const plants=s.businesses.filter(b=>b.owner===c.id&&isPlant(b))
  if (!plants.length) return empty('Vehicle assembly','Open a vehicle assembly plant to produce a custom model. Each run takes one stock unit, tooling funds and a staffed line.',nav('new','Open a business','primary'))
  return box(heading('New vehicle line','Use one stocked input per car. Installed equipment shortens assembly time.')+list(plants.map(b=>{
    const m=s.exchange.models.find(o=>o.business===b.id)
    return m ? `<div class="row between"><strong>${esc(m.design.name)}</strong><span>${esc(b.name)} · ${b.staff.length ? esc(m.days)+' days left':'Paused · hire staff'}</span></div>` :
      form('build',b.id,`<strong>${esc(b.name)} · ${b.stock} in stock</strong><div class="grid2">${field('Model name','name','','required minlength="2" maxlength="28"')}
      ${select('Class and build cost','kind',classes.map(([name],i)=>[i,name+' · '+money(designCost(i))]),0)}</div>${submit('Build one vehicle')}`)
  })))
}

function inspect(s,c,id,owned,modal) {
  const car=(owned?cars(s):s.exchange.lots).find(o=>o.id===id)
  if (!car) return
  const v=vehicle(s,car)
  let actions
  if (owned) {
    const branches=s.businesses.filter(b=>b.owner===c.id&&fleetRole(b))
    const sale=Math.floor(v.value*.77), repair=restoration(s,c,car)
    actions=`<div class="row between"><span>Cost basis · ${money(car.basis)}</span><div class="row">
      ${repair?button('restore','Restore · '+money(repair),id,'',`data-amount="${repair}"`):''}
      ${button('wholesale','Sell now · '+money(sale),id,'primary',`data-amount="${sale}"`)}</div></div>`
    actions+=branches.length ? form('assign',id,`<div class="grid2">${select('Fleet assignment','business',[['','Park vehicle'],...branches.map(b=>[b.id,b.name+' · '+fleetRole(b)])],car.placement??'')}
      ${number('Showroom price only','amount',car.ask||v.value)}</div>
      ${hint('Staffed showrooms charge 2.5% on sale. Rental fleets earn daily hire fees. Transport lowers sourcing costs and incurs running costs. Vehicles below 20% condition need repair.')}
      ${submit('Update fleet')}`) : hint('Open a staffed dealership, delivery business or rental operation to use this vehicle.')
  } else if (car.auction) {
    const lead=car.bidder==null?'No bids':esc(s.companies[car.bidder].name)+' leads at '+money(car.bid)
    actions=heading('Ends on day '+car.ends,lead)+(car.bidder===c.id ? hint('You hold the highest bid. Escrow is returned if another company outbids you.') :
      form('bid',id,number('Bid amount','amount',nextBid(car),nextBid(car))+hint('The full bid is held until you win or another bidder takes the lead.')+submit('Place bid')))
  } else actions=heading('Asking price · '+money(car.ask),'Available until day '+car.ends,button('buy-car','Buy vehicle',id,'primary',`data-amount="${car.ask}"`))
  modal(v.name,`<div class="stack"><div class="x-hero"><div>${detail(esc(v.category)+(v.rare?' · Rare':''),money(v.value))}${hint('Local appraisal')}</div>${profile(v,true)}</div>
    <div class="x-spec">
    ${detail('Age',Math.floor(car.age/360)+' yr') + detail('Mileage',num(car.miles)+' mi')+detail('Condition',pct(car.condition/100))+detail('Reliability',pct(v.reliability/100))}
    ${detail('Demand',pct(v.demand))+detail('Depreciation',pct(v.depreciation)+'/yr')+detail('Restoration',money(restoration(s,c,car)))+detail('List new',money(v.msrp))}
    </div>${hint('Restoration follows parts prices. A staffed workshop saves 38%. A fleet maintenance contract saves 20–31%.')}${actions}</div>`)
}

const position=(issue,id)=>issue.holdings[id]||0
const earning=c=>c.history.slice(-30).reduce((n,r)=>n+r.profit,0)
const movement=issue=>issue.cents/(issue.history.at(-2)||issue.cents)-1
const change=p=>`<span class="${p>0?'good':p<0?'bad':'muted'}">${signed(p)}</span>`
function sectorTape(s,issues) {
  const groups=new Map()
  for (const i of issues) {
    const main=s.businesses.filter(b=>b.owner===i.id).sort((a,b)=>b.revenue-a.revenue)[0]
    if (!main) continue
    const sector=industries[main.industry].sector
    const group=groups.get(sector) || {current:0,previous:0}
    group.current+=i.shares*i.cents
    group.previous+=i.shares*(i.history.at(-8) || i.history[0])
    groups.set(sector,group)
  }
  if (!groups.size) return ''
  return `<div class="row" title="Weekly share-price movement weighted by issued shares. Companies grouped by their largest branch by revenue."><span class="label">Sector moves · 7d</span>
    ${list([...groups].map(([name,g])=>`<span class="tag">${esc(name)} ${change(g.current/g.previous-1)}</span>`))}</div>`
}
function stocks(s,c) {
  const issues=s.exchange.issues.filter(i=>active(s.companies[i.id]))
  const issue=issues.find(i=>i.id===selected)||issues[0]
  const own=issueOf(s,c.id), held=issues.filter(i=>position(i,c.id)>0)
  const valuation=held.reduce((n,i)=>n+Math.floor(position(i,c.id)*i.cents/100),0)
  const top=meters(['Portfolio',money(valuation)],['Positions',held.length],['Listed companies',issues.length],
    ['Your company',own?'Public':'Private'])
  const management=own?
    heading('Treasury shares','Founder stake '+pct(7000/own.shares)+' · '+num(available(own))+' shares available for repurchase.',
      button('equity','Buy back shares',c.id,'',available(own) ? '' : 'disabled')):
    heading('Initial public offering','List after seven days with an operating business and positive trailing earnings.',
      button('ipo','Review IPO',c.id))
  if (!issue) return top+box(management)+empty('No listings yet','Open a profitable company to list its shares here.',nav('new','Open a business'))
  const issuer=s.companies[issue.id], pos=position(issue,c.id)
  const series=issue.history.slice(-90), first=series[0], last=series.at(-1)
  const panel=box(
    heading(esc(issuer.name),series.length+(series.length===1?' closing price':' closing prices'),button('equity',issuer.id===c.id?'Buy back':'Trade shares',issue.id,'primary'))+
    `<div class="row"><span class="stat">${quote(issue.cents)}</span>${change(last/first-1)} <span class="muted small">in window</span></div>`+
    prices(series)+`<div class="x-spec">${detail('Market cap',money(issue.shares*issue.cents/100))+
      detail('30d earnings',delta(earning(issuer)))+
      detail('Last dividend',quote(issue.dividend))+
      detail('Public float',num(available(issue)))+
      detail('Revenue today',money(issuer.revenue))+
      detail('Debt',money(issuer.debt))+
      detail('Ownership',pct((issuer.id===c.id?7000:pos)/issue.shares))+
      detail('Shares issued',num(issue.shares))}</div>`+
      hint('Prices reflect company assets, earnings, growth and confidence. Profitable issuers distribute dividends every 30 days.'))
  const board=box(heading('Listed companies','Select an issuer to inspect its price history.')+
    table(['Issuer','Last','Day','Held'],issues.map(i=>[
      button('ticker',esc(s.companies[i.id].name),i.id,i===issue?'active':'quiet'),
      quote(i.cents),change(movement(i)),num(i.id===c.id?7000:position(i,c.id))
    ])))
  return top+sectorTape(s,issues)+`<div class="grid2 x-board">${board}${panel}</div>`+box(management)+ledger(s,c.id)
}

function prices(series) {
  if (series.length<2) return hint('Price history appears after the next close.')
  const low=Math.min(...series), high=Math.max(...series), up=series.at(-1)>=series[0]
  const dots=series.map((n,i)=>(i*480/(series.length-1)).toFixed(1)+','+(low===high?60:110-100*(n-low)/(high-low)).toFixed(1))
  return `<div class="x-prices"><svg role="img" aria-label="Share price, range ${quote(low)} to ${quote(high)}" viewBox="0 0 480 120" preserveAspectRatio="none">
    <path d="M0 10H480M0 35H480M0 60H480M0 85H480M0 110H480" stroke="var(--line)" stroke-dasharray="4 4"/>
    <polyline points="${dots.join(' ')}" fill="none" stroke="${up?'var(--accent)':'var(--red)'}" stroke-width="2" vector-effect="non-scaling-stroke"/>
    </svg><div class="row between muted small"><span>Low ${quote(low)}</span><span>High ${quote(high)}</span></div></div>`
}

function ticket(s,c,id,modal) {
  const issue=issueOf(s,id)
  if (!issue) return
  const issuer=s.companies[id], own=id===c.id, held=position(issue,c.id)
  const sides=own ? [['BUYBACK','Retire shares']] : [
    ...(available(issue)>0 ? [['BUY_SHARES','Buy']] : []),...(held ? [['SELL_SHARES','Sell']] : [])]
  modal(issuer.name,`<div class="stack"><div class="grid3">${detail('Last close',quote(issue.cents))+detail('Available',num(available(issue)))+detail('Yours',num(own?7000:held))}</div>
    ${sides.length ? form('review-equity',id,`<div class="grid2">${select('Action','side',sides,sides[0][0])}${number('Shares','quantity',1,1,3000)}</div>
      ${hint(own?'Retiring publicly available shares raises the founders’ ownership percentage. A 1% fee applies.':'Orders settle in whole dollars with a 1% fee. Review your total before submitting.')}${submit('Review order')}`) : hint('No shares available to trade.')}
    ${!own?button('deal','Explore acquisition',id):''}</div>`)
}

function deals(s,c) {
  const rivals=s.companies.filter(t=>t.id!==c.id&&active(t)), subs=c.subsidiaries||[]
  const open=s.exchange.deals.filter(d=>d.buyer===c.id||d.seller===c.id)
  const top=meters(['Open offers',open.length],['Acquisitions',subs.length],['Largest purchase',money(c.largestAcquisition)])
  const negotiation=!open.length?'':box(heading('Negotiations')+list(open.map(d=>{
    const buyer=d.buyer===c.id, t=s.companies[buyer?d.seller:d.buyer], mayAccept=buyer===(d.status==='counter')
    return heading(esc(t.name)+' · '+money(d.amount),(d.status==='counter'?'Counteroffer':'Cash held')+' · expires on day '+d.ends,
      `<div class="row">${button('withdraw',buyer?'Withdraw':'Decline',d.id)}
      ${mayAccept ? button('review-merger','Review offer',d.id,'primary'):''}</div>`)
  })))
  const board=!rivals.length ? empty('No acquisition targets','New opportunities require an active competitor.') :
    box(heading('Acquisition targets','Estimate includes assets, debt and goodwill. An equity stake reduces your cash offer on a merger.')+
      table(['Corporation','Branches','Cash','Debt','30d earnings','Estimate',''],rivals.map(t=>{
        const {base}=acquisition(s,c.id,t.id)
        const pending=open.some(d=>d.seller===t.id&&d.buyer===c.id)
        return [`<div class="row">${mark(t)} ${esc(t.name)}</div>`,s.businesses.filter(b=>b.owner===t.id).length,money(t.cash),
          money(t.debt),delta(earning(t)),money(base),pending?'<span class="tag">In talks</span>':button('deal','Make offer',t.id)]
      })))
  const history=subs.length?box(heading('Acquisition history')+table(['Day','Company','Price','Branches at transfer'],subs.slice().reverse().map(o=>[esc(o.day),esc(o.name),money(o.amount),o.businesses.length]))):''
  return top+negotiation+board+history
}

function proposal(s,c,id,modal,deal=null) {
  const t=s.companies[id]
  if (!active(t)) return
  const buyer=deal?deal.buyer:c.id
  const {base,ask,stake}=acquisition(s,buyer,t.id)
  const operations=s.businesses.filter(b=>b.owner===t.id)
  const lots=s.lots.filter(l=>l.owner===t.id)
  const fleet=cars(s).filter(car=>car.owner===t.id)
  const terms=t.ai ?
    'An accepted merger immediately transfers all cash, debt, businesses, real estate, vehicles, contracts and research. Other shareholders receive their tender proceeds.' :
    'Both parties must confirm the sale of the entire operating portfolio. All branches, buildings, vehicles and buyer contracts transfer. The seller keeps cash, debt and shares.'
  const actions=deal ? button('accept-merger',t.ai?'Accept counteroffer · '+money(deal.amount):'Transfer assets for '+money(deal.amount),deal.id,'primary',`data-amount="${deal.amount}"`) :
    form('proposal',id,number('Cash offer','amount',t.ai?ask:base)+hint(t.ai?'Offers at or above asking price settle immediately. Lower offers may receive a counteroffer.':'Your cash is held until the seller replies or five days pass.')+submit('Submit binding offer'))
  modal((t.ai?'Merge with ':'Acquire assets · ')+t.name,`<div class="stack">
    <div class="x-spec">${detail('Value',money(base))+detail('Asking',t.ai?money(ask):'Negotiable')+detail('Stake',pct(stake))+detail('Properties',lots.length)+detail('Cash',money(t.cash))+detail('Debt',money(t.debt))+detail('Fleet',fleet.length)+detail('Branches',operations.length)}</div>
    ${operations.length?table(['Branch','Industry','Daily profit'],operations.slice(0,6).map(b=>[esc(b.name),esc(industries[b.industry].name),delta(b.profit)])):''}
    ${hint(terms)}${actions}</div>`)
}

const terms={
  supply:'Pay only for units delivered into available space after closing. Disable auto-restock if you want this agreement to be your primary supply.',
  freight:'A fixed daily route fee lowers purchase costs by 7.5% after the first payment. The total discount including fleet savings is capped at 19%.',
  service:'After the first payment, restoration costs fall 20% across the fleet, or 31% with a partner that operates a staffed workshop. The in-house workshop discount takes precedence.',
  promotion:'A joint campaign builds 0.7 brand loyalty per paid day, up to 100.'
}
const partner=(s,id)=>id===null?'City cooperative':s.companies[id].name
function contracts(s,c) {
  const orders=s.exchange.contracts.filter(o=>o.buyer===c.id||o.seller===c.id)
  const activeOrders=orders.filter(o=>o.status==='active')
  const pending=orders.length-activeOrders.length
  const committed=activeOrders.reduce((n,o)=>n+(o.buyer===c.id ? o.rate*o.quantity:0),0)
  const top=meters(['In force',activeOrders.length],['Negotiations',pending],['Daily commitments',money(committed)])
  const business=s.businesses.filter(b=>b.owner===c.id)
  const board=orders.length ? box(heading('Agreement register')+table(['Agreement','Counterparty','Per day','Status','Through',''],orders.map(o=>{
    const branch=s.businesses.find(b=>b.id===o.business)
    return [`<b>${esc(agreement[o.kind])}</b>${hint(esc(branch?.name||'Closed'))}`,esc(partner(s,o.buyer===c.id?o.seller:o.buyer)),
      o.quantity+' × '+money(o.rate),`<span class="tag">${esc(o.status)}</span>`,'Day '+esc(o.ends),
      button('agreement','Review',o.id)]
  }))) : ''
  const branches=business.length ? box(heading('Negotiate terms','Choose a branch to fix an input price or arrange a commercial service.')+table(['Business','Product','On hand','Market unit',''],business.map(b=>[
    esc(b.name),esc(products[b.product].name),b.stock+' / '+b.capacity,money(report(s,b).wholesale),button('choose-order','Negotiate',b.id)
  ]))) : empty('Open a branch to negotiate','Purchase stock on a fixed schedule, negotiate freight rates or build your brand with a partner.',nav('new','Open a business','primary'))
  return top+board+branches
}

function orderDetails(s,c,id,modal) {
  const o=s.exchange.contracts.find(k=>k.id===id)
  if (!o) return
  const buyer=o.buyer===c.id, open=o.status!=='active'
  const accept=(buyer&&o.status==='counter')||(!buyer&&o.status==='pending')
  const action=accept?button('sign','Sign agreement',id,'primary',`data-amount="${o.rate}"`):''
  const counter=accept&&!buyer?form('counter',id,number('Counteroffer per unit','rate',o.rate,1,1000000)+submit('Counter')):''
  const cancel=button('cancel',open?'Decline or withdraw':'Cancel · '+money(exitFee(o)),id,'danger')
  const branch=s.businesses.find(b=>b.id===o.business)
  modal(esc(agreement[o.kind]),`<div class="stack">${heading(esc(branch?.name||'Branch closed'),esc(partner(s,buyer?o.seller:o.buyer))+' · '+esc(o.status))}
    <div class="x-spec">${detail('Units / day',num(o.quantity))+detail('Rate',money(o.rate))+detail('Term',o.days+' days')+detail('Daily total',money(o.rate*o.quantity))+
      detail('Delivered',num(o.units))+detail('Paid',money(o.spend))+detail('Short days',o.missed)+detail(open?'Offer expires':'End date','Day '+o.ends)}</div>
    ${hint(terms[o.kind])}
    ${!buyer&&branch?hint('You source this service at a daily market cost, currently '+money(Math.max(1,Math.floor(targetRate(s,branch,o.kind,o.days,o.quantity,o.seller)*.94)))+' per unit. You keep the margin or cover any loss.'):''}
    ${hint('Early cancellation costs two days of scheduled orders. Closing the branch or changing the product ends the agreement.')}
    <div class="row">${action}${cancel}</div>${counter}</div>`)
}

function chooseOrder(s,c,id,modal) {
  const b=s.businesses.find(o=>o.id===id)
  const sellers=[['','City cooperative'],...s.companies.filter(t=>active(t)&&t.id!==c.id).map(t=>[t.id,t.name])]
  const kinds=Object.entries(agreement).filter(([kind])=>kind==='service' ?
    fleetRole(b)&&!s.exchange.contracts.some(o=>o.buyer===c.id&&o.kind===kind) :
    !s.exchange.contracts.some(o=>o.business===b.id&&o.kind===kind))
  modal(b.name,!kinds.length?hint('Every type of contract has already been negotiated for this branch.'):
    form('terms',id,`<div class="grid2">${select('Agreement','kind',kinds,kinds[0][0])}${select('Counterparty','seller',sellers,'')}</div>
      ${select('Term','days',[7,14,30,60].map(d=>[d,d+' days']),14)}
      ${hint('Wholesale supply reserves a quantity at a fixed price. Freight reduces purchase costs. Joint advertising builds brand loyalty.')}${submit('Review terms')}`))
}

function draft(s,id,kind,days,seller,modal) {
  const b=s.businesses.find(o=>o.id===id)
  const quantity=kind==='supply' ? Math.max(1,Math.ceil(b.capacity*.18)):1
  const rate=targetRate(s,b,kind,days,quantity,seller)
  modal(esc(agreement[kind]),form('offer-order',id,`
    <input type="hidden" name="kind" value="${esc(kind)}"><input type="hidden" name="days" value="${days}">
    <input type="hidden" name="seller" value="${seller??''}">
    ${heading(esc(b.name)+' · '+esc(partner(s,seller)),days+' days · '+esc(products[b.product].name))}
    ${hint(terms[kind])}<div class="grid2">${kind==='supply'?number('Units per day','quantity',quantity,1,b.capacity):'<input type="hidden" name="quantity" value="1">'}
    ${number(kind==='supply'?'Offer per unit':'Offer per day','rate',rate,1,1000000)}</div>
    ${hint('The suggested rate reflects market conditions and the proposed volume. Accepted offers are binding. Early cancellation costs two days of orders.')}
    ${submit('Propose agreement')}`))
}

export function trading(page,{state:s,me:c}) {
  return ({garage,stocks,deals,contracts})[page](s,c)
}
export async function tradeClick(action,el,ctx) {
  const {state:s,me:c,modal,render,send,close}=ctx, x=s.exchange
  const data=el.dataset, id=Number(data.id), amount=Number(data.amount)
  const f=el.tagName==='FORM'?Object.fromEntries(new FormData(el)):{}
  const seller=f.seller===''?null:Number(f.seller)
  let command
  switch(action.slice(6)) {
    case 'tab': tab=data.id; filter='all';order='price';return render()
    case 'sort': filter=f.kind;order=f.sort;return render()
    case 'ticker': selected=id;return render()
    case 'inspect': case 'manage':return inspect(s,c,id,action==='trade-manage',modal)
    case 'bid':command={type:'BID',id,amount:Number(f.amount)};break
    case 'buy-car':command={type:'BUY_CAR',id,amount};break
    case 'restore':command={type:'RESTORE',id,amount};break
    case 'wholesale':command={type:'SELL_CAR',id,amount};break
    case 'assign':command={type:'ASSIGN_CAR',id,business:f.business===''?null:Number(f.business),amount:Number(f.amount)};break
    case 'build':command={type:'BUILD_CAR',business:id,name:f.name,kind:Number(f.kind)};break
    case 'ipo': {
      const cents=ipoPrice(s,c)
      return modal('Initial public offering',`<div class="stack"><div class="grid3">${detail('Issue price',quote(cents))+detail('Capital raised',money(cents*30))+detail('Retained stake','70%')}</div>
        ${hint('Issue 3,000 new shares. Outside owners participate in dividends every 30 days. The company stays listed after repurchases.')}
        ${button('list','List company',id,'primary',`data-cents="${cents}"`)}</div>`)
    }
    case 'list':command={type:'IPO',cents:Number(data.cents)};break
    case 'equity':return ticket(s,c,id,modal)
    case 'review-equity': {
      const issue=issueOf(s,id), quantity=Number(f.quantity)
      const value=(f.side==='SELL_SHARES'?sellPrice:buyPrice)(issue,quantity)
      const label=({BUYBACK:'Retire',SELL_SHARES:'Sell',BUY_SHARES:'Buy'})[f.side]
      return modal('Confirm order',`<div class="stack">${heading(esc(s.companies[id].name),num(quantity)+(quantity===1?' share at ':' shares at ')+quote(issue.cents)+' plus 1% fee')}
        ${button('execute',label+' · '+money(value),id,'primary',`data-side="${esc(f.side)}" data-quantity="${quantity}" data-cents="${issue.cents}"`)}</div>`)
    }
    case 'execute':command={type:data.side,target:id,quantity:Number(data.quantity),cents:Number(data.cents)};break
    case 'deal':return proposal(s,c,id,modal)
    case 'proposal':command={type:'OFFER_MERGER',target:id,amount:Number(f.amount)};break
    case 'review-merger': {
      const d=x.deals.find(o=>o.id===id)
      if (d) return proposal(s,c,d.seller,modal,d)
      return
    }
    case 'accept-merger':command={type:'ACCEPT_MERGER',id,amount};break
    case 'withdraw':command={type:'DECLINE_MERGER',id};break
    case 'choose-order':return chooseOrder(s,c,id,modal)
    case 'terms':return draft(s,id,f.kind,Number(f.days),seller,modal)
    case 'offer-order':command={type:'PROPOSE_CONTRACT',business:id,seller,kind:f.kind,quantity:Number(f.quantity),days:Number(f.days),rate:Number(f.rate)};break
    case 'agreement':return orderDetails(s,c,id,modal)
    case 'sign':command={type:'ACCEPT_CONTRACT',id,rate:amount};break
    case 'cancel':command={type:'CANCEL_CONTRACT',id};break
    case 'counter':command={type:'COUNTER_CONTRACT',id,rate:Number(f.rate)};break
    default:return
  }
  if (await send(command)) {
    close()
    if (command.type==='BUY_CAR') { tab='fleet';filter='all';order='price';render() }
  }
}
