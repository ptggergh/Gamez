import {clamp,round,sum,random,range,pick,news} from './utils.js'
import {sectors,industries} from './catalog.js'

// Name, land use, relative purchasing power, traffic, infrastructure, population, zone.
const plans=[
  ['Exchange','Downtown',1.37,1.54,90,8500,'Commercial'],
  ['Kingsley','Wealthy residential',2.1,1.04,94,5100,'Residential'],
  ['Lakewood','Middle-class suburbs',1.08,1.03,77,7800,'Mixed'],
  ['Parkside','Affordable housing',.62,1.1,45,9900,'Residential'],
  ['Foundry','Industrial park',.83,.63,86,2900,'Industrial'],
  ['Millbrook','Rural community',.76,.63,50,2600,'Rural'],
  ['Fairfields','Agricultural region',.82,.59,64,2100,'Agricultural'],
  ['Galleria','Shopping district',1.14,1.65,84,6500,'Commercial'],
  ['Junction','Highway corridor',.94,1.41,86,3800,'Commercial'],
  ['The Strand','Entertainment district',1.25,1.52,85,6700,'Commercial'],
  ['Innovation','Technology park',1.69,1.15,97,5400,'Office'],
  ['Skyline','Airport',1.31,1.31,95,3100,'Transport'],
  ['Breakwater','Shipping terminal',1.03,.83,91,3800,'Transport'],
  ['Freight Yard','Warehouse district',.85,.69,82,2300,'Industrial'],
  ['Waterfront','Tourist destination',1.55,1.47,81,4600,'Commercial'],
  ['Westbridge','University district',.85,1.44,83,8600,'Mixed'],
  ['New Town','Developing district',.81,.89,48,5500,'Mixed'],
  ['Old Works','Abandoned industrial area',.67,.47,28,1300,'Industrial']
]
const street=['Front','Oak','Cedar','Station','Market','Spring','Quarry','Central','Ash','Canal','Sunset','Ivy','Birch','Ridge','Harbor','Elm']
const cityNames=['Port Sterling','Meridian','Briar Bay','Northhaven','Brassport','Linden','Grand Falls','Eastpoint','Valemont','Halcyon']
const households=['Service worker','Technician','Teacher','Specialist','Manager','Executive']
function makeHouseholds(s,d) {
  return households.map((occupation,i)=>{
    const income=round(d.income*[.41,.7,.89,1.15,1.47,2.23][i])
    const size=[2,4,3,2,3,2][i]
    return {occupation,count:Math.max(1,round(d.population*[.185,.245,.2,.19,.12,.06][i]/size)),
      size,income,savings:round(income*(.05+.055*i)),employment:range(s,79,96),education:1+Math.floor(i*.65),
      preference:pick(s,sectors),loyalty:range(s,18,60),transport:d.infrastructure>78&&i<3?'Transit':'Car',
      housing:i<2?'Rental':size>2?'House':'Apartment'}
  })
}

export function addCity(s) {
  const city=s.cities.length
  const name=pick(s,cityNames.filter(x=>!s.cities.includes(x)))
  s.cities.push(name)
  const size=s.options.size
  for (const [label,type,power,baseTraffic,infra,pop,zone] of plans) {
    const id=s.districts.length
    const income=round(53500*power*(.88+random(s)*.24))
    const population=round(pop*(.78+random(s)*.44))
    const infrastructure=clamp(10,infra+range(s,-7,7),100)
    const traffic=+(baseTraffic*(.9+random(s)*.2)).toFixed(2)
    const value=+(.11+Math.pow(power,.81)*traffic**.67*(infrastructure/74)**.58).toFixed(2)
    const district={id,name:city?name.split(' ')[0]+' '+label:label,city,type,income,baseIncome:income,
      population,basePop:population,demand:.8+random(s)*.4,value,baseValue:value,traffic,infrastructure,growth:0,zone,
      independents:round(population/63*traffic),investment:0}
    district.households=makeHouseholds(s,district)
    s.districts.push(district)
    const offset=range(s,1,6)
    for (let i=0;i<size*size;i++){
      const row=Math.floor(i/size), col=i%size
      const access=(row%4===1||col%4===2?1.12:.82)*(.83+random(s)*.39)
      const sq=range(s,55,305)*(['Industrial','Agricultural','Rural'].includes(zone)?3:1)
      const land=round(sq*(1.15+random(s)*1.8))
      const built=i===0||random(s)>(id%18===17?.58:id%18===16?.29:.084)
      const condition=id%18===17?range(s,15,59):range(s,48,100)
      const lot={id:s.lots.length,district:id,name:(100*(id+1)+col*2+1)+' '+street[(row+offset)%16]+(row%2?' St':' Ave'),
        size:sq,land,zone,condition,traffic:+(traffic*access).toFixed(2),owner:null,business:null,listed:false,built}
      reprice(lot,district)
      s.lots.push(lot)
    }
  }
  news(s,name+' opens for business','18 districts and '+(18*size*size).toLocaleString('en-US')+' properties are available for investment.')
}

