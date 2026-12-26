import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {stripTypeScriptTypes} from 'node:module';
const source=stripTypeScriptTypes(fs.readFileSync(new URL('../lib/analytics.ts',import.meta.url),'utf8')).replace('export function','function');
function send(host,consent){const calls=[];const context={window:{gtag:(...args)=>calls.push(args)},location:{hostname:host},localStorage:{getItem:()=>consent}};vm.runInNewContext(source+';trackEvent("calculator_calculate",{tool:"evm",locale:"pl"});',context);return calls;}
test('analytics requires both consent and production hostname',()=>{
 assert.equal(send('pmbility.com','granted').length,1);assert.equal(send('www.pmbility.com','granted').length,1);
 for(const host of ['localhost','pmbility-preview.vercel.app','pmbility.com.evil.example'])assert.equal(send(host,'granted').length,0);
 for(const consent of [null,'denied',''])assert.equal(send('pmbility.com',consent).length,0);
});
