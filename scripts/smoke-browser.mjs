import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const origin=process.env.PMBILITY_TEST_ORIGIN||'http://127.0.0.1:3000';
const browser=await chromium.launch();
try{
 const context=await browser.newContext({viewport:{width:390,height:844},locale:'pl-PL'});
 const page=await context.newPage();const errors=[],analyticsRequests=[];
 page.on('pageerror',error=>errors.push(error.message));page.on('request',request=>{if(/googletagmanager\.com\/gtag/.test(request.url()))analyticsRequests.push(request.url());});
 await page.goto(origin+'/pl/');await page.getByRole('button',{name:'Odrzuć analitykę',exact:true}).click();
 assert.match(await page.locator('h1').innerText(),/Praktyczne narzędzia/);
 assert.equal(await page.locator('html').getAttribute('lang'),'pl');
 assert.ok(await page.locator('img.portrait').evaluate(image=>image.complete&&image.naturalWidth>0));
 const mobileLayout=await page.evaluate(()=>({viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('body *')].map(element=>({tag:element.tagName,class:element.className,left:element.getBoundingClientRect().left,right:element.getBoundingClientRect().right})).filter(element=>element.right>innerWidth+1||element.left< -1).slice(0,20)}));console.log('MOBILE_LAYOUT '+JSON.stringify(mobileLayout));
 console.log('PMBILITY_SCREENSHOT_MOBILE_BEGIN');console.log((await page.screenshot()).toString('base64'));console.log('PMBILITY_SCREENSHOT_MOBILE_END');
 assert.ok(mobileLayout.scrollWidth<=mobileLayout.viewport,'Mobile horizontal overflow');
 const menu=page.locator('details.mobile-menu');await menu.locator('summary').click();assert.ok(await menu.evaluate(element=>element.open));
 await menu.getByRole('link',{name:'Kalkulatory',exact:true}).click();await page.waitForURL('**/pl/kalkulatory/');
 await page.goto(origin+'/pl/evm/');await page.getByRole('button',{name:'Oblicz',exact:true}).click();
 const metric=label=>page.evaluate(label=>[...document.querySelectorAll('.evm-results .evm-result-grid > div')].find(element=>element.querySelector('span')?.textContent===label)?.querySelector('strong')?.textContent,label);
 const number=text=>Number(text.replace(/[^\d.,-]/g,'').replace(',','.'));
 assert.equal(number(await metric('EV')),55000);assert.equal(number(await metric('CPI')),1.22);assert.equal(number(await metric('SPI')),1.1);
 await page.getByLabel('Wartość planowana (PV)',{exact:false}).fill('0');await page.getByLabel('Ukończono',{exact:false}).fill('0');await page.getByLabel('Wydano do tej pory (AC)',{exact:false}).fill('0');await page.getByRole('button',{name:'Oblicz',exact:true}).click();assert.match(await metric('EAC'),/^\s*[-–—]/);
 await page.getByRole('button',{name:'Ustawienia analityki',exact:true}).click();await page.getByRole('button',{name:'Akceptuję analitykę',exact:true}).click();
 assert.equal(await page.evaluate(()=>localStorage.getItem('pmbility.analytics-consent.v1')),'granted');
 await context.addCookies([{name:'_ga',value:'synthetic-test',url:origin}]);await page.getByRole('button',{name:'Ustawienia analityki',exact:true}).click();await page.getByRole('button',{name:'Odrzuć analitykę',exact:true}).click();assert.ok(!(await context.cookies()).some(cookie=>cookie.name==='_ga'));
 await page.goto(origin+'/pl/kontakt/');const form=page.locator('form.message-form');assert.equal(await form.evaluate(element=>element.checkValidity()),false);await page.getByLabel('Temat',{exact:true}).fill('Test formularza');await page.getByLabel('Wiadomość',{exact:true}).fill('Przykładowa wiadomość testowa bez danych osobowych.');assert.equal(await form.evaluate(element=>element.checkValidity()),true);assert.ok(!page.url().includes('Test'));
 await page.goto(origin+'/en/blog/?page=2');assert.equal(await page.locator('html').getAttribute('lang'),'en');assert.equal(await page.locator('.blog-page-numbers [aria-current="page"]').innerText(),'2');assert.equal(await page.locator('.blog-card').count(),6);
 for(const tool of ['pert','kanal-komunikacji','cpm','macierz-raci','pareto','diagram-ishikawy','metryki-finansowe']){await page.goto(`${origin}/pl/${tool}/`);assert.equal(await page.locator('h1').count(),1,tool);}
 await page.setViewportSize({width:1440,height:1000});await page.goto(origin+'/en/');assert.match(await page.locator('h1').innerText(),/Practical project management tools/);assert.ok(!(await page.locator('details.mobile-menu').isVisible()));
 console.log('PMBILITY_SCREENSHOT_DESKTOP_BEGIN');console.log((await page.screenshot()).toString('base64'));console.log('PMBILITY_SCREENSHOT_DESKTOP_END');
 assert.deepEqual(errors,[]);assert.deepEqual(analyticsRequests,[]);
 console.log('Browser checks passed: mobile menu, images, EVM, consent and withdrawal, contact validation, English pagination, desktop layout, no preview GA4 and no page errors.');
}finally{await browser.close();}
