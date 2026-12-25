const paths = {
 home:'M3 3h7v8H3z M14 3h7v5h-7z M14 12h7v9h-7z M3 15h7v6H3z',
 city:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15m6-12v15',
 building:'M4 21V5l11-3v19M15 9h5v12M2 21h20M8 8h3m-3 4h3m-3 4h3',
 shop:'M4 10v11h16V10M2 10l2-7h16l2 7q-2 4-5 0-2 4-5 0-3 4-5 0-3 4-5 0M9 21v-5h6v5',
 box:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 5l9 5',
 car:'M3 18v-6l2-2 2-6h10l2 6 2 2v6z M5 10h14M5 18v2m14-2v2M6 14h2m8 0h2',
 user:'M4 21v-1a8 6 0 0 1 16 0v1M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 users:'M2 20v-2q0-5 7-5t7 5v2M9 10a3.5 3.5 0 1 0-.01 0M16 4q6 3 0 6M18 14q4 0 4 6',
 factory:'M2 21V10l6 4v-4l6 4 2-11h4l2 18zM6 17h1m4 0h1m4 0h1',
 truck:'M3 17H2V5h12v12H8m6-9h4l4 5v4h-2m-4 0h-2M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 lab:'M8 3h8m-6 0v7l-7 10q0 1 2 1h14q2 0 2-1l-7-10V3M7 15h10',
 bank:'M2 9l10-6 10 6zM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
 chart:'M3 4v16h18M6 15l5-6 4 3 6-7m-5 0h5v5',
 handshake:'M2 8l5-4 5 2 4-2 6 4-2 8-6 5L3 15zM12 6l-4 5 2 1 4-2 6 6M8 18l2-3m2 5 2-3',
 contract:'M5 3h10l5 5v13H5zM14 3v6h6M9 12h7m-7 4h5',
 news:'M5 21h14V3H5z M2 7v11q0 3 3 3M8 7h8M8 11h8m-8 4h5',
 star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',
 trophy:'M7 3h10v6a5 5 0 0 1-10 0zM7 5H3q0 6 5 6m9-6h4q0 6-5 6m-4 3v6m-5 1h10',
 settings:'M3 6h9m4 0h5M3 12h3m4 0h11M3 18h12m4 0h2M12 4h4v4h-4zM6 10h4v4H6zM15 16h4v4h-4z',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',plus:'M4 12h16M12 4v16',minus:'M4 12h16',check:'M4 12l5 5L20 6',close:'M5 5l14 14M19 5 5 19',
 menu:'M3 6h18M3 12h18M3 18h18',pause:'M8 5v14m8-14v14',play:'M6 4v16l13-8z',next:'M4 5v14l11-7zM19 5v14',
 save:'M4 3h13l4 4v14H4zM8 3v6h8V3m0 18v-7H8v7', pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3v.1'
}
export const icon=k=>`<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="${paths[k]||paths.box}"/></svg>`
export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const fmt=new Intl.NumberFormat('en-US',{maximumFractionDigits:0})
export const num=v=>fmt.format(v||0)
export const money=v=>(v<-.49?'−':'')+'$'+num(Math.abs(v||0))
export const pct=v=>+(v*100).toFixed(1)+'%'
export const tone=v=>v>0?'good':v<0?'bad':'muted'
export const delta=v=>`<span class="${tone(v)}">${v>0?'+':''}${money(v)}</span>`
export const btn=(act,label,id='',cls='',attr='')=>`<button data-act="${act}" data-id="${esc(id)}" class="${cls}" ${attr}>${label}</button>`
export const nav=(page,label,cls='')=>btn('go',label,page,cls)
export const options=(arr,current)=>arr.map(v=>{let [id,label]=Array.isArray(v)?v:[v,v];return `<option value="${esc(id)}" ${String(id)===String(current)?'selected':''}>${esc(label)}</option>`}).join('')
export const field=(label,name,value,attrs='')=>`<label>${label}<input name="${name}" value="${esc(value)}" ${attrs}></label>`
export const select=(label,name,arr,value,attrs='')=>`<label>${label}<select name="${name}" ${attrs}>${options(arr,value)}</select></label>`
export const metric=(label,value,sub='')=>`<div class="metric"><div class="label">${label}</div><div class="stat">${value}</div>${sub?`<div class="small muted">${sub}</div>`:''}</div>`
export const meters=(...list)=>`<section class="panel metrics">${list.map(m=>metric(...m)).join('')}</section>`
export const empty=(title,text,actions='')=>`<div class="panel empty stack"><h2>${title}</h2><p>${text}</p><div class="row">${actions}</div></div>`
export const table=(head,rows)=>`<div class="table-wrap"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>${!rows.length?'<div class="empty muted">No matches</div>':''}</div>`
export const mark=(c)=>`<span class="emblem" style="--brand:${/^#[a-f\d]{6}$/i.test(c.color)?c.color:'#62e6b0'}">${esc(c.logo?.slice(0,2))}</span>`
let uid=0
export function chart(values,h=120){
 const v=values.slice(-90),low=Math.min(...v,0),high=Math.max(...v,1)
 if(v.length<2)return `<div class="nochart" style="height:${h}px">Chart available after two trading days</div>`
 const w=500, y=a=>h-6-(a-low)/(high-low)*(h-14), points=v.map((a,i)=>(i*w/(v.length-1)).toFixed(1)+','+y(a).toFixed(1)).join(' '),id='fill'+uid++
 return `<svg role="img" aria-label="${v.length} days, ${num(v[0])} to ${num(v.at(-1))}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" width="100%" height="${h}"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".23"/><stop offset="1" stop-color="currentColor" stop-opacity=".01"/></linearGradient></defs>
 ${[.25,.5,.75].map(r=>`<path d="M0 ${h*r}H500" stroke="var(--line)" stroke-dasharray="4 5"/>`).join('')}<path d="M0 ${y(0)}H500" stroke="var(--line)"/>
 <g color="${v.at(-1)>=v[0]?'var(--accent)':'var(--red)'}"><polygon points="0,${h} ${points} 500,${h}" fill="url(#${id})"/><polyline points="${points}" stroke="currentColor" stroke-width="2.2" vector-effect="non-scaling-stroke" fill="none"/></g></svg>`
}

