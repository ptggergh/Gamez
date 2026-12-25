const { chromium }=require(process.env.PLAYWRIGHT_CORE||'playwright-core');
const {createServer}=require('node:http');
const {readFile}=require('node:fs/promises');
const {resolve}=require('node:path');
const assert=require('node:assert/strict');
const {once}=require('node:events');
(async()=>{
 const {createWorld}=await import('../engine.js');
 const {act}=await import('../engine.js');
 const originDir=resolve(__dirname,'..');
 const server=createServer(async(req,res)=>{
   const path=new URL(req.url,'http://localhost').pathname;
   const dest=resolve(originDir,'.'+(path==='/'?'/index.html':path));
   if(!dest.startsWith(originDir+'/'))return res.writeHead(403).end();
   try{const f=await readFile(dest);res.setHeader('Content-Type',dest.endsWith('.js')?'application/javascript':dest.endsWith('.css')?'text/css':dest.endsWith('.html')?'text/html':'application/octet-stream');res.end(f);}
   catch{return res.writeHead(404).end();}
 });
 server.listen(0,'127.0.0.1');await once(server,'listening');
 let browser; try {browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});}catch(e){server.close();throw e;}
 const url='http://127.0.0.1:'+server.address().port;
 const room='00000000-0000-0000-0000-000000000001',world='00000000-0000-0000-0000-000000000002';
 const pass='test-host-code-long';const players=[];let state;let n=0;const errors=[];
 async function setup(){
   const context=await browser.newContext(),page=await context.newPage();
   page.on('pageerror',e=>errors.push(e.message));
   await page.route('https://vkyciwiekcnijkcucxsh.supabase.co/**',async route=>{
      const req=route.request(), headers={'access-control-allow-origin':url,'access-control-allow-headers':'apikey,authorization,content-type','access-control-allow-methods':'OPTIONS,POST','content-type':'application/json'};
      const send=(data,status=200)=>route.fulfill({status,headers,body:JSON.stringify(data)});
      if(req.method()==='OPTIONS')return send({});
      if(req.url().endsWith('/signup'))return send({access_token:'guest'+(++n),refresh_token:'refresh'+n,expires_in:300});
      const token=req.headers().authorization?.replace('Bearer ','');
      const x=req.postDataJSON();
      if(x.op==='create-room'){assert.equal(x.hostCode,pass);players.push({token,name:x.profile.name});return send({room});}
      if(x.op==='join-room'){players.push({token,name:x.profile.name});return send({room});}
      if(x.op==='rooms')return send({rooms:players.some(p=>p.token===token)?[{id:room,name:'Test City',host:players[0].token===token,code:'ABCDEF123456',players:players.map(p=>({name:p.name})),world:state?world:null}]:[]});
      if(x.op==='start-room'){state=createWorld({humans:players.map(p=>({name:p.name})),ai:0,size:8});return send({world});}
      const actor=players.findIndex(p=>p.token===token);
      if(x.op==='open')return send({slot:world,actor,state,savedAt:Date.now(),speed:1});
      if(x.op==='dispatch'){act(state,actor,x.action);state.revision++;return send({slot:world,actor,state,savedAt:Date.now(),speed:1});}
      return send({error:'Invalid test operation'});
   });
   await page.goto(url+'/');
   const link=(name)=>page.getByRole('link',{name,exact:true});
   await link('Single Player').waitFor();
   assert.equal(await page.locator('button[data-act=create]').count(),0);
   if(!n){
     for(const [width,height] of [[360,640],[1065,714],[1366,620]]){
       await page.setViewportSize({width,height});
       for(const name of ['Single Player','Multiplayer']){
         const box=await link(name).boundingBox();
         assert(box && box.x>=0 && box.x+box.width<=width && box.y>=0 && box.y+box.height<=height);
       }
       if(process.env.HT_SCREENSHOTS)await page.screenshot({path:process.env.HT_SCREENSHOTS+'/menu-'+width+'.png'});
     }
     await link('Single Player').click();
     await page.getByRole('button',{name:'Load game'}).click();
     await page.getByRole('heading',{name:'Local saves'}).waitFor();
     await page.keyboard.press('Escape');
     await page.getByRole('button',{name:'New company'}).click();
     await page.locator('#found input[name=name]').fill('Local Test');
     await page.locator('#found input[name=guide]').uncheck();
     await page.getByRole('button',{name:'Launch company'}).click();
     await page.locator('#top').getByText('Local Test',{exact:true}).waitFor();
     await page.locator('#rail').getByRole('button',{name:'Settings'}).click();
     await page.getByRole('button',{name:'Main menu'}).click();
     await link('Multiplayer').click();
     await page.getByRole('link',{name:/Main menu/}).click();
     await link('Single Player').click();
     await page.getByRole('button',{name:/Continue · Day/}).click();
     await page.locator('#top').getByText('Local Test',{exact:true}).waitFor();
     await page.goto(url+'/');
     assert.equal(n,0);
   }
   await link('Multiplayer').click();
   await page.getByRole('button',{name:'Create guest session'}).click();
   await page.getByRole('heading',{name:'Online headquarters'}).waitFor();
   await page.getByText('Connected.',{exact:true}).waitFor();
   return page;
 }
 try{
   const first=await setup(),second=await setup();
   await first.locator('#create-room input[name=world]').fill('Test City');
   await first.locator('#create-room input[name=company]').fill('Alpha Group');
   await first.locator('#create-room input[name=hostCode]').fill(pass);
   await first.getByRole('button',{name:'Create room',exact:true}).click();
   await first.getByText('ABCDEF123456',{exact:true}).waitFor();
   assert.equal(await first.getByRole('button',{name:'Start world'}).isEnabled(),false);
   await second.locator('#join-room input[name=code]').fill('ABCDEF123456');
   await second.locator('#join-room input[name=company]').fill('Beta Group');
   await second.getByRole('button',{name:'Join room',exact:true}).click();
   await second.getByText('Alpha Group · Beta Group',{exact:true}).waitFor();
   await first.getByRole('button',{name:'Refresh',exact:true}).click();
   await first.getByText('Alpha Group · Beta Group',{exact:true}).waitFor();
   await first.getByRole('button',{name:'Start world'}).click();
   await first.getByRole('button',{name:'Enter world'}).waitFor();
   await second.getByRole('button',{name:'Refresh',exact:true}).click();
   await second.getByRole('button',{name:'Enter world'}).waitFor();
   await first.getByRole('button',{name:'Enter world'}).click();
   await second.getByRole('button',{name:'Enter world'}).click();
   await first.locator('#top').getByText('Alpha Group',{exact:true}).waitFor();
   await second.locator('#top').getByText('Beta Group',{exact:true}).waitFor();
   assert.equal(await first.locator('.clock').count(),0);
   assert.equal(await second.locator('.clock').count(),0);
   assert.deepEqual(errors,[]);
   console.log('Two isolated browsers created, joined, started and entered the same mock online world.');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
