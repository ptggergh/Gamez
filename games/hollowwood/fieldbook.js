'use strict';
HW.makeMap=function(){
  const $=id=>document.getElementById(id),map=$('chart'),g=map.getContext('2d'),pages=$('pages');
  const {sites,posts,roads,regions,height}=HW;
  const base=document.createElement('canvas');
  base.width=base.height=920;
  const c=base.getContext('2d'),P=x=>460+x*.88;
  let ready=false,selected=8,ctx;
  function terrain(){
    c.fillStyle='#101f25';c.fillRect(0,0,920,920);
    // Contours are sampled from the same elevation field as the walking surface.
    const row=new Int16Array(321);
    for(let j=0;j<=320;j++){
      let last;
      for(let i=0;i<=320;i++){
        const x=i*3-480,z=j*3-480,y=height(x,z),q=Math.floor(y/4);
        const line=(i>0&&q!==last)||(j>0&&q!==row[i]);
        c.fillStyle=line?'#405451':'hsl('+(188-y*.44)+' 26% '+Math.round(15+y*.19)+'%)';
        c.fillRect(P(x),P(z),2.75,2.75);row[i]=last=q;
      }
    }
    c.fillStyle='#1c505a';c.beginPath();c.arc(P(303),P(-273),24,0,7);c.fill();
    c.lineWidth=1;c.strokeStyle='#abc2b46b';c.setLineDash([5,6]);
    for(let i=-480;i<=480;i+=320){
      c.beginPath();c.moveTo(P(i),P(-480));c.lineTo(P(i),P(480));c.moveTo(P(-480),P(i));c.lineTo(P(480),P(i));c.stroke();
    }
    c.setLineDash([]);c.strokeStyle='#ccb58b9e';c.lineWidth=2.2;
    for(const [a,b] of roads){
      c.beginPath();c.moveTo(P(a.x),P(a.z));c.lineTo(P(b.x),P(b.z));c.stroke();
    }
    c.font='20px Mono,monospace';c.textAlign='center';c.fillStyle='#d3dacc';
    regions.forEach((name,i)=>c.fillText(name.toUpperCase(),P(i%3*320-320),P(Math.floor(i/3)*320-435)));
    c.font='16px Mono,monospace';c.textAlign='left';c.fillStyle='#acc4c7';
    c.fillText('HOLLOWWOOD   /   SURVEY  1996',38,25);
    c.fillText('N  ↑',839,25);
    c.fillText('◆  SIGNAL        ■  EQUIPMENT        +  TAG',38,905);
    c.fillRect(793,895,88,2);c.fillText('100 m',727,902);
    ready=true;
  }
  const byId=id=>id>=20?posts[id-20]:sites[id];
  function plot(){
    if(!ready)terrain();
    const {state,pos,yaw,goal}=ctx;
    g.drawImage(base,0,0);
    for(const s of [...sites,...posts]){
      const tag=s.id>=20,cache=s.id>=3&&s.id<=5,done=tag?state.tags.includes(s.id):state.done.includes(s.id);
      const x=P(s.x),z=P(s.z);
      g.save();g.translate(x,z);
      if(s.id===selected||goal===s.id){
        g.beginPath();g.arc(0,0,23,0,Math.PI*2);g.strokeStyle=s.id===selected?'#fff5cd':'#67e2db';g.lineWidth=2;g.stroke();
      }
      g.fillStyle=done?'#83b6a7':tag?'#f8c87c':cache?'#efae72':'#91f8e9';
      g.shadowColor='#010409';g.shadowBlur=5;
      if(tag){g.fillRect(-7,-1.6,14,3.2);g.fillRect(-1.6,-7,3.2,14)}
      else{
        g.save();if(!cache)g.rotate(Math.PI/4);g.fillRect(-10,-10,20,20);g.restore();
        g.fillStyle='#102025';g.font='bold 16px monospace';g.textAlign='center';g.shadowBlur=0;
        g.fillText(done?'✓':s.id+1,0,6);
        g.fillStyle='#fff5de';g.font='bold 19px sans-serif';g.shadowBlur=6;
        g.strokeStyle='#112024';g.lineWidth=4;
        g.strokeText(s.name,0,43);g.fillText(s.name,0,43);
      }
      g.restore();
    }
    g.save();g.translate(P(pos.x),P(pos.z));g.rotate(-yaw);
    g.fillStyle='#fff';g.strokeStyle='#121f2a';g.lineWidth=3;
    g.beginPath();g.moveTo(0,-19);g.lineTo(11,12);g.lineTo(0,7);g.lineTo(-11,12);g.closePath();g.stroke();g.fill();g.restore();
  }
  function btn(label,fn,host,style=''){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;b.className=style;host.append(b);return b;
  }
  function refresh(log=false){
    const {state,goal,track,travel,objective}=ctx;
    $('tabLog').classList.toggle('current',log);$('tabMap').classList.toggle('current',!log);
    plot();
    pages.replaceChildren();
    if(log){
      pages.innerHTML='<h2>Field recordings</h2><p>Newest first &nbsp; / &nbsp; '+state.log.length+' entries</p>';
      for(const e of [...state.log].reverse()){
        const t=document.createElement('div');t.className='eyebrow';t.textContent=e.title;
        const copy=document.createElement('p');copy.className='entry';copy.textContent=e.copy;pages.append(t,copy);
      }
    }else{
      const s=byId(selected),unlocked=state.visited.includes(selected),tag=selected>=20;
      const done=tag?state.tags.includes(selected):state.done.includes(selected);
      pages.innerHTML='<h2>'+s.name+'</h2><p>'+regions[HW.zone(s.x,s.z)]+' &nbsp; / &nbsp; '+Math.round(Math.hypot(s.x-ctx.pos.x,s.z-ctx.pos.z))+' m<br>'+
        (done?'Recovered':tag?'Collect six tags for unlimited sprint':s.hint)+'</p><div class="routeActions"></div>';
      const actions=pages.querySelector('.routeActions');
      if(ctx.inside)actions.textContent='Tracking and fast travel are available outside.';
      else btn(ctx.pin===selected?'Unpin':'Track',()=>track(ctx.pin===selected?null:selected),actions);
      if(unlocked&&!tag&&!ctx.inside)btn('Fast travel',()=>travel(s),actions);
      const info=document.createElement('p');info.textContent=objective+' · '+state.tags.length+'/16 tags · '+[3,4,5].filter(i=>state.done.includes(i)).length+'/3 caches';pages.append(info);
      for(const s of sites){
        const b=btn((s.id+1)+'  '+s.name,()=>{selected=s.id;refresh()},pages,'route'+(s.id===selected?' activeRoute':''));
        const caption=document.createElement('span');
        caption.textContent=state.done.includes(s.id)?'✓':goal===s.id?'TRACKING':state.visited.includes(s.id)?'TRAVEL':s.id>=3&&s.id<=5?'CACHE':'';
        b.append(caption);
      }
      const help=document.createElement('p');help.textContent='Select any marker. Visit a landmark to unlock fast travel. Gold crosses mark survey tags.';pages.append(help);
    }
    pages.scrollTop=0;
  }
  map.onclick=e=>{
    const r=map.getBoundingClientRect(),x=(e.clientX-r.left)*920/r.width,y=(e.clientY-r.top)*920/r.height;
    let best=47;
    for(const s of [...sites,...posts]){
      const d=Math.hypot(P(s.x)-x,P(s.z)-y);
      if(d<best){best=d;selected=s.id}
    }
    refresh();
  };
  $('tabMap').onclick=()=>refresh();
  $('tabLog').onclick=()=>refresh(true);
  return data=>{ctx=data;selected=data.pin??data.goal??8;refresh(data.log);$('book').showModal()};
};
