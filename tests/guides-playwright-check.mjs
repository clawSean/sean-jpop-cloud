// Native browser input proof. PLAYWRIGHT_PATH can point to an existing installation.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright-core');
const chrome = process.env.CHROME_PATH || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',join(homedir(),'Applications/Google Chrome.app/Contents/MacOS/Google Chrome')].find(existsSync);
const origin = process.env.SITE_ORIGIN;
assert.ok(origin, 'SITE_ORIGIN required');
const dir = process.env.PROOF_DIR || 'verification/guides'; mkdirSync(dir,{recursive:true});
const browser = await chromium.launch({executablePath:chrome,headless:true});
const ids=['remember-projects','voice','ship-code','group-chat','choose-models','keep-running'];
const errors=[], badResponses=[],report=[];
try {
  for(const width of [320,390,768,1440]) {
    const context=await browser.newContext({viewport:{width,height:width<700?844:1000},isMobile:width<700,reducedMotion:'reduce'});
    const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('response',r=>{if(r.status()>=400)badResponses.push(r.url())});
    await page.goto(origin+'/setup/guides/'); await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator('[data-guide]').count(),6); assert.equal(await page.locator('[data-guide][open]').count(),0);
    assert.ok((await page.locator('[data-guide]').first().boundingBox()).y<page.viewportSize().height);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth),0);
    if(width===390||width===1440)await page.screenshot({path:join(dir,`guides-top-${width}.png`)});
    for(const id of ids) {
      await page.goto(origin+'/setup/guides/#'+id);
      await page.waitForFunction(id=>document.getElementById(id).open,id);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(100);
      const g=page.locator('#'+id);const b=await g.boundingBox();
      assert.equal(await page.locator('[data-guide][open]').count(),1);assert.ok(b.y>=60&&b.y<=180, `${id} header clearance: ${b.y}`);
      assert.equal(await g.locator('.goal-steps li').count(),3);assert.ok(await g.locator('.goal-parts a').count()>=3);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth),0);
      assert.ok(await g.evaluate(e=>e.scrollWidth-e.clientWidth)<=1);
      report.push({width,id,top:b.y});
      if(id==='remember-projects'&&(width===390||width===1440))await page.screenshot({path:join(dir,`guide-open-${width}.png`)});
    }
    await page.locator('#voice > summary').focus();await page.keyboard.press('Enter');
    await page.waitForFunction(()=>document.getElementById('voice').open);
    assert.equal(await page.locator('[data-guide][open]').count(),1);
    await page.keyboard.press('Space');await page.waitForFunction(()=>!document.getElementById('voice').open);
    await page.locator('#remember-projects > summary').click();assert.equal(await page.locator('#remember-projects').getAttribute('open'),'');
    await page.locator('#voice > summary').click();assert.equal(await page.locator('[data-guide][open]').count(),1);
    if(width===390) {
      await page.evaluate(()=>{window.copied='';Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{window.copied=t}}})});
      await page.locator('#voice [data-guide-copy]').click();
      await page.waitForFunction(()=>document.querySelector('#voice [data-copy-status]').textContent.startsWith('Copied'));
      assert.equal(await page.evaluate(()=>window.copied),await page.locator('#voice [data-prompt]').textContent());
      await page.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new Error('denied')}}});document.execCommand=()=>false});
      await page.locator('#voice [data-guide-copy]').click();
      await page.waitForFunction(()=>document.querySelector('#voice [data-copy-status]').textContent.startsWith('Select and copy'));
      assert.equal(await page.locator('textarea').count(),0);
      const links=await page.locator('.goal-parts a').evaluateAll(els=>[...new Set(els.map(e=>e.getAttribute('href')))]);
      await page.goto(origin+'/setup/');for(const link of links)assert.equal(await page.locator(link.slice(link.indexOf('#'))).count(),1,link);
      await page.goto(origin+'/work/');const catalogIds=await page.evaluate(()=>window.SEAN_CATALOG.map(e=>e.id));assert.equal(catalogIds.length,15);
      for(const id of catalogIds) {
        await page.goto(origin+'/work/#'+id);await page.waitForFunction(()=>document.querySelector('[data-casefile]').open);
        assert.equal(await page.locator('.casefile-accordions details').count(),3);
        assert.equal(await page.locator('.casefile-accordions details[open]').count(),0);
        for(const detail of await page.locator('.casefile-accordions details').all()) {await detail.locator('summary').click();assert.equal(await page.locator('.casefile-accordions details[open]').count(),1)}
        assert.ok(await page.locator('[data-casefile]').evaluate(e=>e.scrollWidth-e.clientWidth)<=1);
        if(id==='active-initiative-docs') {await page.locator('.casefile-shell').evaluate(e=>e.scrollTop=0);await page.screenshot({path:join(dir,'catalog-aid-390.png')})}
        await page.keyboard.press('Escape');assert.equal(await page.locator('[data-casefile]').getAttribute('open'),null);
      }
    }
    await context.close();
  }
  const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const p=await nojs.newPage();await p.goto(origin+'/setup/guides/');
  assert.equal(await p.locator('[data-prompt]').count(),6);await p.locator('#voice > summary').click();assert.equal(await p.locator('#voice').getAttribute('open'),'');
  assert.ok(await p.locator('#voice [data-prompt]').isVisible());await nojs.close();
  assert.deepEqual(errors,[]);assert.deepEqual(badResponses,[]);
  writeFileSync(join(dir,'guides-report.json'),JSON.stringify({origin,report,copy:'payload+rejected fallback',keyboard:'Enter+Space',pointer:'exclusive details',nojs:true,catalog:15,errors,badResponses},null,2));
  console.log('PASS: 6 guides × 4 widths; native keyboard/pointer; copy/fallback; no-JS; links; all 15 casefiles and accordions.');
} finally { await browser.close(); }
