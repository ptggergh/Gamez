// All events use metres internally. Keep a separate best time for each course.
const courses=[201.168,402.336,804.672,1609.344]
const distName=d=>['1/8 mile','1/4 mile','1/2 mile','1 mile'][courses.indexOf(d)]||'1/4 mile'
const levels=[
 {name:'Easy',factor:1.085,delay:.62,bonus:.7},
 {name:'Normal',factor:1.018,delay:.30,bonus:1},
 {name:'Hard',factor:.973,delay:.15,bonus:1.5},
 {name:'Expert',factor:.922,delay:.065,bonus:2.25}
]
const className=()=>profile.target>=0?'Custom':levels[profile.level].name
const racePay=(d,level=1)=>{
 const scale=d>1000?2.5:d>650?1.55:d<300?.7:1
 return {base:Math.round(1400*scale),win:Math.round(1800*scale*levels[level].bonus)}
}
// Qualify actual builds using the same 120 Hz simulation as the race.
// Only the driver's launch reaction is added to the elapsed time.
const standings=new Map()
function rivalTune(){
 return Object.assign(baseTune(),{
  turbo:2,inter:3,rad:3,oil:2,tyre:3,gearbox:2,clutch:2,block:2,pistons:2,rods:2,
  crank:1,gasket:1,pump:2,inject:2,diff:1,susp:2,diet:1,rim:1,spoiler:3,aero:1,stripe:2
 })
}
function qualify(d){
 if(standings.has(d))return standings.get(d)
 function timed(car,built=false){
  const tune=built?rivalTune():baseTune(),s=spec(car,tune)
  const splits=trialTimes.get(car.id),idx=courses.indexOf(d)+(built?4:0)
  const time=splits?splits[idx]/1e6:predict(s,d).finish
  return {car,tune,time,hp:s.hp}
 }
 const stock=garage.map(c=>timed(c))
 const quickest=stock.slice().sort((a,b)=>a.time-b.time).slice(0,18)
 const built=quickest.map(({car})=>timed(car,true))
 const pool=stock.concat(built).filter(q=>q.time>0)
 const data={stock,pool}
 standings.set(d,data)
 return data
}
function matchField(car,tune,d){
 const {stock,pool}=qualify(d)
 const stockTime=stock[garage.indexOf(car)].time
 const test=predict(spec(car,tune),d)
 // A fraction of the player's improvement stays an advantage after upgrades.
 const reference=.36*stockTime+.64*Math.min(stockTime*1.04,test.finish||stockTime)
 const entries=[]
 for(const level of levels){
  const target=reference*level.factor-level.delay
  const sorted=pool.slice().sort((a,b)=>Math.abs(a.time-target)-Math.abs(b.time-target))
  for(const item of sorted){
   if(item.car===car||entries.some(entry=>entry.car===item.car))continue
   entries.push(item)
   if(entries.length%3===0)break
  }
 }
 // Near the ends of the field, neighbouring target windows can overlap.
 entries.sort((a,b)=>b.time-a.time)
 return {test,groups:levels.map((_,i)=>entries.slice(i*3,i*3+3))}
}
let gridMatch=null,fromSetup=false
function getEvent(){
 const {level,slot,target,distance:d}=profile
 const custom=target>=0
 const options=custom?[qualify(d).stock[target]]:gridMatch.groups[level]
 const driver=custom?1:level
 const opponent=options[custom?0:slot]
 return {options,opponent,driver,delay:levels[driver].delay,label:className(),d}
}
function updateEvent(key,n){
 if(key==='distance'){profile.distance=courses[n];profile.slot=1}
 if(key==='level'){profile.level=n;profile.target=-1;profile.slot=1}
 if(key==='slot')profile.slot=n
 if(key==='target')profile.target=n
 save()
 if(mode==='garage')garageUI()
 raceMenu(key==='level'||key==='slot'||key==='target')
}
function raceMenu(keep=false){
 if(!ownsCar())return carPrompt()
 if(preview)return notify('Buy the preview or cancel it first.')
 if(setup().failed){notify('Rebuild the engine first.');return}
 const c=current(),d=profile.distance,custom=profile.target>=0
 if(!keep||!gridMatch)gridMatch=matchField(c,setup(),d)
 const {options,opponent,driver,delay}=getEvent()
 const test=gridMatch.test,pay=racePay(d,driver)
 const time=best()?.time
 const pick=(action,labels,selected)=>`<div class="choices">${labels.map((text,i)=>`<button data-a="${action} ${i}" aria-pressed="${selected===i}">${text}</button>`).join('')}</div>`
 const list=options.map((o,i)=>{
  const selected=o===opponent
  return `<button class="entry" data-a="slot ${i}" aria-pressed="${selected}" style="--paint:${o.car.color}">
   <i></i><span><small>${o.car.year} ${o.car.make}</small><b>${o.car.model}</b></span>
   <span class="opower">${o.hp.toLocaleString('en-US')} HP<small>${o.car.drive} · ${o.tune.turbo?'Tuned':'Stock'}</small></span>
   <strong>${(o.time+delay).toFixed(2)} s</strong><span class="choiceMark">${selected?icon('check',16):''}</span>
  </button>`
 }).join('')
 const scroll=modal==='raceMenu'?overlay.querySelector('.dialog').scrollTop:0
 panelUI('raceMenu','Race setup',`<div class="match">
 <div class="row"><small>Distance</small><small>${Math.round(d).toLocaleString('en-US')} m${time?' · Best '+fmt(time)+' s':''}</small></div>
 ${pick('distance',courses.map(distName),courses.indexOf(d))}
 <div class="row"><small>Difficulty</small><small>${custom?'Custom rival':levels[driver].name} · ${delay.toFixed(3)} s reaction</small></div>
 ${pick('level',levels.map(l=>l.name),custom?-1:driver)}
 <div class="row"><small>Choose opponent</small>${btn('anycar','Pick any car '+icon('right',14),'textbtn')}</div>
 <div class="opponents">${list}</div>
 <div class="raceHint">${custom?'Choose a difficulty to return to matched rivals.':'Rival times include their reaction to the green light.'}</div>
 <div class="estimate"><span><small>Your ${c.model} · Auto estimate</small><b class="${test.fault?'bad':''}">${test.fault||fmt(test.finish)+' s'}</b></span>
 <span>${free()?'<small>Mode</small><b>Free Play</b>':`<small>Finish + win bonus</small><b class="mint">${money(pay.base)} + ${money(pay.win)}</b>`}</span></div>
 <div class="row startrow">${btn('close','Back','linebtn')+btn('launch','Start race '+icon('next',21),'hot')}</div>
 </div>`)
 const dialog=overlay.querySelector('.dialog')
 dialog.classList.add('matchDialog')
 dialog.scrollTop=scroll
}
function handleEvent(v,k){
 if(v==='start'){raceMenu();return true}
 if(v==='changeRace'){menu();raceMenu();return true}
 if(modal!=='raceMenu')return false
 if(['level','distance','slot'].includes(v)){updateEvent(v,+k);return true}
 if(v==='anycar'){fromSetup=true;carList(true);return true}
 if(v==='launch'){startRace();return true}
 return false
}
// Precomputed 120 Hz trials in microseconds. Car ID, four stock splits, four tuned splits.
const trialTimes=new Map([
 [100,[8904557,13834503,21919513,35799740,7542159,11711337,18636950,30516424]],
 [0,[8578484,13332484,21144855,34460347,7265223,11294770,17958233,29433594]],
 [1,[9853195,14965529,23323114,37776076,8047202,12354557,19530860,31832849]],
 [2,[9240156,14201733,22360000,36498479,7478401,11662590,18659055,30728362]],
 [3,[9181590,14040860,22009815,35672623,7320751,11413209,18214795,29936757]],
 [4,[9187013,14056698,22040163,35725278,7340630,11442386,18258612,29996213]],
 [5,[9768293,14752564,22884789,36846779,7930996,12124454,19081395,31014363]],
 [6,[9839415,14938180,23292121,37813379,8026714,12322512,19501241,31864510]],
 [7,[8185786,12727611,20224144,32923808,6929651,10794342,17155857,28179724]],
 [8,[9671847,14476727,22315149,35656685,7773482,11816404,18485383,29973908]],
 [9,[9661681,14430964,22210353,35429039,7746054,11759443,18371258,29771391]],
 [10,[8509277,13234776,21020483,34329816,7209502,11218552,17859281,29341091]],
 [11,[8561749,13337023,21236639,34894313,7258518,11309895,18067584,29813149]],
 [12,[9651913,14283446,21849570,34685518,7654845,11550815,17952572,29083471]],
 [13,[9139961,13923905,21761731,35121141,7201505,11229007,17899706,29398347]],
 [14,[9649862,14260982,21781710,34495483,7645112,11523108,17879884,28909616]],
 [15,[8505500,13217082,20960135,34120986,7202126,11197916,17793765,29153302]],
 [16,[9751613,14709066,22799599,36681665,7907769,12079740,18998115,30876360]],
 [17,[9092676,13780523,21467083,34526390,7098899,11049707,17575002,28863225]],
 [18,[9056686,13681934,21247824,34001592,6949833,10841044,17241546,28272174]],
 [19,[8996066,13486230,20833714,33163730,6745408,10522282,16717345,27395227]],
 [20,[8686646,13011554,20068745,31922662,6529141,10173106,16134347,26354211]],
 [21,[8680941,13490974,21344140,34841435,7352150,11429049,18173302,29740948]],
 [22,[8927002,13843721,21884674,35610067,7549796,11727269,18606194,30410438]],
 [23,[8900259,13808295,21824936,35455161,7536836,11686806,18541025,30228219]],
 [24,[9054518,13664847,21183228,33776684,7002139,10883757,17238365,28133508]],
 [25,[8677875,12977767,19991933,31843497,6552839,10199481,16178008,26373301]],
 [28,[8693122,13515222,21404215,34994465,7359440,11447009,18219472,29882176]],
 [29,[8746025,13588027,21505779,35109046,7400812,11506488,18296793,29971335]],
 [30,[8312907,12974851,20598991,33901712,7054350,10990722,17574376,28938303]],
 [31,[8911778,13846037,21938578,35836868,7548403,11721001,18653717,30545776]],
 [32,[8512567,12703722,19507530,31018842,6370868,9900705,15708990,25593218]],
 [33,[8510011,12693761,19479610,30939180,6365145,9888128,15678690,25519241]],
 [34,[8143513,12646580,20026864,32548778,6960583,10823297,17155571,27903023]],
 [35,[8089490,12617709,20036674,32557171,6944638,10820016,17167761,28009493]],
 [36,[8688932,13014741,20088043,32002159,6521824,10167351,16142807,26431903]],
 [37,[9017144,13561436,20995400,33480498,6818347,10640700,16914470,27729193]],
 [38,[8686458,13006383,20060236,31921312,6484909,10119662,16075326,26301029]],
 [39,[7524389,11681331,18481974,30044841,6428975,9981983,15829308,25780958]],
 [40,[8553643,12526815,18946446,29760804,6142883,9464810,14908864,24249394]],
 [41,[7161920,11087731,17501988,28330406,6042339,9394449,14884174,24256073]],
 [42,[7241035,11227813,17721081,28625493,6165310,9570277,15130770,24549013]],
 [43,[7864391,12240114,19415690,31677107,6734024,10484276,16659861,27162978]],
 [44,[7892996,12228652,19307719,31309747,6747314,10458849,16546494,26837884]],
 [45,[7355719,11426659,18063092,29244793,6304853,9782968,15475670,25115927]],
 [46,[7557237,11721422,18500194,29908390,6469343,10026845,15846293,25659126]],
 [47,[7613399,11844845,18785888,30702886,6480788,10099061,16086071,26284385]],
 [48,[7692671,11950420,18935716,30893546,6586961,10230751,16248088,26513368]],
 [49,[8509837,12656170,19375843,30676135,6356914,9854201,15573689,25270793]],
 [50,[7342409,11402162,18035866,29209400,6299870,9778874,15460858,25060953]],
 [51,[8070880,11932373,18199472,28796823,5953120,9211302,14549355,23629236]],
 [52,[8520086,12603782,19218323,30391105,6263988,9693950,15327193,24953004]],
 [53,[8147064,12021670,18282842,28695896,5927708,9153876,14412424,23399852]],
 [54,[8510746,12733223,19564158,31140426,6361416,9875208,15679487,25560846]],
 [55,[8499175,12691673,19464739,30901459,6314953,9800336,15545927,25319795]],
 [56,[7953607,11671105,17651946,27624150,5777552,8883174,13943157,22549746]],
 [57,[8519017,12764112,19625877,31235030,6410481,9945168,15777664,25680074]],
 [58,[8158704,12005556,18221385,28559105,5896478,9097035,14313194,23233581]],
 [59,[8008197,11865857,18098921,28591355,5962045,9214054,14529145,23490572]],
 [60,[8117222,11766867,17608877,27416715,5714525,8741668,13697428,22103675]],
 [61,[8252944,11971650,17960958,27963984,5737740,8805196,13817291,22416210]],
 [62,[7597429,11717445,18489524,29965183,6479122,10008569,15798669,25711584]],
 [63,[7316301,11387898,18079311,29540906,6258094,9737612,15489027,25374432]],
 [64,[7410898,11534461,18304904,29891685,6351013,9875320,15697989,25675321]],
 [65,[7783178,12087779,19157164,31283438,6653008,10335791,16420716,26812446]],
 [69,[8058725,12184284,18914774,30319353,6293972,9777776,15497777,25279232]],
 [70,[7905044,11975724,18612874,29865293,6293131,9751948,15436716,25143369]],
 [71,[6999945,10747826,16872376,27193711,5766841,8968452,14202283,23125101]],
 [72,[7750439,11572442,17820218,28473645,5993866,9238633,14578038,23728995]],
 [74,[7198097,11139664,17577789,28395759,6056733,9393364,14859978,24200580]],
 [75,[8077249,12485404,19744275,31965458,6666897,10416971,16568543,27172643]],
 [77,[8133725,12044468,18362875,28866562,5954698,9212204,14525910,23584932]],
 [78,[8130526,11848062,17819219,27899602,5796043,8898351,13983820,22570623]],
 [79,[7488758,11113888,16998252,26892941,5751027,8818399,13827028,22322959]],
 [80,[7022437,10829284,17049093,27554238,5853280,9111320,14439158,23448892]],
 [81,[7404477,11000295,16804795,26589371,5724122,8763684,13737519,22105745]],
 [82,[8524813,12567108,19097800,30079202,6222368,9612136,15163350,24630364]],
 [83,[8680967,12896154,19750230,31318963,6377010,9913222,15711432,25645824]],
 [84,[7427445,11148413,17200401,27469717,5830593,8991406,14175721,22955396]],
 [85,[7303719,10758528,16366173,25805015,5563690,8484967,13251958,21389531]],
 [86,[7304860,10756927,16359847,25792779,5560158,8478537,13241317,21372836]],
 [89,[7414160,10996708,16799062,26651037,5687898,8708684,13678261,22099036]],
 [90,[6716380,10238221,15990323,25637799,5461865,8464757,13365234,21701317]],
 [92,[7416063,11004896,16819695,26710613,5706734,8738974,13727559,22184055]],
 [93,[7307190,10747205,16322269,25698326,5550072,8456678,13196119,21269942]],
 [95,[6527365,9538348,14339727,22305389,4985997,7512129,11603122,18429227]],
 [96,[7657929,10846610,15468425,22856321,5309091,7635124,11334138,17533202]],
 [97,[7418936,10724494,16037967,25035053,5423512,8186399,12704440,20400459]],
 [99,[7511659,10632338,15457370,23454641,5310453,7805836,11846688,18678242]],
 [101,[8721915,13129946,20336062,32414607,6670757,10390125,16473403,26913749]]
])
