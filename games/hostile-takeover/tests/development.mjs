import { test } from 'node:test'
import assert from 'node:assert/strict'
import {createWorld,advance,act} from '../engine.js'
import {development} from '../development.js'
import {validateImport} from '../save-checks.js'
test('Developer must own every vacant lot and accept the current price',()=>{
 const s=createWorld({seed:453,ai:0,humans:[{name:'Waterside'},{name:'Coal Hill'}],capital:2000000})
 for(let i=0;i<6;i++)act(s,0,{type:'BUY_LOT',lot:i})
 const q=development(s,0,0,2,6)
 const project={type:'DEVELOP',plan:2,lot:0,extent:6,amount:q.amount,district:0}
 const before=JSON.stringify(s)
 assert.throws(()=>act(s,1,project))
 assert.throws(()=>act(s,0,{...project,amount:-50}))
 assert.throws(()=>act(s,0,{...project,extent:12}))
 assert.equal(JSON.stringify(s),before)
 const cash=s.companies[0].cash
 act(s,0,project)
 assert.equal(s.companies[0].cash,cash-q.amount)
 assert.equal(s.lots.filter(l=>l.development==='Industrial campus').length,6)
 assert.throws(()=>act(s,0,project))
 for(let i=0;i<6;i++)act(s,0,{type:'TOGGLE_RENT',lot:i})
 advance(s,30)
 validateImport(s)
 assert(s.companies[0].revenue>0)
})
test('Twenty human companies can coexist without an AI seat',()=>{
 const s=createWorld({size:8,humans:Array.from({length:20},(_,i)=>({name:'Firm '+i}))})
 assert.equal(s.companies.length,20)
 assert.ok(s.companies.every(c=>!c.ai))
 for(const c of s.companies)act(s,c.id,{type:'OPEN',industry:1,lot:s.lots.find(l=>l.built&&l.business===null).id})
 advance(s,40)
 assert(s.companies.every(c=>c.history.length===40))
})
