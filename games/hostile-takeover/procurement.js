import {procurement} from './surplus.js'
import {esc,money,num,pct,btn,table,select,empty,nav} from './ui.js'

let locationId=null
export function procurementPage(ctx) {
  const sites=ctx.state.businesses.filter(b=>b.owner===ctx.actor)
  if(!sites.length)return empty('Equipment & bulk goods','Open a location to compare compatible machinery, storage, fixtures and wholesale inventory.',nav('new','Plan opening','primary'))
  const b=sites.find(b=>b.id===locationId)||sites[0]
  const matches=procurement(ctx.state,b)
  const options=sites.map(b=>[b.id,b.name])
  return `<section class="panel stack"><div class="between"><h2>Equipment & bulk goods</h2>
  <form class="row" data-act="supply-location">${select('Destination','business',options,b.id)}<button>Compare lots</button></form></div>
  <p class="small">Only compatible lots that fit this site are shown. Rivals can buy the same lots. New offers arrive on day ${Math.floor((ctx.state.day-1)/7)*7+8}.</p>
  ${matches.length?table(['Lot','Seller','Condition','New / market','Offer',''],matches.map(x=>[
    `<b>${esc(x.label)}</b><div class="muted small">${x.part==='stock'?num(x.quantity)+' units':x.group+' · level '+x.level}</div>`,
    `${esc(x.dealer)}<div class="muted small">${esc(x.source)}</div>`,x.condition+'%',money(x.reference),
    `${money(x.amount)}<div class="small good">Save ${pct(1-x.amount/x.reference)}</div>`,
    btn('review-surplus','Inspect',x.id,'tiny','data-b="'+b.id+'"')
  ])):'<p>No matching lots remain this week.</p>'}</section>`
}
export async function procurementClick(action,el,ctx) {
  if(action==='supply-location'){
    locationId=Number(new FormData(el).get('business'))
    ctx.render()
    return
  }
  const id=el.dataset.id,business=Number(el.dataset.b)
  if(action==='review-surplus'){
    const b=ctx.state.businesses.find(b=>b.id===business&&b.owner===ctx.actor)
    const x=b&&procurement(ctx.state,b).find(x=>x.id===id)
    if(!x)return ctx.toast('Offer no longer available.')
    const details=x.part==='stock'?num(x.quantity)+' units delivered into inventory.':
      'Replaces current '+x.group.toLowerCase()+' with level '+x.level+' at '+x.condition+'% condition. Used equipment can slow throughput. Worn assets cost more to maintain.'
    ctx.modal(x.label,`<div class="stack"><h3>${esc(b.name)}</h3><p>${details}</p>
      <p class="small">${esc(x.dealer)} · ${esc(x.source)} · Available through day ${x.until}</p>
      <div class="between"><span>Replacement value</span><b>${money(x.reference)}</b></div>
      <div class="between"><span>Cash after purchase</span><b>${money(ctx.me.cash-x.amount)}</b></div>
      <div class="row">${btn('buy-surplus','Buy for '+money(x.amount),x.id,'primary',
        `data-b="${b.id}" data-amount="${x.amount}" data-quantity="${x.quantity}" data-product="${x.product}"`)}
      ${btn('dismiss','Cancel')}</div></div>`)
    return
  }
  if(await ctx.send({type:'BUY_SURPLUS',business,offer:id,amount:+el.dataset.amount,quantity:+el.dataset.quantity,product:+el.dataset.product})){
    ctx.close()
    ctx.toast('Purchase delivered to site')
  }
}
