'use strict';
(async () => {
  const $ = (id) => document.getElementById(id),
    panel = $('panel'),
    hud = $('hud'),
    play = $('play'),
    quality = $('quality');
  const touch = matchMedia('(pointer:coarse)').matches;
  $('help').onclick = () => $('instructions').showModal();
  const clamp = (v, l, h) => Math.min(h, Math.max(l, v)),
    { sin, cos, hypot, PI } = Math;
  const { V, camera } = HW;
  const render = await HW.makeRenderer(),
    world = HW.buildForest(),
    { height } = HW;
  const { radios, pose, monster, watcher, doubles } = HW.makeActors(world),
    sound = HW.makeAudio();
  const canvas = render.canvas,
    keys = new Set(),
    pos = new V(0, height(0, 0), 0);
  const ahead = new V(),
    right = new V(),
    origin = new V(),
    dir = new V(),
    pivot = new V(),
    offset = new V();
  let active = false,
    ended = false,
    started = false,
    first = false,
    lightOn = true,
    soundOn = true;
  let yaw = 0,
    pitch = 0.015,
    clock = 0,
    time = 0,
    stamina = 100,
    exhausted = false,
    duck = 0,
    gait = 0,
    walk = 0;
  let threat=0, watchAt=6, hideAt=0, tipUntil=0;
  let drag = null,
    stickID = null,
    stickX = 0,
    stickZ = 0,
    runID = null,
    touchDuck = false;
  let scale = 0.94,
    average = 0,
    frames = 0,
    last = 0,
    menuAngle = 0.175;
  let range=Infinity, pan=0;
  try {
    soundOn = localStorage.getItem('hw.sound') !== 'off';
    const saved = localStorage.getItem('hw.quality');
    if (['auto', 'low', 'medium', 'high'].includes(saved)) quality.value = saved;
  } catch {}
  function prefs() {
    $('sound').textContent = soundOn ? 'Sound on' : 'Sound off';
    scale = { auto: touch ? 0.74 : 0.94, low: 0.5, medium: 0.75, high: 1.3 }[quality.value];
    render.size(scale);
    average = frames = 0;
    try {
      localStorage.setItem('hw.quality', quality.value);
      localStorage.setItem('hw.sound', soundOn ? 'on' : 'off');
    } catch {}
  }
  prefs();
  $('sound').onclick = () => {
    soundOn = !soundOn;
    prefs();
  };
  quality.onchange = prefs;
  window.addEventListener('resize', () => render.size(scale));
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    pause();
    play.disabled = true;
    $('notice').textContent = 'Graphics paused. Waiting for WebGL to recover…';
  });
  canvas.addEventListener('webglcontextrestored', () => {
    play.disabled = false;
    $('notice').textContent = '';
  });
  const bars = Array.from({ length: 9 }, (_, i) => {
    const b = document.createElement('b');
    b.style.height = 4 + i * 1.6 + 'px';
    $('ticks').append(b);
    return b;
  });
  function notify(message, seconds = 1.85) {
    $('event').textContent = message;
    $('event').style.opacity = 1;
    tipUntil = clock + seconds;
  }
  function toggleLight() {
    lightOn = !lightOn;
    sound.click();
    notify(lightOn ? 'Light on' : 'Light off', 1.1);
    $('light').setAttribute('aria-pressed', lightOn);
  }
  function toggleCamera() {
    if (state.room) return;
    first = !first;
    notify(first ? 'First person' : 'Over the shoulder', 1.2);
  }
  function release() {
    keys.clear();
    drag = stickID = runID = null;
    stickX = stickZ = 0;
    touchDuck = false;
    $('duck').setAttribute('aria-pressed', 'false');
    $('stick').firstChild.style.transform = '';
    if (document.pointerLockElement === canvas) document.exitPointerLock();
  }
  const {sites,posts,zone,regions}=HW;
  const showMap=HW.makeMap();
  const saveKey='hw.secondVoice.v1';
  const opening={title:'Missed call · 02:13 AM',copy:'“Alex? It’s June. The porch light is on. Follow the tower. Please hurry.”\n\nBehind her voice is a second one. Yours.'};
  const tapes=[
    ['Bell Hollow · 1996','“Remember our knock? High, low, middle. You did it against the pipe. They said it was the metal cooling. I hit it back with a wrench. You answered.”'],
    ['Blackwater · 1996','“The flood reached the quarry at 2:13. I kept the pumps running for six days. On the seventh I heard your voice from the lake. You were counting my footsteps.”'],
    ['Camp Alder · 1996','“They took your clothes out of the tent. I kept the jacket. Every October I find it on the porch, soaked through. Alex, why do you always come back the same age?”'],
    ['Cache I · Trail boots','Your sprint lasts longer. A hand-written label is sewn inside the tongue.\n\n“Alex, pair 41. Always starts at the trailhead. Always thinks I’m the one who’s missing.”'],
    ['Cache II · Long-life cell','Your flashlight burns brighter. Use the depot radio again to run the Night Mail trail. Someone scratched a warning into the battery.\n\n“The forest can only repeat what it hears. Leave it a recording of silence.”'],
    ['Cache III · Field compass','The compass warns you earlier when the woods go quiet. Under the glass is a tiny picture of an old woman in your sister’s jacket.\n\nOn the back, in June’s writing, “I grew up. You can too.”']
  ];
  const endings=[
    ['Redial','The phone rings in the ranger station. You pick up. From the trail, a familiar voice asks where you are. This time you know exactly what to say.'],
    ['Dead air','The rain stops. June closes the file on the brother she lost in the flood. For the first time in thirty years there is only one set of footprints on the porch.'],
    ['Morning shift','At sunrise June finds two mugs on the porch. She asks what you want for breakfast. For the first time in your life you answer a question nobody has asked before.']
  ];
  function blank(){
    return {done:[],visited:[],tags:[],log:[opening],room:'',mine:0,anchor:8,clock:0,x:0,z:0,yaw:0,light:true,first:false,seen:[]};
  }
  // Keep the original key so saves made before this patch still load.
  const backupKey=saveKey+'.backup';
  let state=blank(),hasSave=false,loaded=false,lastWritten=null,damaged=false;
  const finite=(value, fallback)=>Number.isFinite(value)?value:fallback;
  function readSave(raw){
    if(!raw)return null;
    try{
      const data=JSON.parse(raw);
      if(!data||!['','cabin','mine'].includes(data.room)||!Number.isFinite(data.x)||!Number.isFinite(data.z))return null;
      const bounds=data.room==='mine'?[1444,1456,-60,4]:data.room==='cabin'?[1195,1205,-6,6]:[-481,481,-481,481];
      if(data.x<bounds[0]||data.x>bounds[1]||data.z<bounds[2]||data.z>bounds[3])return null;
      if(!['tags','log','visited','done','seen'].every(k=>Array.isArray(data[k])))return null;
      if(!data.log.every(e=>typeof e?.title==='string'&&typeof e.copy==='string'))return null;
      if(![0,1,2].includes(data.mine)||!Number.isInteger(data.anchor)||!sites[data.anchor])return null;
      if(!Number.isFinite(data.clock)||data.clock<0||!Number.isFinite(data.yaw))return null;
      if(!Number.isFinite(data.best))delete data.best;
      return data;
    }catch{return null}
  }
  function saveStatus(message,failed=false){
    $('saveInfo').textContent=message;
    $('saveInfo').classList.toggle('error',failed);
    $('saveWarning').textContent=failed?message:'';
  }
  function showCheckpoint(prefix){
    const place=state.room==='mine'?'Level zero':state.room==='cabin'?'Dispatch':regions[zone(state.x,state.z)];
    const stamp=state.savedAt ? ' · '+new Date(state.savedAt).toLocaleString([],{
      month:'short',day:'numeric',hour:'numeric',minute:'2-digit'
    }):'';
    saveStatus(prefix+' · '+place+stamp);
  }
  const noStorage='Can’t save here. Allow site storage to keep progress.';
  try{
    lastWritten=localStorage.getItem(saveKey);
    const current=readSave(lastWritten);
    const backup=localStorage.getItem(backupKey);
    const restored=current||readSave(backup);
    if(restored){
      state=restored;hasSave=true;
      showCheckpoint(current?'Saved on this device':'Recovered backup');
    }else if(lastWritten||backup){
      damaged=true;
      saveStatus('Save unreadable. Starting over will replace it.',true);
    }
  }catch{saveStatus(noStorage,true)}
  const done=i=>state.done.includes(i);
  const count=(a,b)=>state.done.filter(i=>i>=a&&i<=b).length;
  const mark=i=>{if(!done(i))state.done.push(i)};
  let pin=null,focus=null,goal=null,signal=null,roomTask='',challenge=null,grid=null,film=null,relay=null;
  const relayRoute=[posts[5],posts[0],posts[14],sites[3]];
  let currentRegion=-1,zoneUntil=0,nextSave=0,warning=0,quiet=0,hushAt=85,stopped=0,echoAt=7;
  let hauntOrigin=0,watchSide=1,watchStart=0,silhouette=null,walked=0;
  const targetLight=new V();
  function save(){
    if(!loaded||film||ended)return;
    nextSave=clock+5;
    Object.assign(state,{
      x:pos.x,z:pos.z,yaw,pitch,light:lightOn,first,clock,stamina,exhausted,pin,
      grid,relay,recording:!!challenge,savedAt:Date.now(),
    });
    try{
      // A suspended tab must not roll another tab's newer checkpoint back.
      if(localStorage.getItem(saveKey)!==lastWritten){
        saveStatus('Save changed in another tab. Reload to continue it.',true);
        return;
      }
      const raw=JSON.stringify(state);
      localStorage.setItem(saveKey,raw);
      lastWritten=raw;
      hasSave=true;
      // The main checkpoint is already durable even if the backup exceeds quota.
      try{localStorage.setItem(backupKey,raw)}catch{}
      showCheckpoint('Autosaved');
    }catch{saveStatus(noStorage,true)}
    $('fresh').hidden=false;
  }
  function restoreCheckpoint(data){
    pitch=clamp(finite(data.pitch,pitch),-1.27,1.21);
    stamina=clamp(finite(data.stamina,100),0,100);
    exhausted=!!data.exhausted;
    if(state.room)return;
    if([...sites,...posts].some(s=>s.id===data.pin))pin=data.pin;
    // Countdown values use the game clock. Time spent outside the game is free.
    if([1,2].includes(data.grid?.stage)&&!done(6)&&Number.isFinite(data.grid.until)
        &&data.grid.until>clock&&data.grid.until<=clock+22)grid=data.grid;
    else if([0,1,2,3].includes(data.relay?.stage)&&Number.isFinite(data.relay.start)
        &&data.relay.start<=clock&&clock-data.relay.start<110)relay=data.relay;
    else if(data.recording&&!done(2)&&distance(sites[2])<=4.3)challenge={held:0};
  }
  function sync(){
    HW.liftGates(state.mine);
    for(let i=0;i<radios.length;i++)radios[i].group.visible=!done(i);
    for(const p of posts)p.gem.visible=!state.tags.includes(p.id);
    $('light').setAttribute('aria-pressed',lightOn);
    $('cam').hidden=!!state.room;
    $('mapBtn').textContent=state.room?'Log':'Map';
    $('hint').textContent=state.room?'J  Tapes   ·   E  Use   ·   F  Light   ·   Esc  Pause':'M  Map   ·   F  Light   ·   E  Use   ·   C  View   ·   Esc  Pause';
  }
  function hideWatcher(){
    if(silhouette)silhouette.visible=false;
    silhouette=null;monster.visible=watcher.visible=false;
  }
  function fade(){
    $('blink').animate([{opacity:1},{opacity:0}],{duration:850,easing:'ease-out'});
  }
  function teleport(x,z,room='',angle=0,checkpoint=null){
    state.room=room;
    pos.set(x,height(x,z),z);
    yaw=angle;pitch=room?-.045:.015;
    stamina=100;exhausted=false;
    duck=walk=warning=threat=quiet=0;
    relay=grid=challenge=pin=null;
    if(checkpoint)restoreCheckpoint(checkpoint);
    hideWatcher();currentRegion=-1;watchAt=clock+6;hushAt=clock+65;echoAt=clock+5;
    $('danger').textContent='';$('zone').style.opacity=0;$('event').style.opacity=0;
    world.stream(pos,scale<.56?.72:1,true);
    sync();scan();save();fade();
  }
  function arrive(s){
    state.anchor=s.id;
    teleport(s.x,s.z+(s.id===8?1:3));
    sound.click();
  }
  function pause(){
    if(!active)return;
    stopPlay();
    save();
    panel.hidden=false;
    play.textContent='Resume';
    document.querySelector('.radioTag').textContent='PAUSED   /   '+$('clock').textContent;
    $('story').textContent=film?'The last transmission is still playing.':objective()+'  ·  '+$('task').textContent;
    $('fresh').hidden=!!film;
  }
  function stopPlay(){
    active=false;release();sound.set(false);hud.hidden=true;$('cinema').hidden=true;
  }
  function resume(){
    if(active)return;
    panel.hidden=true;hud.hidden=!!film;$('cinema').hidden=!film;
    active=true;started=true;last=performance.now();sound.set(soundOn);
    if(!touch)lock();
  }
  function record(title,copy){
    if(!state.log.some(e=>e.title===title))state.log.push({title,copy});
    save();
  }
  // One input owner at a time. Closing an overlay restores the previous camera.
  function openTape(source,title,copy,options,escape=resume){
    stopPlay();
    $('source').textContent=source;$('title').textContent=title;$('copy').textContent=copy;
    $('deck')?.remove();$('dial')?.remove();
    const choices=$('choices'),tape=$('tape');
    choices.replaceChildren();
    for(const [label,action] of options){
      const b=document.createElement('button');
      b.textContent=label;
      b.onclick=()=>{tape.close();action()};
      choices.append(b);
    }
    tape.oncancel=e=>{e.preventDefault();tape.close();escape()};
    tape.showModal();
  }
  function transmission(title,copy,next=resume,label='Continue'){
    record(title,copy);
    openTape('FIELD RECORDER   /   '+String(state.log.length).padStart(2,'0'),title,copy,[[label,next]],next);
  }
  function openBook(log){
    if(!active||film)return;
    if(relay){
      openTape('NORTH CUT   /   NIGHT MAIL','Leave the run?','Your best finish time and equipment will stay with you.',[
        ['Keep running',resume],['End run',()=>{relay=null;scan();save();resume()}]]);
      return;
    }
    if(warning||challenge||grid){notify('Finish the encounter first');return}
    stopPlay();save();
    const close=()=>{$('book').close();resume()};
    $('closeBook').onclick=close;
    $('book').oncancel=e=>{e.preventDefault();close()};
    showMap({state,inside:!!state.room,pos:state.room?sites[state.room==='mine'?7:8]:pos,yaw,goal:state.room?(state.room==='mine'?7:8):goal?.id,pin,log:log||!!state.room,
      objective:objective(),track:id=>{if(!state.room){pin=id;scan();save()}close()},
      travel:s=>{if(!state.room)arrive(s);close()}});
  }
  function setupRun(){
    loaded=false;ended=false;
    clock=state.clock;time=clock;first=state.first;lightOn=state.light;
    gait=walked=tipUntil=0;film=null;
    for(const d of doubles)d.visible=false;
    sound.reset();teleport(state.x,state.z,state.room,state.yaw,state);
    loaded=true;
    save();
    document.querySelector('h1').textContent='Hollowwood';
    resume();
    if(!clock){notify('JUNE   /   “Alex? The porch light is on. Follow the tower.”',6);sound.echo(0,2)}
  }
  function startOver(){
    damaged=false;state=blank();loaded=false;setupRun();
  }
  $('fresh').onclick=()=>{
    openTape('NEW RECORDING','Start over?','This replaces your saved journey in this browser.',[
      ['Keep save',()=>{}],['New story',startOver]],()=>{});
  };
  play.onclick=()=>{
    if(damaged){$('fresh').click();return}
    if(ended){state.room='mine';state.mine=2;state.x=1450;state.z=-52;state.yaw=0;setupRun()}
    else if(loaded)resume();
    else setupRun();
  };
  let mouseReadyAt = 0;
  function lock() {
    if (!canvas.requestPointerLock || document.pointerLockElement) return;
    mouseReadyAt = Infinity;
    try {
      canvas.requestPointerLock()?.catch(() => {});
    } catch {}
  }
  document.addEventListener('pointerlockchange', () => {
    if (!document.pointerLockElement) {
      if(active)pause();
    }
    else if (!active) document.exitPointerLock();
    else mouseReadyAt = performance.now() + 75;
  });
  document.addEventListener('pointerlockerror', () => {
    if (active) notify('Drag to look around');
  });
  window.addEventListener('blur', pause);
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if(active)pause(); else save(); }
  });
  function look(dx, dy, sens) {
    yaw -= dx * sens;
    pitch = clamp(pitch - dy * sens, -1.27, 1.21);
  }
  document.addEventListener('mousemove', (e) => {
    // A browser may send its cursor recentering as a large movement on lock.
    if (!active || film || document.pointerLockElement !== canvas || performance.now() < mouseReadyAt) return;
    if (
      Math.abs(e.movementX) > Math.max(250, innerWidth * 0.65) ||
      Math.abs(e.movementY) > Math.max(200, innerHeight * 0.6)
    )
      return;
    look(e.movementX, e.movementY, 0.00224);
  });
  canvas.addEventListener('pointerdown', (e) => {
    if (!active || document.pointerLockElement) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!active || e.pointerId !== drag?.id || document.pointerLockElement) return;
    look(e.clientX - drag.x, e.clientY - drag.y, e.pointerType === 'touch' ? 0.005 : 0.003);
    drag.x = e.clientX;
    drag.y = e.clientY;
  });
  canvas.onlostpointercapture = () => {
    drag = null;
  };
  const stick = $('stick');
  function moveStick(e) {
    if (stickID !== e.pointerId) return;
    const rect = stick.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2,
      z = e.clientY - rect.top - rect.height / 2;
    const m = Math.max(37, hypot(x, z));
    stickX = x / m;
    stickZ = z / m;
    stick.firstChild.style.transform = 'translate(' + stickX * 33 + 'px,' + stickZ * 33 + 'px)';
  }
  stick.onpointerdown = (e) => {
    stickID = e.pointerId;
    stick.setPointerCapture(stickID);
    moveStick(e);
  };
  stick.onpointermove = moveStick;
  stick.onlostpointercapture = (e) => {
    if (e.pointerId === stickID) {
      stickX = stickZ = 0;
      stickID = null;
      stick.firstChild.style.transform = '';
    }
  };
  $('run').onpointerdown = (e) => {
    runID = e.pointerId;
    e.currentTarget.setPointerCapture(runID);
  };
  $('run').onlostpointercapture = () => {
    runID = null;
  };
  // Browsers can suppress synthesized clicks during a multi-touch gesture.
  // Handle each finger independently so the player can act while walking.
  function touchAction(id, action) {
    const button = $(id);
    button.onpointerup = (e) => {
      if (active && !film && e.button === 0) action();
    };
    button.onclick = (e) => {
      if (active && e.detail === 0) action();
    };
  }
  touchAction('duck', () => {
    touchDuck = !touchDuck;
    $('duck').setAttribute('aria-pressed', touchDuck);
  });
  touchAction('pause', pause);
  touchAction('light', toggleLight);
  touchAction('mapBtn',()=>openBook(false));
  touchAction('take', interact);
  touchAction('cam', toggleCamera);
  $('light').setAttribute('aria-pressed', 'true');
  window.addEventListener('keydown', (e) => {
    if($('book').open && !e.repeat && ['KeyJ','KeyM'].includes(e.code)){$('closeBook').click();return}
    if (!active || e.target.matches?.('input,textarea,select')) return;
    if (e.code === 'Escape') {
      pause();
      return;
    }
    if (film) return;
    if (!e.repeat && (e.code==='KeyM'||e.code==='KeyJ')){openBook(e.code==='KeyJ');return}
    if (/^(Key[WASDFECX]|Arrow|Control|Shift)/.test(e.code)) e.preventDefault();
    keys.add(e.code);
    if (e.repeat) return;
    if (e.code === 'KeyF') toggleLight();
    if (e.code === 'KeyC') toggleCamera();
    if (e.code === 'KeyE') interact();
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  function distance(p){return hypot(p.x-pos.x,p.z-pos.z)}
  function objective(){
    if(state.room==='cabin')return done(8)?'Return to the porch':'Play the dispatch tape';
    if(state.room==='mine')return ['Restore the breaker','Cross the listening gate','Play the master tape'][state.mine];
    if(relay)return 'Night mail   ·   '+relay.stage+' / 4';
    if(!done(8))return 'Reach the ranger station';
    if(count(0,2)<3)return 'Trace June’s call   ·   '+count(0,2)+' / 3';
    if(!done(6))return 'Power the quarry lift';
    return 'Descend into Silt Quarry';
  }
  function target(){
    const point=(x,z,name,id=-1)=>({x,z,name,id});
    if(state.room==='cabin')return done(8)?point(1200,5,'Exit door'):point(1200,-3.1,'Tape deck');
    if(state.room==='mine')return state.mine===0?point(1449.5,-19,'Breaker'):state.mine===1?
      point(1450,-40,'Light sensor'):point(1450,-54.5,'Master tape');
    if(relay)return relayRoute[relay.stage];
    if(grid)return grid.stage===1?point(300,-21,'North relay'):point(316,18,'South relay');
    if(challenge)return sites[2];
    if(pin!==null)return pin>=20?posts[pin-20]:sites[pin];
    if(!done(8))return sites[8];
    if(count(0,2)<3){
      const list=sites.slice(0,3).filter(s=>!done(s.id)).sort((a,b)=>distance(a)-distance(b));
      if(list.includes(goal)&&distance(goal)<distance(list[0])+20)return goal;
      return list[0];
    }
    return sites[done(6)?7:6];
  }
  function scan(){
    goal=target();
    range=distance(goal);
    const dx=goal.x-pos.x,dz=goal.z-pos.z;
    const angle=Math.atan2(dx*cos(yaw)-dz*sin(yaw),-dx*sin(yaw)-dz*cos(yaw));
    pan=sin(angle);
    const arrow=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(4*angle/PI)+8)%8];
    $('range').textContent=arrow+'  '+Math.round(range)+' m   '+goal.name;
    const strength=Math.max(1,9-Math.floor(Math.sqrt(range)*.67));
    bars.forEach((b,i)=>b.style.opacity=i<strength?.71+.29*cos(clock*(2+strength)):.21);
    $('objective').textContent=objective();
    let label='';
    focus=null;
    if(state.room){
      roomTask=goal.name;
      if(range<2.9){focus=goal;label=goal.name}
      if(state.room==='mine'&&pos.z>1){focus={id:-2};label='Return to surface'}
      if(state.room==='cabin'&&pos.z>4){focus={id:-3};label='Exit to porch'}
      if(state.room==='mine'&&state.mine===1)roomTask='Cross in darkness · F to switch light off';
      if(state.room==='mine'&&state.mine===0)roomTask='Follow the rails · the breaker is on the left';
    }else if(relay){
      roomTask=Math.ceil(relay.start+110-clock)+' s left  ·  Run through each signal';
    }else if(grid){
      roomTask=goal.name+' · '+Math.ceil(grid.until-clock)+' s';
      if(range<3.3){focus=goal;label='Throw relay'}
    }else if(challenge){
      roomTask='Remain within 4 m of the recorder';
    }else{
      roomTask=pin!==null?'Pinned · '+goal.name:goal.hint;
      for(const s of sites){
        if(distance(s)<10&&!state.visited.includes(s.id)){
          state.visited.push(s.id);state.anchor=s.id;save();
          notify('Fast travel unlocked  ·  '+s.name,2);
        }
        if(distance(s)<(s.id===8?3.4:3.1)&&(!done(s.id)||s.id===8||s.id===4)){
          focus=s;label=s.id===4&&done(4)?'Night mail · Start time trial':s.id===8?'Enter ranger station':s.id<3?'Tune '+s.name:s.id<6?'Open equipment cache':s.hint;
        }
      }
      for(const s of posts)if(!state.tags.includes(s.id)&&distance(s)<3){
        focus=s;label='Take survey tag';
      }
      if(pin!==null&&range<3){pin=null}
      if(Math.max(Math.abs(pos.x),Math.abs(pos.z))>474)roomTask='Park boundary · turn back';
    }
    $('task').textContent=roomTask;
    $('prompt').textContent=label&&!warning?(touch?'Use  ·  ':'[ E ]  ')+label:'';
    $('take').textContent='Use';
    signal=targetLight.set(goal.x,height(goal.x,goal.z)+1.3,goal.z);
    if(goal.id>=0&&goal.id<6)signal=radios[goal.id].signal;
  }
  function recover(id){
    mark(id);pin=null;state.anchor=id;sync();scan();save();
    const [title,copy]=tapes[id];
    transmission(title,copy,()=>{
      resume();sound.found();
      if(count(0,2)===3&&!done(6))notify('JUNE   /   “You need the switchyard. Bring the lift back up.”',5);
      else if(id<3)notify('A voice on the other channel repeats your last breath.',4);
      watchAt=clock+2.2;
    });
  }
  function bellPuzzle(){
    openTape('CHAPEL   /   CH 01','Our secret knock','A note on the receiver reads “Like we used to knock on the pipes, Alex. Start at the top, drop to the bottom, then meet me halfway.”',[
      ['Low',()=>ring(0)],['Middle',()=>ring(1)],['High',()=>ring(2)],['Leave',resume]]);
    let sequence=[2,0].slice(0,[1,2].includes(state.bells)?state.bells:0);
    const deck=document.createElement('div');deck.id='deck';
    $('choices').before(deck);
    const display=()=>{deck.innerHTML=[0,1,2].map(i=>'<span>'+(['I','II','III'][sequence[i]]||'·')+'</span>').join('')};
    display();sound.set(soundOn);
    Array.from($('choices').children).slice(0,3).forEach((b,i)=>b.onclick=()=>ring(i));
    function ring(n){
      sequence.push(n);display();sound.bell(n);
      if(n!==[2,0,1][sequence.length-1]){
        sequence=[];state.bells=0;save();display();$('source').textContent='NO REPLY   /   TRY HIGH → LOW → MIDDLE';return;
      }
      state.bells=sequence.length%3;
      if(state.bells)save();
      if(sequence.length===3){$('tape').close();recover(0)}
    }
  }
  function pumpPuzzle(){
    let hits=[1,2].includes(state.pump)?state.pump:0;
    const centers=[68,28,53];
    openTape('BLACKWATER   /   INTAKE 02','Prime the pump','Lock the needle inside the green band three times. Each good stroke holds the pressure.',[
      ['Lock stroke',()=>{}],['Leave',resume]]);
    if(hits)$('source').textContent='PRESSURE HOLDING   ·   '+hits+' / 3';
    const dial=document.createElement('div');dial.id='dial';dial.innerHTML='<b></b><i></i>';
    $('choices').before(dial);
    let v=0;
    function dialTick(now){
      if(!dial.isConnected||!$('tape').open)return;
      v=50+48*sin(now*.0024);
      dial.firstChild.style.left=centers[hits]-11+'%';dial.lastChild.style.left=v+'%';
      requestAnimationFrame(dialTick);
    }
    dialTick(performance.now());sound.set(soundOn);
    $('choices').firstChild.onclick=()=>{
      const ok=Math.abs(v-centers[hits])<=11;
      if(ok){
        hits++;state.pump=hits%3;
        if(state.pump)save();
        sound.bell(hits-1);
        if(hits<3)dial.firstChild.style.left=centers[hits]-11+'%';
      }else sound.click();
      $('source').textContent=(ok?'PRESSURE HOLDING':'MISSED   /   TRY AGAIN')+'   ·   '+hits+' / 3';
      if(hits===3){$('tape').close();recover(1)}
    };
  }
  function interact(){
    if(!active||film||warning)return;
    scan();
    if(!focus){notify(challenge?'Stay still, crouch and switch off the light':roomTask);return}
    const id=focus.id;
    if(id===-2){arrive(sites[7]);return}
    if(id===-3){arrive(sites[8]);return}
    if(state.room==='cabin'){
      if(done(8)){arrive(sites[8]);return}
      mark(8);sync();scan();
      transmission('Dispatch · line 9','“Alex, I left you three recordings. The chapel, the pump house and our old tent. You can play them in any order. If the forest holds its breath, kill your light and crouch. Don’t move until it breathes out.”\n\nThe tape is dated October 17, 1996.',()=>{
        resume();yaw=PI;notify('Leave by the green light. Open the map to choose your route.',6);
      });
      return;
    }
    if(state.room==='mine'){
      if(state.mine===0){
        state.mine=1;HW.liftGates(1);scan();sound.echo(-1,1);save();
        notify('A light sensor arms at the far end. Cross with your light off.',6);
      }else if(state.mine===1){notify('Switch off the light and walk past the sensor')}
      else finalChoice();
      return;
    }
    if(grid){
      if(grid.stage===1){grid.stage=2;sound.found();scan();save()}
      else{
        grid=null;mark(6);state.anchor=6;pin=null;scan();
        transmission('Live line · 2026','An older woman comes through.\n\n“Alex? I’m sixty-two. I was never missing. I spent thirty years looking for you. Listen carefully. That thing between the trees is trying to get you to hang up.”\n\nA lift starts grinding under Silt Quarry.');
      }
      return;
    }
    if(id>=20){
      state.tags.push(id);sync();sound.found();pin=null;save();
      notify(state.tags.length===6?'Six tags · Unlimited sprint unlocked':state.tags.length===16?'All tags recovered · Chief surveyor':'Survey tag '+state.tags.length+' / 16  ·  Six unlock unlimited sprint',4);
      return;
    }
    if(id===8){teleport(1200,3.2,'cabin');sound.echo(0,2);return}
    if(id===4&&done(4)){
      openTape('RAIL DEPOT   /   OPTIONAL RUN','Night mail',
        'Carry the last letter to the fire lookout. Follow the arrow through three survey stakes, then reach the lookout within 110 seconds. Pass within 6 m of each signal. Finish to unlock faster stamina recovery.'+
        (state.best?'\n\nBest run   '+state.best.toFixed(1)+' s':''),[
          ['Run the route',()=>{pin=null;relay={stage:0,start:clock};stamina=100;exhausted=false;scan();save();resume();sound.bell(0)}],
          ['Later',resume]]);
      return;
    }
    if(id>=3&&id<6){recover(id);return}
    if(!done(8)){notify('No carrier. Start at the ranger station.',3);pin=null;return}
    if(id===0){bellPuzzle();return}
    if(id===1){pumpPuzzle();return}
    if(id===2){
      pin=null;challenge={held:0};hideWatcher();save();
      notify('RECORDING   /   Hold still in the dark',2);
      return;
    }
    if(id===6){
      if(count(0,2)<3){notify('Three recordings are needed to start the grid.',4);pin=null;return}
      openTape('COIL RIDGE   /   AUXILIARY','Cold start','Throw the north relay, then the south relay before the capacitor drains. Follow your receiver and use each switch. You have 22 seconds.',[
        ['Start grid',()=>{resume();grid={stage:1,until:clock+22};pin=null;stamina=100;hideWatcher();sound.echo(1,1);scan();save()}],['Leave',resume]]);
      return;
    }
    if(id===7){
      if(!done(6)){notify('The lift has no power. Restore the grid first.',4);pin=null;return}
      const remaining=3-count(3,5);
      openTape('SILT QUARRY   /   SERVICE LIFT','Level zero',remaining?
        'You have '+remaining+' unopened equipment '+(remaining===1?'cache':'caches')+'. Their recordings could change what happens below. You can ride the lift back up.':
        'The receiver has assembled a fourth track from the three cache tapes. Its waveform is perfectly flat.',[
        ['Descend',()=>{lightOn=true;teleport(1450,2,'mine');resume();sound.echo(-1,1)}],['Stay outside',resume]]);
    }
  }
  function finalChoice(){
    const title='The master tape';
    const copy='“My brother died in the flood. I played his last call through this machine until the woods learned to answer. Every time I call, another Alex walks up the trail.”\n\nA jacket hangs from every hook. The things outside are wearing the rest.\n\nJune is still on the line. “Are you there?”';
    record(title,copy);
    const options=[['Answer June',()=>roll(0)],['Cut the line',()=>roll(1)]];
    if(count(3,5)===3)options.push(['Play the silence',()=>roll(2)]);
    options.push(['Return to surface',()=>{arrive(sites[7]);resume()}]);
    openTape('ARCHIVE   /   ORIGINAL CALL',title,copy,options);
  }
  function move(dt) {
    const held = (a, b) => keys.has(a) || keys.has(b);
    const low = touchDuck || keys.has('KeyX') || held('ControlLeft', 'ControlRight');
    if (stamina <= 0) exhausted = true;
    if (stamina >= 38) exhausted = false;
    const mx = Number(held('KeyD', 'ArrowRight')) - Number(held('KeyA', 'ArrowLeft')) + stickX;
    const mz = Number(held('KeyS', 'ArrowDown')) - Number(held('KeyW', 'ArrowUp')) + stickZ;
    const mag = hypot(mx, mz);
    const run = (runID !== null || held('ShiftLeft', 'ShiftRight')) && !low && !exhausted && mag > 0.05;
    const distancePerFrame = ((run ? 10.5 : low ? 2.2 : 5.1) * (state.room ? .72 : 1) * dt) / Math.max(1, mag);
    const bound=state.room==='cabin'?[1195.48,1204.52,-5.5,5.5]:state.room==='mine'?[1444.5,1455.5,-59.5,3.5]:[-480,480,-480,480];
    const x = clamp(pos.x + (mx * cos(yaw) + mz * sin(yaw)) * distancePerFrame, bound[0],bound[1]);
    const z = clamp(pos.z + (mz * cos(yaw) - mx * sin(yaw)) * distancePerFrame, bound[2],bound[3]);
    const ox = pos.x,
      oz = pos.z;
    const steps=Math.max(1,Math.ceil(hypot(x-ox,z-oz)/.3));
    for(let i=0;i<steps;i++){
      const nx=pos.x+(x-ox)/steps,nz=pos.z+(z-oz)/steps;
      if(!world.blocked(nx,pos.z))pos.x=nx;
      if(!world.blocked(pos.x,nz))pos.z=nz;
    }
    pos.y = height(pos.x, pos.z);
    const step = hypot(pos.x - ox, pos.z - oz);
    gait += step * (run ? 1.89 : low ? 3.85 : 2.66);
    walk += (Math.min(1, step / Math.max(0.001, dt * 2)) - walk) * (1 - Math.exp(-dt * 11));
    duck += (Number(low) - duck) * (1 - Math.exp(-dt * 11));
    stamina = state.tags.length>=6?100:clamp(stamina+dt*(run?(done(3)?-5:-9):(state.best?32:17)),0,100);
    $('bar').style.width = stamina + '%';
    $('bar').style.backgroundColor = exhausted ? '#cb8f75' : '';
    return run;
  }
  function spot(){
    // Use the horizontal field of view so portrait players get peripheral sightings too.
    const cone=Math.atan(Math.tan(camera.fov*PI/360)*camera.aspect);
    const side=Math.random()<.5?-1:1;
    const far=Math.random()<.38;
    const interior=state.room==='mine';
    watchAt=clock+14+Math.random()*17;
    for(let attempt=0;attempt<10;attempt++){
      const a=yaw+side*cone*(far?.26+Math.random()*.24:.69+Math.random()*.18);
      const d=interior?4:far?25+10*Math.random():10+Math.random()*9;
      const x=pos.x-sin(a)*d,z=pos.z-cos(a)*d;
      if(world.blocked(x,z,.18)||Math.abs(height(x,z)-pos.y)>d*.3)continue;
      let visible=true;
      for(let k=1;k<d;k++){
        const u=pos.x-sin(a)*k,v=pos.z-cos(a)*k;
        if(world.blocked(u,v,.06)||height(u,v)>pos.y+1.4+(height(x,z)-pos.y)*k/d){visible=false;break}
      }
      if(!visible)continue;
      silhouette=(!interior&&(far||Math.random()<.4))?monster:watcher;
      silhouette.scale.setScalar(silhouette===monster?.62:1.33);
      silhouette.position.set(x,height(x,z),z);
      silhouette.rotation.y=a+(silhouette===watcher?PI:0);
      silhouette.visible=true;
      hideAt=clock+(far?.72:1.35);watchStart=clock;watchSide=side;
      hauntOrigin=Math.abs(a-yaw);
      sound.echo(-side*.92);
      return;
    }
    watchAt=clock+3;
  }
  function haunt(dt,run){
    const moving=walk>.18;
    if(state.room==='cabin'||challenge||grid){hideWatcher();threat=0;return}
    if(clock>watchAt&&!silhouette&&Math.abs(pitch)<.48)spot();
    if(silhouette){
      const p=silhouette.position;
      const bearing=Math.atan2(pos.x-p.x,pos.z-p.z);
      const diff=Math.abs(Math.atan2(sin(bearing-yaw),cos(bearing-yaw)));
      if(clock>hideAt||diff<hauntOrigin*.74||distance(p)<3.5||(lightOn&&diff<.16&&clock>watchStart+.15)){
        hideWatcher();sound.click();
      }else{
        p.x-=cos(bearing)*watchSide*dt*.78;
        p.z+=sin(bearing)*watchSide*dt*.78;
        p.y=height(p.x,p.z)-.05;
      }
    }
    if(moving){walked+=dt;stopped=0}
    else if(walked>3){
      stopped+=dt;
      if(stopped>.33){
        if(clock>echoAt){sound.echo(Math.random()<.5?-.86:.86);echoAt=clock+15}
        walked=0;
      }
    }
    if(!relay&&!state.room&&done(8)&&!warning&&clock>hushAt&&!sites.some(s=>distance(s)<14)){
      warning=done(5)?14:10;quiet=0;watchAt=clock;sound.echo(-1,1);
    }
    if(warning){
      warning-=dt;
      const safe=!moving&&duck>.55&&!lightOn;
      quiet=safe?quiet+dt:0;
      threat=.43+.28*sin(clock*7)**2;
      $('danger').textContent=safe?'Stay still  ·  '+Math.ceil(Math.max(0,2.4-quiet))+' s':
        (touch?'STOP   /   Crouch + light off':'STOP   /   Hold X + turn light off [F]')+'   ·   '+Math.ceil(warning);
      if(quiet>=2.4||warning<=0){
        const lost=quiet<2.4;
        if(lost)arrive(sites[state.anchor]);
        warning=quiet=threat=0;hushAt=clock+82+Math.random()*44;
        $('danger').textContent='';
        notify(lost?'You wake at the last shelter. Your recordings are safe.':'The footsteps pass you by.',4);
      }
    }else threat=silhouette ? .12 : 0;
  }
  function update(dt){
    clock+=dt;
    // Each minute on the surface rewinds to the timestamp of the call.
    const secs=7980+Math.floor(clock)%60;
    if(Math.floor(clock/60)!==Math.floor((clock-dt)/60)&&!warning&&!challenge&&!grid){
      sound.echo(0,2);
      if(clock<125)notify('02:13 again. The second hand is moving backwards.',4);
    }
    $('clock').textContent=[Math.floor(secs/3600)%12||12,Math.floor(secs/60)%60,secs%60].map(v=>String(v).padStart(2,'0')).join(':')+(secs>=43200?' PM':' AM');
    const run=move(dt);
    if(state.room==='mine'){
      if(state.mine===0&&pos.z< -22)pos.z=-22;
      if(state.mine===1&&pos.z<=-40){
        if(lightOn){pos.z=-40;notify('The gate sees your light. Switch it off.',1)}
        else{
          state.mine=2;HW.liftGates(2);save();sound.echo(1,1);notify('The last door slides open. Your light is safe now.',5);
        }
      }
    }
    const region=state.room||zone(pos.x,pos.z);
    if(region!==currentRegion){
      currentRegion=region;zoneUntil=clock+3.6;
      $('zone').textContent=region==='mine'?'Level zero':region==='cabin'?'Dispatch':regions[region];
      $('zone').style.opacity=1;
    }
    if(clock>zoneUntil)$('zone').style.opacity=0;
    if(challenge){
      if(distance(sites[2])>4.3){challenge=null;notify('Recorder out of range. Use it again to retry.')}
      else{
        const safe=!lightOn&&duck>.6&&walk<.15;
        challenge.held=safe?challenge.held+dt:0;
        $('danger').textContent=safe?'Recording silence   ·   '+Math.round(challenge.held*25)+'%':(touch?'Crouch, light off, stay still':'Hold X, light off [F], stay still');
        if(challenge.held>=4){challenge=null;$('danger').textContent='';recover(2);return}
      }
      if(!challenge)$('danger').textContent='';
    }
    if(relay){
      const elapsed=clock-relay.start;
      if(elapsed>=110){
        relay=null;hushAt=clock+30;
        notify('Last train missed. Return to the depot for another run.',5);
      }else if(distance(relayRoute[relay.stage])<=6){
        relay.stage++;
        if(relay.stage===4){
          relay=null;state.anchor=3;hushAt=clock+30;
          if(!state.visited.includes(3))state.visited.push(3);
          state.best=Math.min(elapsed,state.best||Infinity);
          const letter='“To the ranger on duty. If a man in a wet jacket asks for his sister, tell him I waited at the tower until the trees grew taller than it.”';
          record('Night mail · Undelivered',letter);
          openTape('CINDER HILL   /   DELIVERED','Night mail',letter+'\n\nRun   '+elapsed.toFixed(1)+' s   ·   Best   '+state.best.toFixed(1)+' s\nFaster stamina recovery unlocked.',[['Continue',resume]]);
          return;
        }
        save();sound.bell(relay.stage-1);notify('Signal '+relay.stage+' reached',1.6);
      }
    }
    if(grid&&grid.until<=clock){grid=null;notify('Grid tripped. Restart at the center panel.',4);sound.echo(0,1)}
    scan();haunt(dt,run);
    sound.tick(clock,gait,run,duck>.45,range,pan,warning?4:silhouette?14:100,watchSide);
    if(clock>tipUntil)$('event').style.opacity=0;
    if(clock>nextSave)save();
  }
  function cameraClearance(){
    for(let i=1;i<=16;i++){
      const f=i/16;
      if(world.blocked(pos.x+f*offset.x,pos.z+f*offset.z,.21))return (i-1)/16;
    }
    return 1;
  }
  // The last shot returns to the actual trail, with its missing survey crew.
  function roll(id){
    if(!state.seen.includes(id))state.seen.push(id);
    save();
    film={id,t:0,beat:-1};
    teleport(0,0);
    hideWatcher();
    for(let i=0;i<doubles.length;i++){
      const d=doubles[i],z=-5-Math.floor(i/2)*4,x=-z*.29+(i%2?1:-1)*(2.2+.11*i);
      d.position.set(x,height(x,z),z);
      d.rotation.y=Math.atan2(x,z);
      d.visible=false;
    }
    resume();sound.echo(1,1);
  }
  function finalFrame(dt){
    const {id}=film;
    const t=film.t+=dt;
    const beat=t<3?0:t<6.5?1:t<10?2:3;
    const lines=[
      ['“June? I’m here.”','Every receiver in the valley answers at once.','“June? I’m here.”','You hear the phone ring again. This time it’s in your hand.'],
      ['You pull the wire.','For a moment, you hear every call that never got through.','Then the last of your footsteps stops.','“Goodnight, Alex.”'],
      ['You hold the blank tape to the microphone.','One by one, the echoes run out of words.','For the first time, the clock turns over to 02:14.','“Alex? Stay for breakfast.”']
    ];
    if(beat!==film.beat){
      film.beat=beat;$('sub').textContent=lines[id][beat];
      if(beat===1)sound.echo(-1,1);
      if(beat===2){sound.echo(1);if(id===2)sound.bell(1)}
      if(beat===3){fade();if(id===0)sound.echo(0,2);else sound.bell(id)}
    }
    if(t>14){
      const [title,copy]=endings[id];
      film=null;stopPlay();panel.hidden=false;play.textContent='Replay the choice';
      $('fresh').hidden=false;document.querySelector('h1').textContent=title;
      document.querySelector('.radioTag').textContent='ENDING  0'+(id+1)+'   /   '+state.seen.length+' OF 3 FOUND';
      $('story').textContent=copy;
      state.room='mine';state.mine=2;
      pos.set(1450,0,-52);yaw=0;save();ended=true;state.room='';pos.set(0,height(0,0),0);
      for(const d of doubles)d.visible=false;hideWatcher();
      return;
    }
    const a=clamp((t-3)/3.5,0,1),b=clamp((t-7)/3,0,1);
    for(let i=0;i<doubles.length;i++){
      const d=doubles[i];d.visible=t>2+i*.27&&(id===0||t<7+i*.23);
      d.rotation.y=Math.atan2(d.position.x,d.position.z)+PI*(1-a);
    }
    camera.position.set(1.3-sin(t*.24)*1.4,2.45+a*2.6+(id===1?b*11:0),3.6+b*5);
    camera.lookAt(7,3.25+a*4.6,-26);
    monster.visible=t>5&&t<10;
    monster.position.set(11,height(11,-35)-.18,-35);
    monster.scale.setScalar(2.9+a*.74);
    monster.rotation.y=.04;
    pose(pos,0,0,time,0,0,0,true,id===0||id===2||t<8,origin,dir.set(.2,-.28,-1).normalize());
    world.animate(time,pos,1);
    render.draw({time,player:pos,origin,dir,power:1-b*.85,first:false,beacon:world.beacon,station:world.porch,threat:0,
      surge:a*(id===0?1:1-b),dawn:id===2?b:0});
  }
  function draw(dt) {
    const aspect = camera.aspect,
      portrait = aspect < 1;
    ahead.set(-sin(yaw), 0, -cos(yaw));
    right.set(cos(yaw), 0, -sin(yaw));
    if (started) menuAngle *= Math.exp(-dt * 4.8);
    else menuAngle = portrait ? -0.062 : aspect < 1.2 ? 0 : 0.175;
    const breath = 0.007 * sin(time * 1.79),
      bob = walk * 0.023 * sin(gait * 2);
    pivot.copy(pos);
    pivot.y += 1.51 + breath + bob - 0.48 * duck;
    const length = portrait ? 3.73 : 3.62;
    offset
      .copy(ahead)
      .multiplyScalar(-length * cos(pitch))
      .addScaledVector(right, Math.min(1.04, aspect * 1.01));
    offset.y = -length * sin(pitch);
    const clearance = first || state.room ? 0 : cameraClearance();
    const close = first || clearance < 0.29;
    if (close) {
      camera.position.copy(pos);
      camera.position.y += 1.69 - 0.62 * duck + breath + bob;
      origin.copy(camera.position).addScaledVector(right, 0.17).addScaledVector(ahead, 0.17);
      origin.y -= 0.225;
    } else {
      camera.position.copy(pivot).addScaledVector(offset, clearance);
      const cp = camera.position;
      cp.y = Math.max(cp.y, height(cp.x, cp.z) + 0.27);
    }
    camera.rotation.set(pitch + breath * 0.24, yaw + menuAngle, 0);

    const elevation = pitch - (close ? 0.109 : 0.208 - 0.045 * walk) + breath + walk * 0.022 * sin(gait);
    const side = close ? 0.012 : (started ? .15 - walk * .054 : .455) * Math.min(1, 0.56 + aspect * 0.44);
    dir.copy(ahead).addScaledVector(right, side).normalize().multiplyScalar(cos(elevation));
    dir.y = sin(elevation);
    pose(pos, yaw, pitch, time, gait, walk, duck, lightOn, !close, origin, dir);
    world.animate(time, pos, scale <= 0.56 ? 0.72 : scale <= 0.76 ? 0.88 : 1);
    render.draw({
      time,
      player: pos,
      origin,
      dir,
      power: lightOn ? (done(4)?1.32:1)*(warning ? .65+.22*sin(time*12) : 1) : 0,
      first: close,
      beacon: world.beacon,
      station: world.porch,
      signal: started?signal:null,
      threat,
    });
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || $('book').open || $('tape').open) return;
    const elapsed = (now - last) / 1000;
    if (!active && elapsed < (started ? 0.17 : 0.055)) return;
    last = now;
    const dt = clamp(elapsed, 0, active ? 0.099 : 0.125);
    if (active || !started) time += dt;
    if (active) {
      if(film){finalFrame(dt);return}
      update(dt);
      if (quality.value === 'auto' && elapsed > 0 && elapsed < 1) {
        average += elapsed;
        frames++;
        if (frames >= 48) {
          const mean = average / frames;
          const next = clamp(scale + (mean > 0.034 ? -0.12 : mean < 0.018 ? 0.045 : 0), 0.5, 1);
          if (Math.abs(next - scale) > 0.005) {
            scale = next;
            render.size(scale);
          }
          frames = average = 0;
        }
      }
    }
    draw(dt);
  }
  draw(0);
  play.disabled = false;
  play.textContent = hasSave?'Continue story':damaged?'Start over':'Enter the forest';
  $('fresh').hidden=!hasSave;
  last = performance.now();
  requestAnimationFrame(frame);
})().catch((e) => {
  console.error(e);
  document.getElementById('notice').textContent =
    'The forest couldn’t load. Check your connection and enable WebGL, then reload.';
  document.getElementById('play').textContent = 'Reload';
  document.getElementById('play').disabled = false;
  document.getElementById('play').onclick = () => location.reload();
});
