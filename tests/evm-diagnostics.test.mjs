import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {calculateEvm} from '../lib/evm.ts';
import {diagnoseEvm} from '../lib/evm-diagnostics.ts';
const metrics=['CV','CPI','SV','SPI','EAC','ETC','VAC','TCPI'];
test('cost and schedule warnings identify every affected tile and numerical recovery thresholds',()=>{
 const result=calculateEvm(100000,50000,40,60000);
 for(const metric of metrics){const d=diagnoseEvm(metric,result,'pl');assert.equal(d.status,'bad',metric);assert.ok(d.cause.length>20,metric);assert.ok(d.recovery.length>20,metric);assert.match(d.recovery,['SV','SPI'].includes(metric)?/50,00%/:/60,00%/,metric);}
 assert.equal(diagnoseEvm('BAC',result,'pl').status,'reference');
});
test('all indicators turn green at the exact cost and schedule boundary',()=>{
 const result=calculateEvm(100000,50000,60,60000);
 for(const metric of metrics)assert.equal(diagnoseEvm(metric,result,'en').status,'good',metric);
});
test('schedule can be red with green costs, and cost can be red with green schedule',()=>{
 const schedule=calculateEvm(100000,70000,55,45000);assert.equal(diagnoseEvm('CPI',schedule,'en').status,'good');assert.equal(diagnoseEvm('SPI',schedule,'en').status,'bad');
 const cost=calculateEvm(100000,50000,55,60000);assert.equal(diagnoseEvm('CPI',cost,'en').status,'bad');assert.equal(diagnoseEvm('SPI',cost,'en').status,'good');
});
test('undefined denominators never show green; exhausted budgets require a decision',()=>{
 const zero=calculateEvm(100000,0,0,0);for(const metric of ['CPI','SPI','EAC','ETC','VAC'])assert.equal(diagnoseEvm(metric,zero,'pl').status,'unavailable',metric);
 const over=calculateEvm(100000,50000,55,110000);assert.equal(diagnoseEvm('TCPI',over,'pl').status,'bad');assert.match(diagnoseEvm('CPI',over,'pl').recovery,/ponad 100%/);
 const complete=calculateEvm(100000,100000,100,100000);assert.equal(diagnoseEvm('TCPI',complete,'pl').status,'unavailable');
});
test('all eight tool guides point to discoverable articles in the correct language',()=>{
 const guides=JSON.parse(fs.readFileSync(new URL('../data/tool-guides.json',import.meta.url)));const routes=JSON.parse(fs.readFileSync(new URL('../data/routes.json',import.meta.url)));const posts=JSON.parse(fs.readFileSync(new URL('../data/blog-posts.json',import.meta.url)));
 assert.equal(Object.keys(guides).length,8);
 for(const guide of Object.values(guides))for(const lang of ['pl','en']){assert.ok(guide[lang].href.startsWith('/'+lang+'/'));assert.equal(routes.find(r=>r.path===guide[lang].href)?.kind,'article');assert.ok(posts[lang].some(p=>p.href===guide[lang].href));}
});
