const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core')
const { createServer } = require('node:http')
const { readFile } = require('node:fs/promises')
const { join,extname } = require('node:path')
const assert = require('node:assert/strict')

const server=createServer(async(req,res)=>{
  try{
    const uri=req.url==='/'?'index.html':req.url.slice(1)
    if(!/^[a-z0-9-]+\.[a-z0-9]+$/.test(uri))throw Error()
    const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'}
    const body=await readFile(join(__dirname,'..',uri))
    res.writeHead(200,{'Content-Type':mime[extname(uri)]||'text/plain'})
    res.end(body)
  }catch{res.writeHead(404);res.end()}
})
server.listen(0,'127.0.0.1',async()=>{
  let browser
  try{
    browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true})
    const page=await browser.newPage({viewport:{width:1366,height:768}})
    const errors=[]
    page.on('pageerror',e=>errors.push(e))
    page.setDefaultTimeout(4500)
    await page.goto('http://127.0.0.1:'+server.address().port)
    const click=async selector=>{await page.locator(selector).first().click();await page.waitForTimeout(100)}
    const action=async name=>click('[data-act="'+name+'"]')
    await action('create')
    await click('#found button.primary')
    await click('[data-act="speed"][data-id="0"]')
    await click('.onboard [data-id=new]')
    await click('[data-act=setup][data-id="16"]')
    await click('#approve')
    await page.waitForSelector('[data-act=manage]')
    await click('#rail [data-id=market]')
    await click('[data-act=market-tab][data-id=surplus]')
    const stock='[data-act=review-surplus][data-id*="/stock/"]'
    await page.waitForSelector(stock)
    await click('[data-act=review-surplus][data-id*="/equipment/"]')
    await action('buy-surplus')
    await page.waitForSelector('[data-act=review-surplus][data-id*="/equipment/"]',{state:'detached'})
    await click(stock)
    await action('buy-surplus')
    await page.waitForSelector(stock,{state:'detached'})
    await click('form[data-act=supply-location] button')
    assert.deepEqual(errors,[])
    console.log('Purchased machinery and bulk goods successfully in Edge.')
  }finally{
    if(browser)await browser.close()
    server.close()
  }
})
