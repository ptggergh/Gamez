import {industries,products,technologies} from './catalog.js'
import {round,range,pick,news} from './utils.js'
import {addCity,reprice} from './city.js'
import {credit,defaults,propertyCost,quote,report,upgradeCost} from './economy.js'
import {actExchange,resetExchange} from './exchange.js'
import {develop} from './development.js'
import {buySurplus} from './surplus.js'

function check(ok,message) { if (!ok) throw Error(message) }
function int(v,min,max,label) {
  check(Number.isSafeInteger(v)&&v>=min&&v<=max,'Invalid '+label+' ('+min+'–'+max+').')
  return v
}
function entity(items,id,label) {
  check(Number.isSafeInteger(id)&&id>=0&&items[id],'Unknown '+label+'.')
  return items[id]
}
function text(v,max=48){
  check(typeof v==='string'&&v.trim()&&v.trim().length<=max&&!/[<>\u0000-\u001f]/.test(v),'Use 1–'+max+' characters without angle brackets.')
  return v.trim()
}
export function identity(a) {
  const patch={}
  if(a.name!==undefined)patch.name=text(a.name)
  if(a.logo!==undefined)patch.logo=text(a.logo,24)
  if(a.color!==undefined){
    check(typeof a.color==='string'&&/^#[0-9A-Fa-f]{6}$/.test(a.color),'Choose a valid company color.')
    patch.color=a.color
  }
  return patch
}
function spend(c,n) {
  check(Number.isSafeInteger(n)&&n>=0,'Invalid charge.')
  check(c.cash>=n||n===0,'Insufficient cash. You need $'+n.toLocaleString('en-US')+'.')
  c.cash-=n
}
const ranges={price:[55,200],wage:[20,500],hours:[4,24],ads:[0,10000],service:[1,3],equipment:[1,3],interior:[1,3],storage:[1,3],production:[0,150]}
function settings(a,i) {
  const patch={}
  for(const [k,limits] of Object.entries(ranges)) if(a[k]!==undefined)patch[k]=int(a[k],...limits,k)
  for(const k of ['auto','managed','delivery']) if(a[k]!==undefined){
    check(typeof a[k]==='boolean','Invalid '+k+'.')
    patch[k]=a[k]
  }
  if(a.product!==undefined) {
    check(i.products.includes(a.product),'Select a product sold by this business.')
    patch.product=a.product
  }
  if(a.supplier!==undefined) {
    check(['market','local','bulk'].includes(a.supplier),'Select a supplier.')
    patch.supplier=a.supplier
  }
  if(a.name!==undefined)patch.name=text(a.name)
  return patch
}

const first='Indra Milo Mei Anya Sam Kai Ellis Parker Morgan Ren Sasha Luis Alex Taylor Samir Robin Mia Mina Nora Max Remy Jamie Miro Hana Leo Tess Owen Jamal Hannah Lin Zoe Ari'.split(' ')
const last='Patel Navarro Cho Meyer Cohen Green Hill Fischer Clark Okafor Wells Mendes Jin Neri Diaz Smith Ali Lee Park Khan Gupta Rosa Bell Chen Fox Tan Wells Garcia Schmidt Davis Shah Ford Diaz Reed'.split(' ')
export function employee(s,i,manager=false){
  const skill=range(s,27,78)
  const role=manager?pick(s,['Store manager','Regional manager','Executive']):i.role
  const management=range(s,manager?58:12,manager?96:68)
  return {id:s.nextEmployee++,name:pick(s,first)+' '+pick(s,last),role,skill,management,reliability:range(s,62,98),
    satisfaction:78,experience:range(s,0,42),training:0,wage:round(i.wage*(.76+skill/232)*(manager?1.24:1)),
    specialty:pick(s,['Pricing','Staffing','Purchasing','Customer care'])}
}
export function fillJobs(s) {
  while(s.candidates.length<18)s.candidates.push(employee(s,pick(s,industries),s.candidates.length%5===0))
}
export function scrap(s,b,payout=true) {
  const l=s.lots[b.lot], c=s.companies[b.owner]
  if(payout)c.cash+=Math.floor(.49*(industries[b.industry].cost+b.capex)*Math.exp(-b.age/540)+b.inventoryCost*.64)
  l.business=null
  for(const other of s.businesses)if(other.route===b.id)other.route=null
  s.businesses.splice(s.businesses.indexOf(b),1)
}
function open(s,c,a) {
  const l=entity(s.lots,a.lot,'property'), i=entity(industries,a.industry,'industry')
  check(l.built,'Construct a building here first.')
  check(l.business===null,'This property is occupied.')
  check(l.owner===null||l.owner===c.id||l.listed,'This property is privately held.')
  const n=int(a.staff??0,0,2*i.staff+2,'staff count')
  const patch={...defaults(i),...settings(a,i)}
  check(!patch.managed,'Hire a manager before enabling delegation.')
  const q=quote(s,c.id,l.id,i.id,{...patch,staff:n})
  spend(c,q.cost)
  const b={id:s.nextBusiness++,owner:c.id,lot:l.id,industry:i.id,name:i.name,...patch,
    staff:Array.from({length:n},()=>employee(s,i)),stock:q.stock,capacity:q.capacity,inventoryCost:q.stock*q.wholesale,
    revenue:0,expenses:0,profit:0,customers:0,output:0,satisfaction:70,productivity:0,share:0,
    capex:q.capex,history:[],brand:0,forSale:0,age:0,route:null,routed:0,pipeline:[],pipelineCost:0}
  s.businesses.push(b)
  l.business=b.id
  l.listed=false
  s.districts[l.district].investment+=1
  const total=s.businesses.filter(x=>x.owner===c.id).length
  news(s,c.name+' opens '+b.name,s.districts[l.district].name+' welcomes a new '+i.name.toLowerCase()+'. '+c.name+' now runs '+total+' location'+(total===1?'':'s')+'.')
}
function property(s,c,a) {
  const l=entity(s.lots,a.lot,'property'), d=s.districts[l.district]
  if(a.type==='BUY_LOT'){
    check(l.owner===null,'This property has already been purchased.')
    spend(c,l.price)
    l.owner=c.id
    return
  }
  check(l.owner===c.id,'You do not own this property.')
  if(a.type==='SELL_LOT'){
    c.cash+=propertyCost(l,a.type)
    l.owner=null
    l.listed=false
    return
  }
  if(a.type==='TOGGLE_RENT'){
    check(l.built&&l.business===null,'Only vacant buildings can be listed.')
    l.listed=!l.listed
    return
  }
  if(a.type==='BUILD')check(!l.built,'This lot already has a building.')
  else check(l.built&&l.condition<100,'The building has no outstanding repairs.')
  spend(c,propertyCost(l,a.type))
  l.built=true
  l.condition=100
  d.investment+=a.type==='BUILD'?3:1
  reprice(l,d)
}
function business(s,c,a) {
  const b=s.businesses.find(x=>x.id===a.business)
  check(b,'Business no longer available.')
  const i=industries[b.industry]
  if(a.type==='BUY_BUSINESS'){
    check(b.forSale>0&&b.owner!==c.id&&a.amount===b.forSale,'Listing changed or unavailable.')
    spend(c,b.forSale)
    const seller=s.companies[b.owner]
    seller.cash+=b.forSale
    c.largestAcquisition=Math.max(c.largestAcquisition,b.forSale)
    b.owner=c.id
    b.forSale=0
    b.route=null
    for(const x of s.businesses)if(x.route===b.id)x.route=null
    news(s,c.name+' acquires '+b.name,seller.name+' sells a '+i.name.toLowerCase()+' to '+c.name+'.')
    return
  }
  check(b.owner===c.id,'This is not your business.')
  if(a.type==='LIST'){b.forSale=int(a.amount,0,1e12,'listing price'); return}
  if(a.type==='CLOSE'){
    news(s,b.name+' closes',c.name+' leaves '+s.districts[s.lots[b.lot].district].name+'.')
    return scrap(s,b)
  }
  if(a.type==='MANAGE'){
    const patch=settings(a,i)
    if(patch.product!==undefined&&patch.product!==b.product)check(b.stock===0&&!b.pipeline.length&&!b.staged,'Clear inventory and finish production before changing products.')
    for(const k of ['equipment','interior','storage'])check(patch[k]===undefined||patch[k]>=b[k],'Upgrades cannot be downgraded.')
    if(patch.managed)check(b.staff.some(manager),'Hire a store manager, regional manager or executive first.')
    if(a.route!==undefined){
      if(a.route!==null){
        const dest=s.businesses.find(x=>x.id===a.route)
        check(['factory','farm','extract'].includes(i.kind)&&dest&&dest!==b&&dest.owner===c.id&&industries[dest.industry].input===i.output,'Select a compatible destination.')
      }
      patch.route=a.route
    }
    const cost=upgradeCost(b,patch)
    const capacity=report(s,{...b,...patch}).capacity
    spend(c,cost)
    b.capex+=cost
    if(b.condition)for(const part of ['equipment','interior','storage'])if(patch[part]>b[part])b.condition[part]=100
    Object.assign(b,patch,{capacity})
    return
  }
  if(a.type==='ORDER'){
    const n=int(a.quantity,1,b.capacity-b.stock,'order quantity')
    const price=report(s,b).wholesale*n
    spend(c,price)
    b.inventoryCost+=price
    b.stock+=n
    return
  }
  if(a.type==='CLEAR'){
    c.cash+=Math.floor((b.inventoryCost+(b.staged?.cost||0))*.69)
    b.staged=null
    b.stock=0
    b.inventoryCost=0
    b.auto=false
    return
  }
  if(a.type==='HIRE'){
    const e=s.candidates.find(x=>x.id===a.employee)
    check(e,'This candidate is no longer available.')
    check(b.staff.length<2*i.staff+2,'This building has reached its staffing limit.')
    spend(c,65)
    s.candidates.splice(s.candidates.indexOf(e),1)
    b.staff.push(e)
    return fillJobs(s)
  }
  const e=b.staff.find(x=>x.id===a.employee)
  check(e,'This person is not employed here.')
  if(a.type==='FIRE'){
    b.staff.splice(b.staff.indexOf(e),1)
    if(!b.staff.some(manager))b.managed=false
    return
  }
  check(!e.training&&e.skill<100,'This worker is in training or fully qualified.')
  spend(c,250)
  e.training=5
}
export const manager=e=>['Store manager','Regional manager','Executive'].includes(e.role)

export function act(s,id,a) {
  const c=entity(s.companies,id,'company')
  check(a&&typeof a==='object'&&!Array.isArray(a)&&typeof a.type==='string','Invalid command.')
  check(c.mergedInto==null,'This corporation has merged.')
  if(a.type==='RECOVER'){
    check(c.bankrupt&&!c.ai,'This company is not in receivership.')
    for(const b of s.businesses.slice())if(b.owner===id)scrap(s,b,false)
    for(const l of s.lots)if(l.owner===id){l.owner=null;l.listed=false}
    resetExchange(s,id)
    const old=c.name
    Object.assign(c,{cash:s.options.bankruptcy==='strict'?1250:3500,debt:0,payment:0,interest:.105,arrears:0,reputation:0,project:null,research:[],
      bankrupt:false,history:[],revenue:0,profit:0,expenses:0,output:0,largestAcquisition:0,brand:''})
    news(s,old+' restructures','Creditors received the entire portfolio. The founder has returned with limited capital.')
    return
  }
  check(!c.bankrupt,'This company is in receivership.')
  switch(a.type){
    case 'DEVELOP': return develop(s,c,a)
    case 'IDENTITY': Object.assign(c,identity(a));return
    case 'BRAND': c.brand=text(a.name);return
    case 'OPEN': return open(s,c,a)
    case 'BUY_SURPLUS': return buySurplus(s,c,a)
    case 'BUY_LOT':case 'SELL_LOT':case 'RENOVATE':case 'BUILD':case 'TOGGLE_RENT':return property(s,c,a)
    case 'BUY_BUSINESS':case 'LIST':case 'CLOSE':case 'MANAGE':case 'ORDER':case 'CLEAR':case 'HIRE':case 'FIRE':case 'TRAIN':return business(s,c,a)
    case 'BORROW': {
      const amount=int(a.amount,1,credit(s,id),'loan amount')
      c.debt+=amount
      c.cash+=amount
      c.payment+=Math.ceil(amount/180)
      return
    }
    case 'REPAY':{
      const amount=int(a.amount,1,c.debt,'repayment')
      spend(c,amount)
      c.debt-=amount
      if(!c.debt)c.payment=0
      return
    }
    case 'RESEARCH':{
      const t=technologies.find(t=>t.id===a.id)
      check(t&&!c.research.includes(t.id)&&!c.project,'Research unavailable or already underway.')
      check(s.businesses.some(b=>b.owner===id&&b.staff.some(w=>w.skill>=40)),'Hire an employee with at least 40 skill to conduct research.')
      spend(c,t.cost)
      c.project={id:t.id,remaining:t.days}
      return
    }
    case 'EXPAND':
      check(s.cities.length<4,'All four regions are open to trade.')
      spend(c,250000)
      return addCity(s)
    default:return actExchange(s,id,a)
  }
}
