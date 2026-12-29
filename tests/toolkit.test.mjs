import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {inflateRawSync} from 'node:zlib';
import {filterPosts} from '../lib/blog-search.ts';
import {evmReading,evmCsv} from '../lib/evm-report.ts';
import {calculateEvm} from '../lib/evm.ts';
const posts=JSON.parse(fs.readFileSync(new URL('../data/blog-posts.json',import.meta.url)));
test('search handles Polish accents, multiple terms, category filters and no results',()=>{
 assert.ok(filterPosts(posts.pl,'wartość','all').length>0);
 const evm=filterPosts(posts.pl,'earned value','cost');assert.ok(evm.length>0);assert.ok(evm.every(post=>/earned.value/i.test(post.title)));
 assert.equal(filterPosts(posts.pl,'zzzz-no-match','all').length,0);
 assert.ok(filterPosts(posts.en,'','schedule').some(post=>/PERT/.test(post.title)));
 assert.deepEqual(filterPosts(posts.pl,'','all'),posts.pl);
});
test('EVM interpretations distinguish adverse, favorable and undefined values',()=>{
 const good=evmReading(calculateEvm(100000,50000,55,45000),'pl');assert.match(good.cost,/przewyższa/);assert.match(good.schedule,/Nie przesądza/);assert.match(good.forecast,/CPI/);
 const bad=evmReading(calculateEvm(100000,50000,30,45000),'en');assert.match(bad.cost,/more than planned/);assert.match(bad.schedule,/critical path/);
 const zero=evmReading(calculateEvm(100000,0,0,0),'pl');assert.match(zero.cost,/nieokreślone/);assert.match(zero.forecast,/Brak podstaw/);
});
test('CSV exports measurements, leaves undefined cells blank, rejects injected date',()=>{
 const csv=evmCsv([{date:'2026-01-15',result:calculateEvm(100000,50000,55,45000)},{date:'=HYPERLINK("bad")',result:calculateEvm(100000,0,0,0)}]);
 assert.ok(csv.startsWith('\uFEFFdate;BAC;'));assert.equal(csv.split('\r\n').length,3);assert.ok(!csv.includes('HYPERLINK'));assert.ok(!/NaN|Infinity/.test(csv));assert.match(csv,/2026-01-15;100000;50000;55000/);
});
function unzip(buffer){
 const result={};let offset=0;
 while(offset+30<=buffer.length&&buffer.readUInt32LE(offset)===0x04034b50){
  const method=buffer.readUInt16LE(offset+8),size=buffer.readUInt32LE(offset+18),nameLength=buffer.readUInt16LE(offset+26),extra=buffer.readUInt16LE(offset+28);
  const name=buffer.subarray(offset+30,offset+30+nameLength).toString();const start=offset+30+nameLength+extra;const compressed=buffer.subarray(start,start+size);
  result[name]=(method===8?inflateRawSync(compressed):compressed).toString();offset=start+size;
 }return result;
}
test('all 18 Excel files are valid ZIP packages with instructions and labeled examples',()=>{
 const files=JSON.parse(fs.readFileSync(new URL('../data/template-files.json',import.meta.url)));
 assert.equal(Object.keys(files).length,18);assert.ok(Object.keys(files).every(name=>name.endsWith(".xlsx")));
 for(const [name,item]of Object.entries(files)){
  const zip=unzip(Buffer.from(item.base64,'base64'));assert.ok(zip['[Content_Types].xml'],name);assert.ok(!Object.keys(zip).some(name=>/vbaProject|externalLinks/.test(name)),name);
  if(name.endsWith('.xlsx')){assert.ok(zip['xl/workbook.xml'].includes(name.startsWith('pl')?'Przykład':'Example'),name);assert.ok(zip['xl/workbook.xml'].includes(name.startsWith('pl')?'Instrukcja':'Instructions'),name);}
  else assert.match(zip['word/document.xml'],name.startsWith('pl')?/fikcyjn/:/fictional/);
 }
 for(const locale of ['pl','en']){const start=unzip(Buffer.from(files[locale+'/start.xlsx'].base64,'base64'));assert.ok(start['xl/workbook.xml'].includes(locale==='pl'?'Checklista':'Checklist'));assert.match(start['xl/worksheets/sheet2.xml'],/A13/);const zip=unzip(Buffer.from(files[locale+'/evm.xlsx'].base64,'base64'));assert.match(zip['xl/worksheets/sheet2.xml'],/COUNT\(B6:B9\)/);assert.match(zip['xl/worksheets/sheet3.xml'],/100000/);assert.match(zip['xl/worksheets/sheet4.xml'],/G25/);}
});
