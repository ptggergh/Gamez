export const clamp = (low, value, high) => Math.max(low, Math.min(value, high))
export const round = Math.round
export const sum = (items, fn) => items.reduce((n,x)=>n+fn(x),0)
export function random(s) {
  s.rng = (Math.imul(1664525,s.rng) + 1013904223) >>> 0
  return s.rng / 4294967296
}
export const range = (s,low,high) => Math.floor(random(s)*(1+high-low)+low)
export const pick = (s,array) => array[range(s,0,array.length-1)]
export function news(s,title,text) {
  s.news.unshift({day:s.day,title,text})
  if (s.news.length>90) s.news.length=90
}
export function pushHistory(history,item,limit=90) {
  history.push(item)
  if (history.length>limit) history.shift()
}
