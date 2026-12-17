// Run after building the local static output. All requests stay within the test fixture.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { pages } from '../src/components.mjs';

const server = spawn(process.execPath,['src/serve.mjs'],{env:{...process.env,PORT:'3784'},stdio:'inherit'});
let browser;
const issues = [];
const base = 'http://127.0.0.1:3784';
const routes = Object.keys(pages);
const screens = process.env.SCREEN_REVIEW === '1';
try {
  const binary = (await import('@sparticuz/chromium')).default;
  browser = await chromium.launch({args:[...binary.args.filter(arg=>!arg.includes('use-gl')&&!arg.includes('use-angle')&&!arg.includes('single-process')), '--disable-gpu','--disable-dev-shm-usage','--disable-software-rasterizer'],executablePath:await binary.executablePath(),headless:true});
  const context=await browser.newContext({viewport:{width:1440,height:920},reducedMotion:'reduce'});
  const page=await context.newPage();
  const network=[];
  page.on('pageerror',e=>issues.push('Runtime '+String(e)));
  page.on('request',r=>{if(r.method()!=='GET') network.push(r.method());});
  await page.route(/^https?:\/\//,route=>route.request().url().startsWith(base+'/')?route.continue():route.abort());
  page.setDefaultTimeout(12000);
  if(screens)mkdirSync('dist/review',{recursive:true});
  for(const width of [1440,1024,768,390,320,1920]){
    await page.setViewportSize({width,height:900});
    for(const [index,route] of routes.entries()){
      await page.goto(base+route,{waitUntil:'domcontentloaded'});
      const layout=await page.evaluate(async()=>{
        await document.fonts.ready;
        const images = [...document.images].filter(i=>!i.closest('dialog'));
        for (const i of images) i.loading='eager';
        await Promise.all(images.map(i=>i.decode()));
        const bad = images.filter(i=>!i.naturalWidth || Math.abs(i.clientHeight - i.clientWidth*i.naturalHeight/i.naturalWidth)>2.5);
        const overflow = [...document.querySelectorAll('main *,footer *,header *')].filter(el=>el.clientWidth && el.scrollWidth>el.clientWidth+2 && el.tagName!=='TEXTAREA').slice(0,4).map(el=>el.className?.baseVal || el.className || el.tagName);
        return [document.documentElement.scrollWidth-innerWidth,bad.map(i=>i.src.split('/').at(-1)),overflow];
      });
      if(layout[0]||layout[1].length || layout[2].length) issues.push([width,route,layout]);
      if (screens && [1440,768,390].includes(width) && !issues.includes('Screenshot timed out')) {
        try {
        const shot=await page.screenshot({type:'jpeg',quality:78,fullPage:true,timeout:15000});
        const small=await page.evaluate(async([jpeg,w])=>{
          const img=new Image();img.src='data:image/jpeg;base64,'+jpeg;await img.decode();
          const canvas=document.createElement('canvas');canvas.width=w;canvas.height=w*img.height/img.width;
          canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
          return canvas.toDataURL('image/jpeg',.8).split(',')[1];
        },[shot.toString('base64'),width===1440?840:width===768?510:330]);
        const chunks = small.match(/.{1,28000}/g);
        for (const [n,chunk] of chunks.entries())writeFileSync('dist/review/'+index+'-'+width+'-'+n+'.txt',chunks.length+' '+chunk);
        } catch(e) { console.log('Error during capture',e.message);issues.push('Screenshot timed out'); }
      }
      if (![390,1440].includes(width))continue;
      if(width===390){
        await page.click('.menu-toggle');
        assert(await page.isVisible('#site-nav'));
        await page.keyboard.press('Escape');
        assert(!(await page.isVisible('#site-nav')));
      }
      if(route==='/how-we-help'){
        for(const control of await page.locator('.disclosure').all()) {
          await control.click();
          assert.equal(await page.locator('.details:visible').count(),1);
          assert.equal(await control.getAttribute('aria-expanded'),'true');
        }
        await page.locator('.disclosure').last().click();
        assert.equal(await page.locator('.details:visible').count(),0);
        await page.locator('.service-card a').click();
        assert.equal(new URL(page.url()).pathname,'/patients-in-need');
      }
      if(route==='/patients-in-need'){
        assert.equal(await page.locator('.patient-card:visible').count(),3);
        await page.click('#show-patients');
        assert.equal(await page.locator('.patient-card:visible').count(),6);
        for(const button of await page.locator('[data-story]').all()) {
          await button.click();
          assert.equal(await page.locator('dialog[open]').count(),1);
          await page.keyboard.press('Escape');
          assert(await button.evaluate(b=>document.activeElement===b));
        }
        await page.click('#show-patients');
        assert.equal(await page.locator('.patient-card:visible').count(),3);
      }
      if(route==='/get-involved'){
        for(const url of await page.locator('.way a[href*="subject="]').evaluateAll(links=>links.map(a=>a.href))){
          await page.goto(url,{waitUntil:'domcontentloaded'});
          assert.equal(await page.inputValue('#subject'),new URL(url).searchParams.get('subject'));
        }
      }
      if(route==='/contact-us'){
        await page.click('form button');
        assert.equal(await page.locator('[aria-invalid="true"]').count(),4);
        await page.fill('#full-name','Test User');
        await page.fill('#email','invalid-email');
        await page.fill('#phone','abc');
        await page.selectOption('#subject','partnerships');
        await page.fill('#message','Test inquiry');
        await page.click('form button');
        assert.equal(await page.locator('[aria-invalid="true"]').count(),2);
        await page.fill('#email','qa@example.invalid');
        await page.fill('#phone','');
        await page.click('form button');
        assert.match(await page.textContent('.form-status'),/No message was sent/);
        assert.equal(network.length,0);
      }
    }
    console.log('Checked six routes at '+width+'px');
  }
  console.log('Layout review:',JSON.stringify(issues));
  console.log('Interactions passed at 390px and 1440px');
} finally {
  if(browser) await browser.close();
  server.kill();
}
