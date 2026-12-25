// Playwright smoke test for report navigation, dialogs and filter submissions.
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const { createServer } = require('node:http');
const { readFile } = require('node:fs/promises');
const { join, extname } = require('node:path');
const { once } = require('node:events');
const assert = require('node:assert/strict');
const types = { '.html':'text/html', '.js':'application/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.webp':'image/webp' };
const server = createServer(async (req,res) => {
  try {
    const name = req.url === '/' ? 'index.html' : req.url.slice(1);
    if (!/^[a-z0-9.-]+$/.test(name) || !types[extname(name)]) throw Error();
    const data = await readFile(join(__dirname,'..',name));
    res.writeHead(200,{'content-type':types[extname(name)]}).end(data);
  } catch { res.writeHead(404).end(); }
});
(async () => {
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH,headless:true });
  try {
    const page = await browser.newPage({viewport:{width:1366,height:768}});
    const errors = [];
    page.on('pageerror',e => errors.push(e.message));
    page.on('console',msg => {if(msg.type()==='error')errors.push(msg.text());});
    page.setDefaultTimeout(4500);
    const el = selector => page.locator(selector).first();
    const click = selector => el(selector).click();
    const act = key => click('[data-act="' + key + '"]');
    const go = key => click('#rail [data-id="'+key+'"]');
    const submit = key => click('form[data-act="rep-'+key+'"] button');
    const text = () => el('main').innerText();
    await page.goto('http://127.0.0.1:' + server.address().port);
    await act('create');
    await click('#found details summary');
    await el('#found [name="speed"]').selectOption('0');
    await el('#found [name="seed"]').fill('12345');
    await el('#found [name="guide"]').uncheck();
    await click('#found button.primary');
    await go('finance');
    await submit('borrow');
    await el('form[data-act="rep-repay"]').waitFor();
    await submit('repay');
    await el('form[data-act="rep-repay"]').waitFor({state:'detached'});
    for (let n = 2;n <= 11;n++) {
      await act('step');
      await page.locator('#top .day').getByText('Day '+n, {exact:true}).or(page.getByText('Day '+n,{exact:true})).first().waitFor();
    }
    await go('competitors');
    await act('rep-compare');
    await el('dialog [data-act="trade-deal"]').waitFor();
    await click('dialog [data-act="trade-deal"]');
    await el('dialog form[data-act="trade-proposal"]').waitFor();
    await act('dismiss');
    await go('leaders');
    const metrics = await page.locator('[name="metric"] option').allTextContents();
    assert.equal(metrics.length,13);
    for (const metric of metrics) {
      await el('[name="metric"]').selectOption({label:metric});
      await submit('rank');
      const markup = await text();
      assert(!/NaN|undefined|Infinity/.test(markup));
      assert(markup.toLowerCase().includes(metric.toLowerCase()));
    }
    await el('[name="days"]').selectOption('7');
    await submit('history');
    await go('news');
    await el('[name="query"]').fill('no-match-123');
    await submit('search');
    assert((await text()).includes('No stories match'));
    await act('rep-reset');
    await el('[name="commodity"]').selectOption('Energy');
    await submit('market');
    assert.equal(await el('[name="commodity"]').inputValue(),'Energy');
    await act('rep-item');
    assert.deepEqual(errors,[]);
    console.log('Interactive loan, repayment, 13 ranking metrics, historical close, competitor comparison, offer and news filters passed.');
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exitCode=1;}).finally(() => server.close());
