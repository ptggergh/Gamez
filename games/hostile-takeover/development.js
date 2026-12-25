import { reprice } from './city.js'
import { news } from './utils.js'

// Projects improve vacant sites the developer has assembled within one district.
// Cost is quoted again by the authority. Returns depend on rents and occupancy.
export const projects = [
 {name:'Apartment court',zone:'Residential',ratio:1.8,people:3.8,road:.32,benefit:'A larger residential catchment and new rental units.'},
 {name:'Shopping promenade',zone:'Commercial',ratio:1.25,people:.4,road:1.6,benefit:'Improved public access and higher foot traffic.'},
 {name:'Industrial campus',zone:'Industrial',ratio:1.55,people:.2,road:.9,benefit:'Large factory spaces and better freight infrastructure.'},
 {name:'Office district',zone:'Office',ratio:2.1,people:1.2,road:1,benefit:'Dense office space and a larger professional workforce.'}
]
export function development(s,actor,lot,plan,extent){
 const l=s.lots[lot],p=projects[plan]
 if(!Number.isSafeInteger(lot)||!l||!Number.isInteger(plan)||!p||![1,3,6,12].includes(extent))throw Error('Choose a valid development site and phase.')
 const district=s.districts[l.district]
 const valid=x=>x.district===l.district&&x.owner===actor&&x.business===null&&!x.development&&!x.listed
 if(!valid(l))throw Error('Choose a vacant, unlisted property you own.')
 const sites=[l,...s.lots.filter(x=>x!==l&&valid(x)).sort((a,b)=>Math.abs(a.id-l.id)-Math.abs(b.id-l.id))].slice(0,extent)
 const rate=s.markets.Construction.price
 const upgrades=sites.map(x=>{
  const size=Math.max(x.size+50,Math.round(x.land*p.ratio))
  const built={...x,zone:p.zone,built:true,condition:100,development:p.name,size}
  built.traffic=+(x.traffic*(1+.07*p.road)).toFixed(2)
  reprice(built,district)
  const amount=Math.ceil((built.price-x.price)*(1.1+.12*rate)+size*6*rate+1750)
  return {built,amount}
 })
 const area=upgrades.reduce((total,u)=>total+u.built.size,0)
 const residents=Math.round(area*p.people/12)
 const amount=upgrades.reduce((total,u)=>total+u.amount,0)
 const rent=upgrades.reduce((total,u)=>total+u.built.rent,0)
 return {upgrades,amount,rent,residents,area,district,plan:p}
}
export function develop(s,c,a){
 const q=development(s,c.id,a.lot,a.plan,a.extent)
 if(a.amount!==q.amount||q.district.id!==a.district||q.upgrades.length!==a.extent)throw Error('The project changed. Review the site list and current quote.')
 if(c.cash<q.amount)throw Error('There is not enough cash for this project.')
 c.cash-=q.amount
 const d=q.district
 for(const {built} of q.upgrades)Object.assign(s.lots[built.id],built)
 d.investment+=a.extent*2
 d.population+=q.residents
 d.basePop+=Math.ceil(q.residents*.7)
 d.infrastructure=Math.min(100,d.infrastructure+Math.ceil(a.extent*(a.plan===2?1.8:1)))
 d.demand=Math.min(1.86,d.demand+Math.min(.17,q.residents/d.population))
 if(a.plan===3)d.baseIncome=Math.min(170000,Math.round(d.baseIncome*(1+.006*a.extent)))
 const boost=1+Math.min(.07,.005*q.plan.road*a.extent)
 d.traffic=Math.min(2.6,d.traffic*boost)
 for(const lot of s.lots)if(lot.district===d.id)lot.traffic=+Math.min(3,lot.traffic*boost).toFixed(3)
 news(s,c.name+' redevelops '+d.name,q.plan.name+' adds '+q.area.toLocaleString('en-US')+' m² across '+a.extent+' properties. Neighbors benefit from new roads and '+q.residents+' new residents.')
}
