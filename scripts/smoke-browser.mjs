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

 await page.getByLabel('Ukończono',{exact:false}).fill('40');await page.getByLabel('Wydano do tej pory (AC)',{exact:false}).fill('60000');await page.getByRole('button',{name:'Oblicz',exact:true}).click();
 for(const key of ['CV','CPI','SV','SPI','EAC','ETC','VAC','TCPI']){const tile=page.locator(`[data-metric="${key}"]`);assert.equal(await tile.getAttribute('data-status'),'bad',key);assert.equal(await tile.evaluate(element=>getComputedStyle(element).backgroundColor),'rgb(250, 234, 234)',key+' full tile colour');assert.ok(await tile.locator('.metric-cause').innerText());assert.match(await tile.locator('.metric-recovery').innerText(),/Warunek/);}
 assert.match(await page.locator('[data-metric="CPI"] .metric-recovery').innerText(),/60,00%/);
 await page.getByLabel('Ukończono',{exact:false}).fill('60');await page.getByRole('button',{name:'Oblicz',exact:true}).click();assert.equal(await page.locator('[data-status="bad"]').count(),0);assert.equal(await page.locator('[data-status="good"]').count(),8);
 await page.getByLabel('Wartość planowana (PV)',{exact:false}).fill('0');await page.getByLabel('Ukończono',{exact:false}).fill('0');await page.getByLabel('Wydano do tej pory (AC)',{exact:false}).fill('0');await page.getByRole('button',{name:'Oblicz',exact:true}).click();assert.match(await metric('EAC'),/^\s*[-–—]/);
 await page.getByRole('button',{name:'Ustawienia analityki',exact:true}).click();await page.getByRole('button',{name:'Akceptuję analitykę',exact:true}).click();
 assert.equal(await page.evaluate(()=>localStorage.getItem('pmbility.analytics-consent.v1')),'granted');
 await context.addCookies([{name:'_ga',value:'synthetic-test',url:origin}]);await page.getByRole('button',{name:'Ustawienia analityki',exact:true}).click();await page.getByRole('button',{name:'Odrzuć analitykę',exact:true}).click();assert.ok(!(await context.cookies()).some(cookie=>cookie.name==='_ga'));
 await page.goto(origin+'/pl/kontakt/');const form=page.locator('form.message-form');assert.equal(await form.evaluate(element=>element.checkValidity()),false);await page.getByLabel('Temat',{exact:true}).fill('Test formularza');await page.getByLabel('Wiadomość',{exact:true}).fill('Przykładowa wiadomość testowa bez danych osobowych.');assert.equal(await form.evaluate(element=>element.checkValidity()),true);assert.ok(!page.url().includes('Test'));
 // Regression: narrow Portfolio and Contact variants must stack and stay within the viewport.
 for(const width of [320,390,768,880]){
  await page.setViewportSize({width,height:844});
  for(const locale of ['pl','en']){
   for(const route of ['portfolio','kontakt','o-mnie']){
    await page.goto(`${origin}/${locale}/${route}/`);
    const selectors=route==='portfolio'?['.portfolio-hero.pro','.portfolio-sections','.process-grid','.contact-band.compact']:route==='kontakt'?['.contact-hero','.contact-layout']:['.contact-band.compact'];
    const layout=await page.evaluate(selectors=>({viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,grids:selectors.map(selector=>{const grid=document.querySelector(selector);const bounds=grid.getBoundingClientRect();const children=[...grid.children].map(element=>{const b=element.getBoundingClientRect();return {left:b.left,right:b.right,top:b.top,bottom:b.bottom,width:b.width};});return {selector,columns:getComputedStyle(grid).gridTemplateColumns.split(' ').length,left:bounds.left,right:bounds.right,width:bounds.width,children};})}),selectors);
    const label=`${locale}/${route} at ${width}px`;
    assert.ok(layout.scrollWidth<=layout.viewport,label+' horizontal overflow');
    for(const grid of layout.grids){
     assert.equal(grid.columns,1,label+' '+grid.selector+' must have one column');
     assert.ok(grid.left>=-1&&grid.right<=width+1,label+' '+grid.selector+' exceeds viewport');
     for(const [index,child] of grid.children.entries()){
      assert.ok(child.left>=grid.left-1&&child.right<=grid.right+1,label+' child exceeds grid');
      if(!(grid.selector==='.contact-hero'&&index===1))assert.ok(Math.abs(child.width-grid.width)<2,label+' child must fill grid width');
      if(index)assert.ok(child.top>=grid.children[index-1].bottom-1,label+' children must stack vertically');
     }
    }
   }
  }
 }
 await page.setViewportSize({width:1440,height:1000});
 for(const route of ['portfolio','kontakt']){
  await page.goto(origin+'/pl/'+route+'/');
  const selector=route==='portfolio'?'.portfolio-hero.pro':'.contact-layout';
  assert.equal(await page.locator(selector).evaluate(element=>getComputedStyle(element).gridTemplateColumns.split(' ').length),2,'Desktop '+route+' must retain two columns');
 }
 await page.setViewportSize({width:390,height:844});
 await page.goto(origin+'/en/blog/?page=2');assert.equal(await page.locator('html').getAttribute('lang'),'en');assert.equal(await page.locator('.blog-page-numbers [aria-current="page"]').innerText(),'2');assert.equal(await page.locator('.blog-card').count(),6);

 const guides=JSON.parse(await (await import('node:fs/promises')).readFile(new URL('../data/tool-guides.json',import.meta.url),'utf8'));
 const toolPaths={evm:'evm',pert:'pert',cpm:'cpm',raci:'macierz-raci',pareto:'pareto',ishikawa:'diagram-ishikawy',communication:'kanal-komunikacji',financial:'metryki-finansowe'};
 for(const locale of ['pl','en'])for(const [tool,basePath]of Object.entries(toolPaths)){const path=locale==='en'&&tool==='financial'?'financial-metrics':basePath;await page.goto(`${origin}/${locale}/${path}/`);const guide=page.locator(`[data-tool-guide="${tool}"]`);assert.equal(await guide.count(),1,locale+'/'+tool);assert.equal(await guide.getAttribute('href'),guides[tool][locale].href+'/');await guide.click();await page.waitForURL(origin+guides[tool][locale].href+'/');assert.equal(await page.locator('h1').count(),1);}
 console.log('Calculator guide links passed for all 8 tools in both languages; adverse EVM tiles show full red backgrounds, causes and recovery thresholds.');
 for(const tool of ['pert','kanal-komunikacji','cpm','macierz-raci','pareto','diagram-ishikawy','metryki-finansowe']){await page.goto(`${origin}/pl/${tool}/`);assert.equal(await page.locator('h1').count(),1,tool);}

 // Toolkit journeys: real filtering, file downloads, EVM history and contact fallback.
 await page.goto(origin+'/pl/blog/');
 await page.getByLabel('Wyszukiwarka',{exact:true}).fill('earned value');
 await page.getByRole('heading',{name:'Wyniki wyszukiwania',exact:true}).waitFor();
 assert.ok(await page.locator('.blog-card').count()>0);
 for(const title of await page.locator('.blog-card h3').allTextContents())assert.match(title,/earned value/i);
 assert.equal(await page.locator('.blog-page-numbers').count(),0);
 await page.getByRole('button',{name:'Wyczyść filtry',exact:true}).click();
 assert.equal(await page.locator('.blog-card').count(),6);
 await page.getByRole('button',{name:'Harmonogram',exact:true}).click();assert.ok(await page.locator('.blog-card').count()>0);
 await page.getByLabel('Wyszukiwarka',{exact:true}).fill('zzzz-no-match');assert.equal(await page.locator('.blog-card').count(),0);
 await page.goto(origin+'/pl/materialy/');assert.equal(await page.locator('.resource-card').count(),9);assert.equal(await page.locator('.resource-card a[download]').count(),9);assert.ok((await page.locator('.resource-card a[download]').evaluateAll(links=>links.map(a=>a.getAttribute('href')))).every(href=>href.endsWith('.xlsx')));assert.equal(await page.getByText('Wersja tekstowa Markdown',{exact:true}).count(),0);
 assert.ok(await page.locator('.nav').isVisible());
 const starterPromise=page.waitForEvent('download');await page.locator('#template-start a[download]').click();const starterDownload=await starterPromise;assert.match(starterDownload.suggestedFilename(),/start\.xlsx$/);
 await page.setViewportSize({width:1440,height:1000});const alignment=await page.evaluate(()=>({hero:document.querySelector('.resource-hero').getBoundingClientRect().left,grid:document.querySelector('.resource-grid').getBoundingClientRect().left}));assert.ok(alignment.hero>0&&Math.abs(alignment.hero-alignment.grid)<2,'Resource heading must align with the content grid');console.log('PMBILITY_SCREENSHOT_TOOLKIT_BEGIN');console.log((await page.screenshot({fullPage:true})).toString('base64'));console.log('PMBILITY_SCREENSHOT_TOOLKIT_END');await page.setViewportSize({width:390,height:844});
 const officePromise=page.waitForEvent('download');await page.locator('#template-evm a[download]').first().click();const office=await officePromise;assert.match(office.suggestedFilename(),/evm\.xlsx$/);
 await page.goto(origin+'/pl/evm/');await page.getByRole('button',{name:'Oblicz',exact:true}).click();
 await page.getByLabel('Data pomiaru',{exact:true}).fill('2026-01-15');await page.getByRole('button',{name:'Zapisz punkt w tej sesji',exact:true}).click();
 await page.getByLabel('Wydano do tej pory (AC)',{exact:false}).fill('60000');await page.getByLabel('Data pomiaru',{exact:true}).fill('2026-01-22');await page.getByRole('button',{name:'Zapisz punkt w tej sesji',exact:true}).click();assert.equal(await page.locator('.evm-insights tbody tr').count(),2);
 console.log('PMBILITY_SCREENSHOT_EVM_BEGIN');console.log((await page.screenshot({fullPage:true})).toString('base64'));console.log('PMBILITY_SCREENSHOT_EVM_END');
 const csvPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Eksportuj CSV',exact:true}).click();const csv=await csvPromise;
 const csvText=await (await import('node:fs/promises')).readFile(await csv.path(),'utf8');assert.equal(csvText.split('\r\n').length,3);assert.ok(csvText.includes('45000'));assert.ok(csvText.includes('60000'));
 for(const width of [320,390,768,880]){await page.setViewportSize({width,height:844});for(const locale of ['pl','en'])for(const route of ['materialy','blog','evm']){await page.goto(`${origin}/${locale}/${route}/`);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${locale}/${route} overflow at ${width}`);}}
 await page.goto(origin+'/pl/kontakt/');await context.grantPermissions(['clipboard-read','clipboard-write']);await page.getByRole('button',{name:'Kopiuj adres e-mail',exact:true}).click();assert.match(await page.getByRole('status').innerText(),/Skopiowano/);assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'mateusz.florczak.96@gmail.com');
 console.log('Toolkit journeys passed: filtering, 9 resource cards, XLSX download, EVM CSV/history, clipboard fallback and 24 responsive checks.');
 await page.setViewportSize({width:1440,height:1000});await page.goto(origin+'/en/');assert.match(await page.locator('h1').innerText(),/Practical project management tools/);assert.ok(!(await page.locator('details.mobile-menu').isVisible()));
 console.log('PMBILITY_SCREENSHOT_DESKTOP_BEGIN');console.log((await page.screenshot()).toString('base64'));console.log('PMBILITY_SCREENSHOT_DESKTOP_END');
 // Mathematical layout: native fractions, one horizontal equation and local overflow only.
 const guideData=JSON.parse(await (await import('node:fs/promises')).readFile(new URL('../data/tool-guides.json',import.meta.url),'utf8'));
 const formulaRoutes=['kanal-komunikacji','pert','evm','cpm','pareto'];
 const allRoutes=JSON.parse(await (await import('node:fs/promises')).readFile(new URL('../data/routes.json',import.meta.url),'utf8'));
 const formulaArticles=['/pl/earned-value-management-czym-jest-i-jak-pomaga-w-zarzadzaniu-projektami','/pl/formula-pert-jak-precyzyjnie-szacowac-czas-trwania-zadan-w-projekcie','/pl/metryki-finansowe-kluczowe-wskazniki-oceny-kondycji-firmy','/pl/wskaznik-bcr-benefit-cost-ratio','/pl/prawo-littlea-zwiazek-miedzy-czasem-wip-i-przepustowoscia','/pl/metoda-pareto-zasada-8020-w-zarzadzaniu-projektami-pmi'];
 for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:1000});for(const locale of ['pl','en']){
  const articlePaths=formulaArticles.map(path=>{const route=allRoutes.find(route=>route.path===path);assert.ok(route,'Missing formula article: '+path);return locale==='pl'?route.path:route.alternate;});
  const routes=[...formulaRoutes,locale==='pl'?'metryki-finansowe':'financial-metrics',...articlePaths.map(path=>path.replace('/'+locale+'/','')),guideData.communication[locale].href.replace('/'+locale+'/',''),guideData.cpm[locale].href.replace('/'+locale+'/','')];
  for(const route of routes){
   await page.goto(`${origin}/${locale}/${route}/`);
   const layout=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,formulas:[...document.querySelectorAll('.math-display')].map(wrapper=>({label:wrapper.dataset.mathValue,whiteSpace:getComputedStyle(wrapper).whiteSpace,math:!!wrapper.querySelector('math'),rect:wrapper.getBoundingClientRect().toJSON(),fractions:[...wrapper.querySelectorAll('mfrac')].map(fraction=>{const [n,d]=fraction.children;return {n:n.getBoundingClientRect().toJSON(),d:d.getBoundingClientRect().toJSON()};})}))}));
   const label=`${locale}/${route} at ${width}px`;if(layout.overflow)console.log('FORMULA_OVERFLOW',label,JSON.stringify(await page.evaluate(()=>[...document.querySelectorAll('body *')].map(element=>({tag:element.tagName,class:element.getAttribute('class'),text:element.textContent?.slice(0,70),left:element.getBoundingClientRect().left,right:element.getBoundingClientRect().right})).filter(element=>element.left<0||element.right>innerWidth).slice(-20))));assert.equal(layout.overflow,false,label+' body overflow');assert.ok(layout.formulas.length,label+' missing formulas');
   for(const formula of layout.formulas){assert.ok(formula.math,label);assert.equal(formula.whiteSpace,'nowrap',label);assert.ok(formula.rect.left>=-1&&formula.rect.right<=width+1,label+' formula outside viewport');for(const fraction of formula.fractions){assert.ok(fraction.n.top<fraction.d.top,label+' numerator must be above denominator');assert.ok(fraction.n.bottom<=fraction.d.top+1,label+' fraction parts must not overlap');}}
   if(locale==='pl'&&width===390&&route==='formula-pert-jak-precyzyjnie-szacowac-czas-trwania-zadan-w-projekcie'){await page.locator('.formula-grid').scrollIntoViewIfNeeded();console.log('PMBILITY_SCREENSHOT_PERT_FORMULA_BEGIN');console.log((await page.screenshot()).toString('base64'));console.log('PMBILITY_SCREENSHOT_PERT_FORMULA_END');}
   if(route==='kanal-komunikacji'){
    const formula=page.locator('.communication-formula [data-math-value="L = n × (n - 1) / 2"]');assert.equal(await page.locator('.evm-hero .evm-metric-stack').count(),0,'Communication hero must show a complete equation, not separate points');assert.equal(await formula.locator('mfrac').count(),1);assert.match(await formula.locator('mfrac > :first-child').textContent(),/n.*n.*1/s);assert.equal(await formula.locator('mfrac > :last-child').textContent(),'2');
    if(locale==='pl'&&width===390){await formula.scrollIntoViewIfNeeded();console.log('PMBILITY_SCREENSHOT_FORMULA_BEGIN');console.log((await page.screenshot()).toString('base64'));console.log('PMBILITY_SCREENSHOT_FORMULA_END');}
   }
  }
 }}
 console.log('Formula checks passed: 112 responsive PL/EN journeys, native fraction geometry, no page overflow and communication equation structure.');
 assert.deepEqual(errors,[]);assert.deepEqual(analyticsRequests,[]);
 console.log('Browser checks passed: mobile menu, images, EVM, consent and withdrawal, contact validation, English pagination, desktop layout, no preview GA4 and no page errors.');
}finally{await browser.close();}


