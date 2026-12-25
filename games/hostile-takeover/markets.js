import {industries,sectors} from './catalog.js'
import {random,range,pick,clamp,news,pushHistory} from './utils.js'

export function initMarkets(s) {
  for(const i of industries)for(const item of [i.input,i.output]){
    s.markets[item] ||= {price:1,demand:1,supply:1,history:[1],reason:'Opening benchmark. No completed sessions.'}
  }
}

// A shock always has a specific consumer group, supply stream or district.
// Its duration and effect are stored, so saving and resuming never re-rolls it.
function addShock(s) {
  const kind=range(s,0,9), magnitude=s.options.volatility*(.14+random(s)*.2)
  const until=s.day+range(s,6,19)
  let e
  if(kind<3){
    const item=pick(s,Object.keys(s.markets))
    const shortage=kind!==2
    e={item,supply:shortage?1-magnitude:1+magnitude,title:item+(shortage?' in short supply':' shipments arrive'),
      text:(shortage?'A supplier outage cuts imports by ':'New capacity raises supply by ')+Math.round(magnitude*100)+'%. Check input costs before renewing contracts.'}
  } else if(kind<5){
    const sector=pick(s,sectors), up=kind===4
    e={sector,multiplier:up?1+magnitude:1-magnitude,title:sector+(up?' orders surge':' demand cools'),
      text:'Buyer demand shifts '+(up?'up ':'down ')+Math.round(magnitude*100)+'% as preferences change.'}
  } else if(kind<7){
    const d=pick(s,s.districts)
    const boom=kind===5
    e={district:d.id,growth:magnitude*(boom?.028:-.018),title:d.name+(boom?' adds a transit hub':' faces storm damage'),
      text:boom?'New transit links are attracting residents and employers.':'Water damage slows construction and suppresses near-term property demand.'}
    d.infrastructure=clamp(20,d.infrastructure+(boom?4:-5),100)
  } else if(kind===7) {
    e={freight:1+2*magnitude,title:'Freight routes disrupted',text:'Delivery charges are rising. Local suppliers avoid most of the extra mileage.'}
  } else {
    const boom=kind===8
    e={confidence:(boom?.65:-.79)*magnitude,title:boom?'Hiring pushes confidence higher':'Households rein in spending',
      text:boom?'Consumers have room in their budgets again. Premium goods stand to gain.':'Luxury sales are vulnerable as families move to lower-priced options.'}
  }
  e.until=until
  s.events.push(e)
  news(s,e.title,e.text+' Expected through day '+(until-1)+'.')
}

export function updateMarkets(s) {
  s.events=s.events.filter(e=>e.until>s.day)
  if(s.options.volatility>0&&s.day%9===0)addShock(s)
  const spirit=s.events.find(e=>e.confidence)?.confidence||0
  s.freight=s.events.find(e=>e.freight)?.freight||1
  const rate=s.options.complexity
  const baseline=1+Math.sin(s.day*.029)*.048*s.options.volatility+spirit
  s.confidence=s.confidence*.82+baseline*.18
  const season=Math.sin(s.day*Math.PI/180)
  const flow={}
  for(const [name,m] of Object.entries(s.markets)){
    const shock=s.events.find(e=>e.item===name)?.supply||1
    // Existing imports and independent producers respond to yesterday's price.
    const shift=(name==='Produce'||name==='Grain'||name==='Water')?season*.14:0
    const supply=(1+shift+.35*(m.price-1))*shock
    const demand=s.confidence**.64*(1-.16*(m.price-1))
    flow[name]={demand,supply,shock,shift}
  }
  for(const b of s.businesses){
    const i=industries[b.industry], share=rate*(.092+i.staff*.009)
    if(b.productivity>0)flow[i.input].demand+=share*b.production/100
    if(['factory','farm','extract'].includes(i.kind))flow[i.output].supply+=share*Math.min(1.75,(b.output||0)/Math.max(.04,b.target||1))
    else if(b.customers)flow[i.output].supply+=share*.36
    if(b.delivery||i.kind==='freight')flow.Energy.demand+=.012*rate
  }
  let index=0
  for(const [name,m] of Object.entries(s.markets)){
    const {demand,supply,shock,shift}=flow[name]
    m.demand=demand
    m.supply=supply
    const imbalance=demand/Math.max(.12,supply)
    const target=clamp(.56,(imbalance**.87)*(1+.09*(s.freight-1)),2.25)
    const delta=target-m.price
    m.price+=delta*.21
    m.reason=shock<1?'Supply disruption':shock>1?'Extra shipments':shift>.07?'Harvest surplus':shift<-.07?'Seasonal shortage':
      s.freight>1?'Higher freight costs':imbalance>1.025?'Demand exceeds supply':imbalance<.975?'Supply exceeds orders':
      Math.abs(delta)>.025?'Prices returning to balance':'Supply and demand are balanced'
    pushHistory(m.history,+m.price.toFixed(4))
    index+=m.price
  }
  const prices=index/Object.keys(s.markets).length
  s.inflation=.962*s.inflation+.038*(.61+.39*prices)
  if(s.day%30===0){
    const best=Object.entries(s.markets).sort((a,b)=>b[1].price-a[1].price)[0]
    news(s,'Market report · '+best[0]+' leads','Prices stand at '+(best[1].price*100).toFixed(1)+'% of launch levels. '+best[1].reason+'. Consumer confidence is '+Math.round(s.confidence*100)+'%.')
  }
}
