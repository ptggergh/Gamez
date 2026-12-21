// TORQUE • deterministic closed-course game model. All tuning is fictional.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mix=(a,b,t)=>a+(b-a)*t, TAU=2*Math.PI
const parts={}
function def(id,group,name,desc,...opts){parts[id]={group,name,desc,opts:['Stock',...opts]}}
def('turbo','Airflow','Induction','Larger turbos make more peak power, take longer to spool and dump heat into the charge cooler.','Street turbo','Twin scroll','Big single','Drag turbo')
def('inter','Airflow','Intercooler','Cools compressed air. A heat-soaked core pulls power and heats the engine.','Bar & plate','Race core','Ice tank')
def('intake','Airflow','Air intake','Less restriction at high revs.','Open cone','Velocity stack')
def('throttle','Airflow','Throttle body','A larger bore feeds the plenum at high flow.','Ported','Oversized')
def('plenum','Airflow','Manifold','Increases cylinder filling at the top of the rev range.','Long runner','Billet plenum')
def('header','Airflow','Headers','Improves exhaust flow and turbo response.','Equal length','Race tubular')
def('exhaust','Airflow','Exhaust','Drops back pressure and replaces the tips.','Sport','Titanium','Race megaphone')
def('block','Long block','Engine block','Raises cylinder pressure capacity. Heavy boost or an aggressive injection map can split the stock block.','Sleeved','Closed deck','Billet')
def('pistons','Long block','Pistons','Handles higher pressure before a piston fails.','Forged','Coated forged','Race alloy')
def('rods','Long block','Connecting rods','Improves the rods’ high-rpm load rating.','H-beam','I-beam','Titanium')
def('crank','Long block','Crankshaft','Improves torsional capacity at high load.','Balanced','Forged','Billet')
def('gasket','Long block','Head gasket','Resists sealing failure under heat and boost.','MLS','Fire ring')
def('head','Long block','Cylinder head','Higher flow and improved breathing.','Ported','CNC race')
def('cams','Long block','Camshafts','Adds peak power at the expense of low-rpm torque.','Street cams','High lift','Drag cams')
def('springs','Long block','Valve springs','Keeps valves under control above the factory redline.','Beehive','Dual race')
def('rad','Cooling','Radiator','More coolant capacity and heat rejection. A stock radiator struggles with a big turbo.','Dual pass','Triple core','Drag radiator')
def('oil','Cooling','Oil cooler','Lowers sustained temperature and bearing stress.','Plate cooler','Race cooler')
def('pump','Fuel','Fuel pump','Keeps fuel pressure up under high demand.','High flow','Dual pumps','Triple pumps')
def('inject','Fuel','Fuel injectors','More flow before the ECU has to limit power.','Sport','High flow','Race')
def('meth','Fuel','Water–methanol','Includes a matched game tune. The mild map cools the charge. The attack map adds heavy cylinder pressure at high rpm.','Cooling map','Power map','Attack map')
def('nitro','Fuel','Nitrous','Hold N in a run for a short burst. Extra stress, heat and wheelspin. Refills each pass.','Small shot','Race shot','Direct port')
def('ecu','Fuel','ECU','Changes mapping, fueling and the rev limiter. Stronger springs support higher rpm.','Flash','Standalone','Race ECU')
def('tyre','Driveline','Tyres','Changes the contact patch, wheelspin and rolling drag. Slicks hook hardest on the prepared strip.','Sport','Drag radial','Full slick')
def('clutch','Driveline','Clutch','Raises torque capacity, reducing slip.','Ceramic','Twin disc','Triple disc')
def('gearbox','Driveline','Transmission','Cuts shift time. The sequential gearbox also closes up the ratios.','Short throw','Dog box','Sequential')
def('diff','Driveline','Differential','Distributes torque more evenly across driven tyres.','Limited slip','Drag spool')
def('susp','Driveline','Suspension','Controls weight transfer and reduces wheel hop at launch.','Coilovers','Drag setup')
def('rim','Driveline','Wheels','Lighter wheels reduce effective rotating mass.','Forged mesh','Magnesium')
def('diet','Driveline','Weight reduction','Lightweight panels reduce mass and add a carbon finish.','Carbon hood','Carbon roof kit','Full lightweight')
// Swaps keep the host body, drive layout and transmission. The replacement
// engine contributes its own mass, power, induction, layout and redline.
const engines=[
 ['K20A','I4','2.0','N',220,8400,142],
 ['EJ257','F4','2.5','T',305,6700,168],
 ['RB26DETT','I6','2.6','TT',325,8000,256],
 ['2JZ-GTE','I6','3.0','TT',360,7100,270],
 ['Coyote','V8','5.0','N',480,7500,206],
 ['VR38DETT','V6','3.8','TT',600,7100,263],
 ['LT5','V8','6.2','S',755,6700,252],
 ['Viper','V10','8.4','N',645,6400,292]
]
// Engine-specific hardware is game-balanced. Each induction option gives its
// name, compressor count (zero for a blower), pressure, power gain and spool time.
const motorKits=[null,
 {price:.88,rpm:340,flow:1.08,cam:'VTEC',head:'K-series',header:'4–2–1',induction:[
  ['K street single',1,12,.31,.14],['K twin-scroll',1,19,.65,.22],['K race single',1,29,1.19,.34],['K drag single',1,40,1.82,.48]]},
 {price:1.02,rpm:275,flow:.96,cam:'AVCS',head:'EJ boxer',header:'Boxer',induction:[
  ['EJ quick spool',1,18,.21,.11],['EJ twin-scroll',1,24,.5,.2],['Rotated single',1,32,.96,.34],['Rotated drag kit',1,43,1.51,.51]]},
 {price:1.18,rpm:310,flow:1.04,cam:'RB',head:'RB six-port',header:'Divided',induction:[
  ['RB ceramic twins',2,17,.24,.12],['RB hybrid twins',2,23,.54,.2],['RB high-mount single',1,32,1.09,.41],['RB drag twins',2,45,1.68,.45]]},
 {price:1.22,rpm:320,flow:1.07,cam:'JZ',head:'JZ six-port',header:'JZ tubular',induction:[
  ['JZ sequential twins',2,18,.26,.13],['JZ parallel twins',2,24,.59,.22],['JZ top-mount single',1,34,1.16,.38],['JZ drag single',1,48,1.84,.53]]},
 {price:1.28,rpm:300,flow:1.12,cam:'Ti-VCT',head:'Coyote four-valve',header:'Cross-plane',induction:[
  ['Twin-screw blower',0,10,.28,.055],['Race blower',0,16,.51,.065],['Coyote twin turbos',2,26,1.01,.29],['Coyote drag twins',2,39,1.62,.4]]},
 {price:1.48,rpm:280,flow:1.03,cam:'VR',head:'VR twin-bank',header:'V6 split',induction:[
  ['VR hybrid twins',2,20,.22,.13],['VR race twins',2,26,.49,.205],['VR forward twins',2,35,1.01,.32],['VR drag twins',2,45,1.62,.41]]},
 {price:1.55,rpm:240,flow:.93,cam:'LT pushrod',head:'LT rectangle-port',header:'LT long-tube',induction:[
  ['LT ported blower',0,15,.17,.047],['LT high-flow blower',0,20,.42,.052],['LT race blower',0,26,.74,.064],['LT drag blower',0,32,1.22,.076]]},
 {price:1.73,rpm:230,flow:.98,cam:'V10 pushrod',head:'V10 twin-bank',header:'5–1',induction:[
  ['V10 street twins',2,9,.25,.17],['V10 sport twins',2,16,.55,.22],['V10 race twins',2,24,.98,.32],['V10 drag twins',2,36,1.57,.43]]}
]
const fittedInduction=t=>motorKits[t.swap]?.induction[t.turbo-1]
const engineKeys=Object.keys(parts).filter(key=>['Airflow','Long block','Cooling','Fuel'].includes(parts[key].group))
const enginePart=key=>engineKeys.includes(key)
function withPart(t,key,i){
 if(key!=='swap'||i===t.swap)return {...t,[key]:i}
 const next={...t,swap:i,boost:100,launch:58,shiftAt:96,wear:0,failed:''}
 for(const id of engineKeys)next[id]=0
 return next
}
function powertrain(car,t){
 if(!t.swap)return car
 const [code,layout,litres,feed,hp,rpm,weight]=engines[t.swap-1]
 const mass=55+car.cyl*10+(+car.litres)*19+({N:0,T:13,TT:29,Q:50,S:31})[car.feed]
 return {...car,layout,litres,code,feed,hp,rpm,cyl:+layout.slice(1),kg:Math.round(car.kg+weight-mass)}
}
def('swap','Swaps','Engine swap','Each swap starts with a stock engine and a fresh tune. Engine parts go to Inventory. Your body, wheels and driveline stay fitted.',...engines.map(([id,layout,litres])=>id+' · '+litres+'L '+layout))
def('aero','Body','Ground effects','Replace the front lip, side skirts and rear diffuser. Race kits add grip at speed and a little aerodynamic drag.','Street lip','Track kit','Time attack')
def('spoiler','Body','Rear wing','Change the rear wing profile. Large wings trade a little top speed for stability and traction.','Wing delete','Ducktail','GT wing','Twin element')
def('hoodkit','Body','Hood','Change the air outlets on the engine cover. Louvers help the radiator release heat.','Side vents','Race louvers','Carbon scoops')
def('stripe','Body','Livery','Choose a design, then set its color in Paint.','Center stripe','Twin stripes','Off center','Rally side graphics')
def('finish','Body','Paint finish','Change the way light reflects off your paint.','Satin','Metal flake','Chrome')
def('tin','Body','Window tint','Change how much light the windows reflect.','Smoked bronze','Glacier blue','Midnight')
def('lights','Body','Headlights','Replace the daytime running lights.','Ice blue','Amber','Violet','Neon green')
def('glow','Body','Underglow','Fit LED strips under the car. Set your own light color in Paint.','RGB lighting')
def('wheelsize','Driveline','Wheel size','Larger rims change the tyre sidewall. More sidewall helps the launch on a prepared strip.','Drag 16 in','Sport 19 in','Show 21 in')
def('brakeKit','Driveline','Brake kit','Change the size of the rotors and calipers. Lightweight components reduce unsprung mass.','Big brakes','Carbon ceramic')
const baseTune=()=>({...Object.fromEntries(Object.keys(parts).map(k=>[k,0])),boost:100,launch:58,final:100,paint:'',accent:'#f7f9ff',rimColor:'',caliper:'#ed3820',neon:'#00eaff',plate:'TORQUE',ride:0,track:0,pressure:0,shiftAt:96,wear:0,failed:''})
const feedName={T:'Turbo',N:'Naturally aspirated',TT:'Twin turbo',Q:'Quad turbo',S:'Supercharged'}
function spec(car,t){
 const c=powertrain(car,t)
 const kit=motorKits[t.swap],induction=fittedInduction(t)
 const turbo=t.turbo,b=t.boost*.01,force=!turbo&&c.feed==='N'?0:1
 const basePsi=({T:16,N:0,TT:16,Q:21,S:11})[c.feed],psi=(induction?induction[2]:turbo?[0,19,25,33,46][turbo]:basePsi)*b
 const pressure=turbo?(induction?induction[3]:[0,.265,.57,1.02,1.69][turbo])*b:(b-1)*.4*force
 let flow=1+t.intake*.024+t.throttle*.012+t.plenum*.018+t.header*.023+t.exhaust*.019+t.cams*.034+t.head*.031+t.ecu*.034
 if(kit)flow=1+(flow-1)*kit.flow
 const meth=[0,.008,.13,.31][t.meth]
 const want=(1+pressure)*flow*(1+meth),fuel=Math.min(1.435+.67*t.pump,1.49+.65*t.inject)
 const rate=Math.min(fuel,want),hp=Math.round(c.hp*rate),kg=Math.round(c.kg*(1-.043*t.diet)+turbo*3+t.rad*2+t.inter*2+t.nitro*4-t.rim*7-t.exhaust*2+[0,4,-7][t.brakeKit]+[0,-5,2,7][t.wheelsize]+t.aero*2+[0,-2,1,4,6][t.spoiler])
 const rpm=c.rpm+t.ecu*(kit?.rpm||300),slip=1.51+.67*t.clutch
 const pressureLoss=1-.0007*t.pressure*t.pressure-.002*t.pressure
 const mu=pressureLoss*[1,1.035,.984,.961][t.wheelsize]*[1,1.115,1.32,1.61][t.tyre]*(c.body==='e'||c.hp>550?1.15:c.hp>350?1.065:1)*(1+t.diff*.036+t.susp*.034)
 const stress=rate+.31*t.turbo/4*b+.04*t.ecu
 const limits=[['Block cracked',1.67+.98*t.block],['Rod failure',1.84+.8*t.rods],['Piston failure',1.9+.79*t.pistons],['Crankshaft failure',2.16+.74*t.crank],['Head gasket failed',2.13+1.1*t.gasket]]
 const heat=(Math.max(0,pressure)*8.7+Math.max(0,rate-1)*2.9+1.5+t.ecu*.4)/(1+.29*t.rad+.19*t.oil+.17*t.inter+.042*t.hoodkit)
 const first=(c.hp>700?24.8:c.hp>415?21.2:17.8)*(c.gears>=8?.91:1)*(1+.06*(t.gearbox===3))
 const step=({5:1.45,6:1.387,7:1.348,8:1.318,9:1.285})[c.gears]
 const velocities=Array.from({length:c.gears},(_,i)=>first*Math.pow(step,i)*(i?1.085:1)*(rpm/c.rpm)*100/t.final*100/(t["ratio"+i]||100))
 const risk=[]
 if(t.turbo>=3&&t.inter<t.turbo-2)risk.push('Charge heat • upgrade intercooler')
 if(heat>7.3&&t.rad<3)risk.push('Coolant heat • upgrade radiator')
 else if(heat>8.4)risk.push('High heat • reduce boost')
 if(stress+(t.meth===3?.73:0) > Math.min(...limits.map(l=>l[1])))risk.push(limits.slice().sort((a,b)=>a[1]-b[1])[0][0].split(' ')[0]+' stress • check internals')
 if(rpm>c.rpm+350+360*t.springs)risk.push('Valve float • fit stronger springs')
 if(want>fuel)risk.push((t.pump<=t.inject?'Pump':'Injector')+' flow limited')
 if(rate>slip)risk.push('Clutch slip • upgrade clutch')
 return {c,t,psi,hp,rpm,rate,kg,mu,slip,heat,limits,velocities,risk,pressure,meth,flow,fuel,stress,shift:[c.gears>=7?.15:.255,.14,.083,.045][t.gearbox],blower:induction?.[1]===0,spool:Math.max(.035,(induction?.[4]??[.14,.17,.255,.39,.52][turbo])-.02*t.header) }
}
function racer(s){
 return {s,x:0,v:0,sec:0,rpm:920,gear:1,boost:0,temp:83,iat:32,damage:s.t.wear||0,fault:'',done:false,cut:0,spin:0,clutch:0,spray:0,bottle:3.3,time60:0,sixty:0,eighth:0,quarter:0,half:0,finish:0,trap:0,quality:'',flash:0,acc:0,load:0,rev:false}
}
function change(r){
 if(r.done||r.gear>=r.s.c.gears||r.cut>0)return
 let ratio=r.rpm/r.s.rpm
 r.quality=ratio<.75?'Early':ratio<.915?'Good':ratio<.999?'Perfect':'Late'
 r.flash=.56;r.gear++;r.cut=r.s.shift*(r.quality==='Perfect'?.72:1);r.boost*=.76
}
function stage(r,dt,gas){
 r.rpm=mix(r.rpm,gas?r.s.rpm*r.s.t.launch*.01:920,1-Math.exp(-dt*7))
 r.boost=mix(r.boost,r.s.psi*(gas?.32:0),1-Math.exp(-dt*3))
}
function stepCar(r,dt,gas,spray,auto,distance){
 if(r.done)return
 const {s}=r,{c,t}=s; r.sec+=dt;r.flash-=dt
 if(auto&&r.rpm>s.rpm*(t.shiftAt===96?.962:t.shiftAt/100)&&r.gear<c.gears&&r.v>s.velocities[r.gear-1]*.81)change(r)
 r.cut=Math.max(0,r.cut-dt)
 const vmax=s.velocities[r.gear-1],engaged=gas&&!r.cut
 const launch=r.gear===1&&gas?t.launch/100:.125,road=r.v/vmax
 const ratio=clamp(Math.max(launch,road+r.spin*.12),.115,1.012)
 r.rpm=mix(r.rpm,ratio*s.rpm,1-Math.exp(-dt*(r.cut?9:32)))
 const n=r.rpm/s.rpm
 r.rev=road>=1&&gas
 let on=engaged&&!r.rev
 const target=on?s.blower?clamp(n*1.23):clamp((n-.16-t.turbo*.072)*3):0
 r.boost=mix(r.boost,s.psi*target,1-Math.exp(-dt/(on?s.spool:.28)))
 const spool=s.psi?r.boost/s.psi:1
 r.spray=on&&spray&&r.bottle>0?t.nitro:0
 if(r.spray)r.bottle=Math.max(0,r.bottle-dt)
 const high=clamp((n-.55)*2.7)
 const base=Math.min(s.fuel,(1+s.pressure*spool)*s.flow*(1+s.meth*high))
 const power=base*(1+r.spray*.118)
 const airHeat=Math.max(0,s.pressure)*spool*22/(1+t.inter*.95)
 r.iat+=dt*((on?airHeat:0)-(r.iat-32)*(.10+t.inter*.085+t.meth*.064+.0012*r.v))
 r.temp+=dt*((on?s.heat*(.53+.47*high)*(.55+.45*spool)+r.spray*2.1:0)+Math.max(0,r.iat-82)*.059-(r.temp-82)*(.034+t.rad*.028+t.oil*.018+r.v*.0008))
 const stress=(power+.31*t.turbo/4*spool*t.boost/100+.04*t.ecu+ (t.meth===3?.73*high:0))*(.38+.62*high)*(.65+.35*clamp((n-.62)*3.25))
 let worst=0,why=''
 for(let [name,cap] of s.limits){
  let strain=stress/cap
  if(strain>worst){worst=strain;why=name}
 }
 r.load=on?stress:0
 if(on&&worst>1)r.damage+=dt*(worst-1)*3.5
 if(gas&&r.rpm>c.rpm+350+360*t.springs){r.damage+=dt*1.35;why='Valve float'}
 if(r.rev&&r.gear<c.gears){r.damage+=dt*.1;why='Limiter damage'}
 if(r.damage>=1||r.temp>=133||r.iat>=151){
  r.fault=r.temp>=133?'Coolant boiled':r.iat>=151?'Charge overheated':why;r.done=true;return
 }
 // Peak power divided by shaft speed gives torque. Gearing maps torque to contact force.
 const curve=(.655+.44*Math.sin(Math.PI*.84*n)-.036*n-(1-high)*t.cams*.042)*(s.psi&&c.feed!=='N'?(.8+.2*spool):1)
 const loss=1-clamp(Math.max(0,r.iat-68)*.003+Math.max(0,r.temp-110)*.012,0,.52)
 const clutch=Math.min(1,s.slip/power)
 r.clutch=on?1-clutch:0
 const pull=on?c.hp*745.7*power*curve*clutch*loss*(c.drive==='AWD'?.835:.89)/(.914*vmax):0
 const traction=c.drive==='AWD'?1:c.drive==='FWD'?clamp(.62-r.acc*.019,.42,.64):clamp((c.rear?.61:.505)+r.acc*.022,.49,.83)
 const grip=s.mu*(9.81*s.kg*traction+r.v*r.v*(.033*t.aero+.042*Math.max(0,t.spoiler-1)))
 r.spin=on?clamp((pull/grip-1)*.85):0
 const force=Math.min(grip,pull)*(1-r.spin*(.147-.029*t.susp))
 const drag=(.613+.008*t.aero+.012*Math.max(0,t.spoiler-1)+t.ride*.0006)*r.v*r.v*c.h*c.w*(c.body==='u'?.32:c.body==='e'?.265:.277)+s.kg*9.81*(.011+t.tyre*.0016-.00014*t.pressure)+(gas||r.cut?0:Math.min(r.v*150,s.kg*1.45))
 r.acc=mix(r.acc,(force-drag)/s.kg,1-Math.exp(-dt*28))
 const prevX=r.x,prevV=r.v
 r.v=clamp(r.v+(force-drag)*dt/s.kg,0,vmax*1.004)
 r.x+=.5*(prevV+r.v)*dt
 function crossing(x,prev=prevX,now=r.x){return r.sec-dt*clamp((now-x)/(now-prev||1))}
 if(!r.sixty&&r.x>=18.288)r.sixty=crossing(18.288)
 if(!r.time60&&r.v>=26.8224)r.time60=crossing(26.8224,prevV,r.v)
 if(!r.eighth&&r.x>=201.168)r.eighth=crossing(201.168)
 if(!r.quarter&&r.x>=402.336)r.quarter=crossing(402.336)
 if(!r.half&&r.x>=804.672)r.half=crossing(804.672)
 if(r.x>=distance){r.finish=crossing(distance);r.trap=r.v*2.236936;r.done=true}
 else if(r.sec>(distance>1000?85:48)){r.fault='Timed out';r.done=true}
}
function predict(s,d=402.336){let r=racer(s);stage(r,2,true);while(!r.done)stepCar(r,1/120,true,true,true,d);return r}