export function reprice(lot,d) {
  const base=1900+lot.land*9+lot.size*27
  const factor=lot.built?.47+.0053*lot.condition:.39
  lot.price=Math.max(920,round(base*d.value*factor*(.67+.33*lot.traffic)))
  lot.rent=lot.built?Math.max(6,round(lot.price/380)):0
  lot.tax=Math.max(1,round(lot.price/4400))
}

export function evolve(s){
  // Reassess buildings in batches once per week. Household cohorts change their
  // preferred sector, savings and spending power in response to local conditions.
  if (s.day%7) return
  for (const d of s.districts) {
    const stores=s.businesses.filter(b=>s.lots[b.lot].district===d.id)
    const payroll=sum(stores,b=>b.staff.length*b.wage)
    const districtEvent=s.events.find(e=>e.district===d.id)
    const growth=clamp(-.012, (.0012*(s.confidence-1)+d.investment*.00085+Math.log1p(payroll)*.00042+
      (d.id%18===16?.001:0)+(districtEvent?.growth||0)-d.growth*.006),.014)
    d.infrastructure=clamp(20,d.infrastructure+Math.floor(d.investment/4)+(growth>.006?1:0),100)
    d.investment*=.5
    d.population=clamp(round(d.basePop*.66),round(d.population*(1+growth)),round(d.basePop*2.7))
    const employ=clamp(65,round(88+18*(s.confidence-1)+Math.log1p(payroll)*.46),99)
    d.income=round(d.baseIncome*(.87+.13*s.inflation)*(.9+.11*employ/90+Math.log1p(payroll)*.007))
    for(const h of d.households){
      h.count=Math.max(1,round(h.count*d.population/(sum(d.households,h=>h.count*h.size)||1)))
      h.employment=clamp(62,round(.75*h.employment+.25*employ),100)
      h.income=round(h.income*.98+.02*d.income*[.41,.7,.89,1.15,1.47,2.23][households.indexOf(h.occupation)])
      h.savings=clamp(0,round(h.savings*.98+h.income*(h.employment/100-.78)*.025),h.income)
      if(random(s)<.062&&stores.length){
        const b=pick(s,stores)
        if(b.satisfaction>68) h.preference=industries[b.industry].sector
        h.loyalty=clamp(0,h.loyalty+(b.satisfaction>75?2:-3),95)
      }
    }
    d.demand=clamp(.48,.78*d.demand+.22*(d.population/d.basePop)**.6*s.confidence*(employ/88),1.86)
    d.value=clamp(.4*d.baseValue,d.value*(1+growth*.82+.0012*(s.confidence-1)+.00013*(d.infrastructure-72)-.003*d.growth),3*d.baseValue)
    d.growth=d.value/d.baseValue-1
    d.independents=Math.max(0,d.independents+round((d.population/63*d.traffic*d.demand-d.independents)*.1+random(s)-.5))
    if(growth>.008&&s.day%28===0)news(s,d.name+' attracts investment','Local property values are up '+(d.growth*100).toFixed(1)+'% since opening.')
  }
  for(const l of s.lots) {
    if(l.built&&s.day%84===0)l.condition=Math.max(18,l.condition-1)
    reprice(l,s.districts[l.district])
  }
}
