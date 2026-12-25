// Model specifications are regenerated from their ID. Saves only need to store individual wear.
export const classes = [
  // Class         New     Depreciation   Buyers    Parts    Shape
  ['Economy',      9200,    .106,           1.17,     .74,     'compact'],
  ['Sedan',        17500,   .114,           1.06,     .91,     'saloon'],
  ['Sport',        33400,   .082,            .92,    1.30,     'coupe'],
  ['Luxury',       56100,   .123,            .87,    1.46,     'saloon'],
  ['SUV',          23800,   .099,           1.08,    1.02,     'wagon'],
  ['Pickup',       22300,   .078,           1.12,     .93,     'truck'],
  ['Classic',      31600,   .018,            .91,    1.55,     'saloon'],
  ['Exotic',      121000,   .073,            .76,    2.01,     'coupe'],
  ['Commercial',   26600,   .080,           1.05,     .94,     'van'],
  ['Electric',     35500,   .129,            .99,    1.05,     'compact']
]
const makes = ['Varlan','Northline','Cero','Lumis','Kenro','Vair','Tern','Rova']
const models = ['Pico','Ascent','Ion','Merit','Delta','Ridge','Solstice','Quasar','Relay','Pulse']
const trims = ['S','LX','XR','RS']
export const bound = (n, low, high) => Math.max(low, Math.min(high,n))

// Stable per-VIN variations, independent of the engine PRNG and frame rate.
export function noise(...parts) {
  const key = parts.join('/')
  let h = 2166136261
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i),16777619)
  h = Math.imul(h ^ h >>> 16, 0x7feb352d)
  h = Math.imul(h ^ h >>> 15, 0x846ca68b)
  return ((h ^ h >>> 16) >>> 0) / 4294967296
}

export const modelsById = Array.from({length:320}, (_, i) => {
  const kind = Math.floor(i / 32), trim = i % 4, make = Math.floor(i / 4) % 8
  const [,msrp,,popularity] = classes[kind]
  return {
    kind, name:makes[make] + ' ' + models[kind] + ' ' + trims[trim],
    msrp: Math.round(msrp * (.84 + noise('make',make) * .28 + trim * .115)),
    reliability: Math.round(66 + noise('reliability',i) * 32),
    demand: (.9 + noise('preference',i) * .2) * popularity,
    rare: noise('rare',i) > .88 || kind === 7
  }
})

export function makeLot(seed,id,day) {
  const pick = tag => noise(seed,id,tag)
  // Reserve the first two slots in every batch for starter cars.
  const low = id % 12 < 2, auction = id % 3 === 2
  const model = Math.floor(pick('model') * (low ? 32 : 320))
  const spec = modelsById[model]
  const years = spec.kind === 6 ? 26 + pick('year') * 19 :
    low ? 9 + pick('year') * 8 : pick('year') * 15
  const miles = Math.round(years * (spec.kind === 6 ? 2400 : 8200) * (.6 + pick('odo')))
  const condition = Math.round(bound(95 - years * (spec.kind === 6 ? .32 : 1.6)
    - pick('wear') * 42 + spec.reliability / 12, 25, 98))
  return {
    id, model, age:Math.round(years * 360), miles, condition,
    ends: day + 3 + Math.floor(pick('days') * (auction ? 4 : 7)),
    auction, bidder:null, bid:0
  }
}

export function appraisal(car, index) {
  const spec = car.design || modelsById[car.model]
  const [category,,depreciation, ,parts] = classes[spec.kind]
  const demand = bound(spec.demand * index[spec.kind],.42,1.58)
  const vintage = (1 - depreciation) ** (car.age / 360)
  const wholesale = spec.msrp * (.06 + .94 * vintage)
    * (1 - .00000155 * Math.min(car.miles,340000))
    * (.78 + spec.reliability * .0026) * (spec.rare ? 1.15 : 1) * (.55 + demand * .45)
  const value = Math.max(120,Math.round(wholesale * (.18 + .82 * (car.condition / 100) ** 1.45)))
  const restore = Math.ceil((100-car.condition) * (4 + spec.msrp * parts * .0033))
  return {...spec, category, depreciation, demand, value, restore}
}
